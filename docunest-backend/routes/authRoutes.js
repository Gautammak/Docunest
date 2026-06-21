const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  logout,
  forgotPassword,
  verifyOtp,
  resetPassword,
  changePassword,
  me,
} = require("../controller/authController");
const auth = require("../middleware/auth");
const {
  validateRequest,
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  verifyOtpSchema,
  resetPasswordSchema,
  changePasswordSchema,
} = require("../middleware/validation");

router.post("/signup", validateRequest(registerSchema), signup);
router.post("/login", validateRequest(loginSchema), login);
router.post("/logout", logout);
router.post("/forgot-password", validateRequest(forgotPasswordSchema), forgotPassword);
router.post("/verify-otp", validateRequest(verifyOtpSchema), verifyOtp);
router.post("/reset-password", validateRequest(resetPasswordSchema), resetPassword);
router.post("/change-password", auth, validateRequest(changePasswordSchema), changePassword);
router.get("/me", auth, me);

module.exports = router;
