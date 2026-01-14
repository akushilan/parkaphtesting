import mongoose from "mongoose";

export const connectDB = async () => {
  console.log("CONNECTING TO DATABASE...");

  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/parka";

  try {
    await mongoose.connect(uri);
    console.log("SUCCESSFULLY CONNECTED TO DATABASE");
  } catch (error) {
    console.error("DATABASE CONNECTION FAILED:", error.message);
    console.error(error);
    process.exit(1);
  }
};
