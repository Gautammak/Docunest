const express = require("express");
const auth = require("../middleware/auth");
const { uploadDocumentFiles } = require("../middleware/upload");
const {
  validateRequest,
  createDocumentSchema,
  updateDocumentSchema,
} = require("../middleware/validation");
const {
  getDocuments,
  getDocumentDashboard,
  createDocument,
  getDocumentById,
  updateDocument,
  deleteDocument,
} = require("../controller/documentController");

const router = express.Router();

router.get("/", auth, getDocuments);
router.get("/dashboard", auth, getDocumentDashboard);
router.post(
  "/",
  auth,
  uploadDocumentFiles,
  validateRequest(createDocumentSchema),
  createDocument
);
router.get("/:id", auth, getDocumentById);
router.put(
  "/:id",
  auth,
  uploadDocumentFiles,
  validateRequest(updateDocumentSchema),
  updateDocument
);
router.delete("/:id", auth, deleteDocument);

module.exports = router;
