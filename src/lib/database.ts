import mongoose from "mongoose";

async function connectDB(): Promise<void> {
  const MONGODB_URI = process.env.MONGODB_URI ?? "";

  if (mongoose.connection.readyState === 1) {
    console.log("Already connected to DB");
    return;
  }

  try {
    // await mongoose.connect(MONGODB_URI);
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 20000,
    });
    console.log("DB connected successfully");
  } catch (error) {
    console.log("DB connection failed:", error);
    process.exit(1);
  }
}

export default connectDB;
