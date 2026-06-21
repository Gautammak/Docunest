const fs = require("fs");
const path = require("path");
const multer = require("multer");

const uploadRoot = path.resolve(__dirname, "../uploads/documents");
const imageDir = path.join(uploadRoot, "images");
const fileDir = path.join(uploadRoot, "files");

[imageDir, fileDir].forEach((dir) => {
  fs.mkdirSync(dir, { recursive: true });
});

const sanitizeFileName = (fileName) =>
  path
    .basename(fileName)
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, file.fieldname === "image" ? imageDir : fileDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${uniqueSuffix}-${sanitizeFileName(file.originalname)}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === "image" && !file.mimetype.startsWith("image/")) {
    return cb(new Error("Please select a valid image file"));
  }

  if (!["image", "file"].includes(file.fieldname)) {
    return cb(new Error("Unexpected upload field"));
  }

  return cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 2,
  },
});

const documentFileFields = upload.fields([
  { name: "image", maxCount: 1 },
  { name: "file", maxCount: 1 },
]);

const uploadDocumentFiles = (req, res, next) => {
  documentFileFields(req, res, (error) => {
    if (!error) {
      return next();
    }

    return res.status(400).json({
      success: false,
      message: error.message || "File upload failed",
    });
  });
};

module.exports = {
  uploadDocumentFiles,
};
