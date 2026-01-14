import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { generateOTP } from "../utils/generateOTP.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/jwt.js";
import {
  verificationOtp,
  resetPassOtp,
} from "../utils/otpEmails.js";

const normalizeEmail = (email) => email.trim().toLowerCase();
const OTP_EXPIRY = 10 * 60 * 1000; // 10 minutes


//   REGISTER
export const registerService = async (fullname, email, password) => {
  const normalizedEmail = normalizeEmail(email);

  let user = await User.findOne({ email: normalizedEmail }).select(
    "+emailOTP +emailOTPExpires +otpLastSentAt"
  );

  if (user && user.isVerified) {
    throw new Error("Email already exists");
  }

  const otp = generateOTP();
  const hashedOTP = await bcrypt.hash(otp, 10);

  if (user) {
    user.emailOTP = hashedOTP;
    user.emailOTPExpires = Date.now() + OTP_EXPIRY;
    user.otpLastSentAt = new Date();
    await user.save();
  } else {
    user = await User.create({
      fullname,
      email: normalizedEmail,
      password,
      emailOTP: hashedOTP,
      emailOTPExpires: Date.now() + OTP_EXPIRY,
      otpLastSentAt: new Date(),
    });
  }

  await verificationOtp(normalizedEmail, otp);

  return { message: "Verification code sent", email: normalizedEmail };
};


//   VERIFY EMAIL OTP
export const verifyOtpService = async (email, otp) => {
  const user = await User.findOne({
    email: normalizeEmail(email),
  }).select("+emailOTP +emailOTPExpires");

  if (!user) throw new Error("User not found");
  if (user.isVerified) throw new Error("Already verified");
  if (!user.emailOTP || user.emailOTPExpires < Date.now()) {
    throw new Error("OTP expired");
  }

  const match = await bcrypt.compare(otp, user.emailOTP);
  if (!match) throw new Error("Invalid OTP");

  user.isVerified = true;
  user.emailOTP = undefined;
  user.emailOTPExpires = undefined;
  user.refreshToken = null;

  await user.save();

  return { message: "Account verified successfully" };
};


//   RESEND OTP
export const resendOtpService = async (email) => {
  const normalizedEmail = normalizeEmail(email);

  const user = await User.findOne({ email: normalizedEmail }).select(
    "+emailOTP +emailOTPExpires +otpLastSentAt"
  );

  if (!user) throw new Error("User not found");
  if (user.isVerified) throw new Error("Account already verified");

  const COOLDOWN = 10 * 1000;
  if (
    user.otpLastSentAt &&
    Date.now() - user.otpLastSentAt.getTime() < COOLDOWN
  ) {
    throw new Error("Please wait before requesting a new OTP");
  }

  const otp = generateOTP();
  const hashedOTP = await bcrypt.hash(otp, 10);

  user.emailOTP = hashedOTP;
  user.emailOTPExpires = Date.now() + OTP_EXPIRY;
  user.otpLastSentAt = new Date();

  await user.save();
  await verificationOtp(normalizedEmail, otp);

  return { message: "OTP resent", email: normalizedEmail };
};


//   LOGIN
export const loginService = async (email, password) => {
  const user = await User.findOne({
    email: normalizeEmail(email),
  }).select("+password +refreshToken");

  if (!user) throw new Error("Invalid credentials");
  if (!user.isVerified) throw new Error("Account not verified");

  const match = await user.comparePassword(password);
  if (!match) throw new Error("Invalid credentials");

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  user.refreshToken = refreshToken;
  await user.save();

  return { accessToken, refreshToken };
};


//   REFRESH TOKEN
export const refreshTokenService = async (oldRefreshToken) => {
  let decoded;

  try {
    decoded = jwt.verify(
      oldRefreshToken,
      process.env.JWT_REFRESH_SECRET
    );
  } catch {
    throw new Error("Invalid refresh token");
  }

  const user = await User.findById(decoded.id).select(
    "+refreshToken"
  );

  if (!user || user.refreshToken !== oldRefreshToken) {
    throw new Error("Invalid refresh token");
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  user.refreshToken = refreshToken;
  await user.save();

  return { accessToken, refreshToken };
};


//   FORGOT PASSWORD
export const forgotPasswordService = async (email) => {
  const normalizedEmail = normalizeEmail(email);

  const user = await User.findOne({ email: normalizedEmail }).select(
    "+resetOTP +resetOTPExpires"
  );

  if (!user) throw new Error("User not found");

  const otp = generateOTP();
  const hashedOTP = await bcrypt.hash(otp, 10);

  user.resetOTP = hashedOTP;
  user.resetOTPExpires = Date.now() + OTP_EXPIRY;

  await user.save();
  await resetPassOtp(normalizedEmail, otp);

  return { message: "Password reset code sent", email: normalizedEmail };
};


//   RESET PASSWORD
export const resetPasswordService = async (email, otp, newPassword) => {
  const user = await User.findOne({
    email: normalizeEmail(email),
  }).select("+resetOTP +resetOTPExpires");

  if (!user) throw new Error("User not found");
  if (!user.resetOTP || user.resetOTPExpires < Date.now()) {
    throw new Error("OTP expired");
  }

  const match = await bcrypt.compare(otp, user.resetOTP);
  if (!match) throw new Error("Invalid OTP");

  user.password = newPassword;
  user.resetOTP = undefined;
  user.resetOTPExpires = undefined;
  user.refreshToken = null;

  await user.save();

  return { message: "Password reset successful" };
};


//   LOGOUT
export const logoutService = async (userId) => {
  const user = await User.findById(userId).select("+refreshToken");
  if (user) {
    user.refreshToken = null;
    await user.save();
  }
};
