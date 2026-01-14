import express from "express";
import rateLimit from "express-rate-limit";
import {
  register,
  verifyOtp,
  resendOtp,
  login,
  refreshToken,
  forgotPassword,
  resetPassword,
  logout,
} from "../controllers/auth.controller.js";
import { adminWelcome } from "../controllers/admin.controller.js";
import { protect, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

// RATE LIMITERS
const otpLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  message: "Too many attempts. Try again later.",
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
});

// Register & Email Verification
router.post("/register", otpLimiter, register);
router.post("/verify-otp", otpLimiter, verifyOtp);
router.post("/resend-otp", otpLimiter, resendOtp);

// Login & Tokens
router.post("/login", loginLimiter, login);
router.post("/refresh-token", refreshToken);

// Password Reset
router.post("/forgot-password", otpLimiter, forgotPassword);
router.post("/reset-password", otpLimiter, resetPassword);

// Logout
router.post("/logout", protect, logout);

// Login Admin Test Routes
router.post("/admin-route", protect, authorize("admin"), adminWelcome);


export default router;
