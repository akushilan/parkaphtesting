import {
  registerService,
  verifyOtpService,
  resendOtpService,
  loginService,
  refreshTokenService,
  forgotPasswordService,
  resetPasswordService,
  logoutService,
} from "../services/auth.services.js";

// helpers
const isEmailValid = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const isPasswordStrong = (password) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(password);

// REGISTER
export const register = async (req, res, next) => {
  try {
    const { fullname, email, password } = req.body;

    if (!fullname || !email || !password) {
      const err = new Error("All fields are required");
      err.status = 400;
      throw err;
    }

    if (!isEmailValid(email)) {
      const err = new Error("Invalid email format");
      err.status = 400;
      throw err;
    }

    if (!isPasswordStrong(password)) {
      const err = new Error(
        "Password must be at least 6 characters and contain uppercase, lowercase, and a number"
      );
      err.status = 400;
      throw err;
    }

    const result = await registerService(fullname, email, password);

    res.status(201).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

// VERIFY OTP
export const verifyOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      const err = new Error("Email and OTP are required");
      err.status = 400;
      throw err;
    }

    if (!/^\d{6}$/.test(otp)) {
      const err = new Error("OTP must be 6 digits");
      err.status = 400;
      throw err;
    }

    const result = await verifyOtpService(email, otp);

    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

// RESEND OTP
export const resendOtp = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      const err = new Error("Email is required");
      err.status = 400;
      throw err;
    }

    if (!isEmailValid(email)) {
      const err = new Error("Invalid email format");
      err.status = 400;
      throw err;
    }

    const result = await resendOtpService(email);

    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

// LOGIN
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      const err = new Error("Email and password are required");
      err.status = 400;
      throw err;
    }

    const result = await loginService(email, password);

    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

// REFRESH TOKEN
export const refreshToken = async (req, res, next) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) {
      const err = new Error("Refresh token missing");
      err.status = 401;
      throw err;
    }

    const result = await refreshTokenService(token);

    res
      .cookie("refreshToken", result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .status(200)
      .json({ success: true, accessToken: result.accessToken });
  } catch (error) {
    next(error);
  }
};

// FORGOT PASSWORD
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      const err = new Error("Email is required");
      err.status = 400;
      throw err;
    }

    if (!isEmailValid(email)) {
      const err = new Error("Invalid email format");
      err.status = 400;
      throw err;
    }

    const result = await forgotPasswordService(email);

    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

// RESET PASSWORD
export const resetPassword = async (req, res, next) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      const err = new Error("All fields are required");
      err.status = 400;
      throw err;
    }

    if (!/^\d{6}$/.test(otp)) {
      const err = new Error("OTP must be 6 digits");
      err.status = 400;
      throw err;
    }

    if (!isPasswordStrong(newPassword)) {
      const err = new Error(
        "Password must be at least 6 characters and contain uppercase, lowercase, and a number"
      );
      err.status = 400;
      throw err;
    }

    const result = await resetPasswordService(email, otp, newPassword);

    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

// LOGOUT
export const logout = async (req, res, next) => {
  try {
    if (req.user?.id) {
      await logoutService(req.user.id);
    }

    res.clearCookie("refreshToken").status(200).json({ success: true, message: "Logged out" });
  } catch (error) {
    next(error);
  }
};
