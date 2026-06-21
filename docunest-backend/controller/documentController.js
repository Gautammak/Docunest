const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const { Document } = require("../models/Document");

const allowedSortFields = ["title", "category", "status", "createdAt", "updatedAt"];
const uploadsRoot = path.resolve(__dirname, "../uploads");
const maxImageSize = 5 * 1024 * 1024;

const toDocumentResponse = (document) => ({
  id: document._id,
  title: document.title,
  category: document.category,
  status: document.status,
  content: document.content,
  imageUrl: document.imageUrl,
  fileUrl: document.fileUrl,
  fileName: document.fileName,
  createdAt: document.createdAt,
  updatedAt: document.updatedAt,
});

const buildDocumentFilter = (query, userId) => {
  const filter = { createdBy: userId };

  if (query.search) {
    const search = query.search.trim();
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { content: { $regex: search, $options: "i" } },
    ];
  }

  if (query.category) {
    filter.category = query.category;
  }

  if (query.status) {
    filter.status = query.status;
  }

  return filter;
};

const getPublicUploadUrl = (req, file) => {
  if (!file) {
    return "";
  }

  const relativePath = path
    .relative(path.resolve(__dirname, ".."), file.path)
    .split(path.sep)
    .join("/");

  return `${req.protocol}://${req.get("host")}/${relativePath}`;
};

const getUploadedFilePayload = (req) => {
  const image = req.files?.image?.[0];
  const file = req.files?.file?.[0];
  const payload = {};

  if (image) {
    payload.imageUrl = getPublicUploadUrl(req, image);
  }

  if (file) {
    payload.fileUrl = getPublicUploadUrl(req, file);
    payload.fileName = file.originalname;
  }

  return payload;
};

const deleteLocalUpload = (fileUrl) => {
  if (!fileUrl) {
    return;
  }

  try {
    const pathname = fileUrl.startsWith("http")
      ? new URL(fileUrl).pathname
      : fileUrl;
    const decodedPath = decodeURIComponent(pathname).replace(/^\/uploads\//, "");
    const filePath = path.resolve(uploadsRoot, decodedPath);

    if (filePath === uploadsRoot || filePath.startsWith(`${uploadsRoot}${path.sep}`)) {
      fs.promises.unlink(filePath).catch((error) => {
        if (error.code !== "ENOENT") {
          console.error(`Failed to delete upload: ${error.message}`);
        }
      });
    }
  } catch (error) {
    console.error(`Invalid upload URL: ${error.message}`);
  }
};

const deleteUploadedRequestFiles = (req) => {
  Object.values(req.files || {})
    .flat()
    .forEach((file) => deleteLocalUpload(getPublicUploadUrl(req, file)));
};

const validateUploadedFiles = (req, res) => {
  const image = req.files?.image?.[0];

  if (image && image.size > maxImageSize) {
    deleteUploadedRequestFiles(req);
    res.status(400).json({
      success: false,
      message: "Image must be under 5MB",
    });
    return false;
  }

  return true;
};

exports.getDocuments = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 5, 1), 50);
    const sortBy = allowedSortFields.includes(req.query.sortBy)
      ? req.query.sortBy
      : "updatedAt";
    const sortOrder = req.query.sortOrder === "asc" ? 1 : -1;
    const filter = buildDocumentFilter(req.query, req.user.id);
    const skip = (page - 1) * limit;

    const [documents, total] = await Promise.all([
      Document.find(filter).sort({ [sortBy]: sortOrder }).skip(skip).limit(limit),
      Document.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: documents.map(toDocumentResponse),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(Math.ceil(total / limit), 1),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getDocumentDashboard = async (req, res) => {
  try {
    const filter = { createdBy: new mongoose.Types.ObjectId(req.user.id) };

    const [statusCounts, categoryCounts, recentDocuments] = await Promise.all([
      Document.aggregate([
        { $match: filter },
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),
      Document.aggregate([
        { $match: filter },
        { $group: { _id: "$category", count: { $sum: 1 } } },
        { $sort: { count: -1, _id: 1 } },
      ]),
      Document.find(filter).sort({ updatedAt: -1 }).limit(5),
    ]);

    const countsByStatus = statusCounts.reduce(
      (acc, item) => ({ ...acc, [item._id]: item.count }),
      {}
    );
    const totalDocuments = statusCounts.reduce((total, item) => total + item.count, 0);

    res.json({
      success: true,
      data: {
        stats: {
          total: totalDocuments,
          published: countsByStatus.published || 0,
          draft: countsByStatus.draft || 0,
          archived: countsByStatus.archived || 0,
        },
        recentDocuments: recentDocuments.map(toDocumentResponse),
        categories: categoryCounts.map((item) => ({
          category: item._id,
          count: item.count,
        })),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.createDocument = async (req, res) => {
  try {
    if (!validateUploadedFiles(req, res)) {
      return;
    }

    const document = await Document.create({
      ...req.body,
      ...getUploadedFilePayload(req),
      createdBy: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Document created successfully",
      data: toDocumentResponse(document),
    });
  } catch (error) {
    deleteUploadedRequestFiles(req);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getDocumentById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid document id",
      });
    }

    const document = await Document.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    res.json({
      success: true,
      data: toDocumentResponse(document),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateDocument = async (req, res) => {
  try {
    if (!validateUploadedFiles(req, res)) {
      return;
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      deleteUploadedRequestFiles(req);
      return res.status(400).json({
        success: false,
        message: "Invalid document id",
      });
    }

    const existingDocument = await Document.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!existingDocument) {
      deleteUploadedRequestFiles(req);
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    const uploadedPayload = getUploadedFilePayload(req);
    const updatePayload = {
      ...req.body,
      ...uploadedPayload,
    };

    if (uploadedPayload.imageUrl || req.body.imageUrl === "") {
      deleteLocalUpload(existingDocument.imageUrl);
    }

    if (uploadedPayload.fileUrl || req.body.fileUrl === "") {
      deleteLocalUpload(existingDocument.fileUrl);
    }

    if (req.body.fileUrl === "") {
      updatePayload.fileName = "";
    }

    const document = await Document.findByIdAndUpdate(
      existingDocument._id,
      updatePayload,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: "Document updated successfully",
      data: toDocumentResponse(document),
    });
  } catch (error) {
    deleteUploadedRequestFiles(req);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteDocument = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid document id",
      });
    }

    const document = await Document.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    deleteLocalUpload(document.imageUrl);
    deleteLocalUpload(document.fileUrl);

    res.json({
      success: true,
      message: "Document deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
