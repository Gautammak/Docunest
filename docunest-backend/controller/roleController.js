const Role = require("../models/Role");

exports.getRoles = async (req, res) => {
  try {
    const roles = await Role.find().sort("name");
    res.json({
      success: true,
      roles,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
