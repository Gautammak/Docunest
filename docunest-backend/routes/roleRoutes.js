const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");
const { getRoles } = require("../controller/roleController");

router.get("/", auth, admin, getRoles);

module.exports = router;
