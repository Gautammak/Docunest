const express = require("express");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");
const { getUsers } = require("../controller/userController");

const router = express.Router();

router.get("/all-users", auth, admin, getUsers);

module.exports = router;
