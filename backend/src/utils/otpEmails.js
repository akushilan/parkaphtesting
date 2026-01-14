import axios from "axios";

const brevo = axios.create({
  baseURL: "https://api.brevo.com/v3",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Email Verification OTP
export const verificationOtp = async (email, otp) => {
  if (!process.env.BREVO_API_KEY) {
    throw new Error("BREVO_API_KEY is missing");
  }

  await brevo.post(
    "/smtp/email",
    {
      sender: {
        name: "Parka PH",
        email: "docenaelberth9@gmail.com",
      },
      to: [{ email }],
      subject: "Verify your Email",
      htmlContent: `
        <div style="font-family: Arial, sans-serif">
          <h2>Email Verification</h2>
          <p>Your verification code is:</p>
          <h1 style="letter-spacing: 4px">${otp}</h1>
          <p>This code expires in 10 minutes.</p>
        </div>
      `,
    },
    {
      headers: {
        "api-key": process.env.BREVO_API_KEY,
      },
    }
  );
};

// Password Reset OTP
export const resetPassOtp = async (email, otp) => {
  if (!process.env.BREVO_API_KEY) {
    throw new Error("BREVO_API_KEY is missing");
  }

  await brevo.post(
    "/smtp/email",
    {
      sender: {
        name: "Inventory System",
        email: "docenaelberth9@gmail.com",
      },
      to: [{ email }],
      subject: "Password Reset Code",
      htmlContent: `
        <div style="font-family: Arial, sans-serif">
          <h2>Password Reset</h2>
          <p>Your reset code is:</p>
          <h1 style="letter-spacing: 4px">${otp}</h1>
          <p>This code expires in 10 minutes.</p>
        </div>
      `,
    },
    {
      headers: {
        "api-key": process.env.BREVO_API_KEY,
      },
    }
  );
};
