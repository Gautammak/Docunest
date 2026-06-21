const mongoose = require("mongoose");

const DOCUMENT_CATEGORIES = [
  "Onboarding",
  "Technical",
  "Security",
  "Administration",
  "Writing",
  "Support",
];

const DOCUMENT_STATUSES = ["published", "draft", "archived"];

const documentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 120,
    },
    category: {
      type: String,
      required: true,
      enum: DOCUMENT_CATEGORIES,
    },
    status: {
      type: String,
      required: true,
      enum: DOCUMENT_STATUSES,
      default: "draft",
    },
    content: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 20000,
    },
    imageUrl: {
      type: String,
      default: "",
    },
    fileUrl: {
      type: String,
      default: "",
    },
    fileName: {
      type: String,
      trim: true,
      default: "",
      maxlength: 255,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

documentSchema.index({ title: "text", content: "text" });
documentSchema.index({ category: 1, status: 1, updatedAt: -1 });

module.exports = {
  Document: mongoose.model("Document", documentSchema),
  DOCUMENT_CATEGORIES,
  DOCUMENT_STATUSES,
};
