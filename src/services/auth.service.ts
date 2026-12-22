import { ApiError } from "@/lib/api";
import connectDB from "@/lib/database";
import type {
  ForgotPasswordInput,
  ResetPasswordInput,
  SignupInput,
  VerifyOtpInput,
} from "@/schemas/auth.schema";
import User from "@/models/user.model";
import bcrypt from "bcryptjs";
import {
  compareOTP,
  generateOTP,
  generateOTPExpiry,
  hashOTP,
} from "@/lib/utils/otp";
import { sendOTPMail } from "@/lib/utils/send-otp-mail";
import {
  generateResetToken,
  generateResetTokenExpiry,
  hashResetToken,
} from "@/lib/utils/resetToken";

const registerUser = async (data: SignupInput) => {
  const { username, phoneNo, email, department, status, password } = data;

  await connectDB();

  // Check if user already exists
  const existingUser = await User.exists({ email });

  if (existingUser) {
    throw ApiError.conflict("Email already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const user = await User.create({
    username,
    phoneNo,
    email,
    department,
    status,
    password: hashedPassword,
  });
  // Fetch Saved User
  const savedUser = await User.findById(user._id).select("+password");

  // Check Password After Saving
  if (savedUser?.password) {
    console.log(
      "After saving:",
      await bcrypt.compare(password, savedUser.password),
    );

    console.log("Same hash:", hashedPassword === savedUser.password);
  }
  // Return safe user data
  return {
    id: user._id.toString(),
    username: user.username,
    phoneNo: user.phoneNo,
    email: user.email,
    department: user.department,
    status: user.status,
    role: user.role,
  };
};

const sendOtp = async (data: ForgotPasswordInput) => {
  const { email } = data;

  await connectDB();

  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(
      404,
      "User not found. Please register your email first.",
    );
  }

  // Generate OTP
  const otp = generateOTP();

  // Hash OTP
  const hashedOTP = await hashOTP(otp);

  // Save OTP with 60-second resend cooldown
  const result = await User.updateOne(
    {
      _id: user._id,
      $or: [
        { otpSentAt: { $exists: false } },
        { otpSentAt: { $lte: new Date(Date.now() - 60000) } },
      ],
    },
    {
      $set: {
        otp: hashedOTP,
        otpExpiry: generateOTPExpiry(),
        otpAttempts: 0,
        otpSentAt: new Date(),
      },
      $unset: {
        resetToken: 1,
        resetTokenExpiry: 1,
      },
    },
  );

  if (result.modifiedCount !== 1) {
    return;
  }

  // Send OTP Email
  try {
    await sendOTPMail(otp, email);
  } catch (error) {
    await User.updateOne(
      { _id: user._id, otp: hashedOTP },
      {
        $unset: {
          otp: 1,
          otpExpiry: 1,
          otpAttempts: 1,
          otpSentAt: 1,
        },
      },
    );

    throw error;
  }
};

const verifyOtp = async (data: VerifyOtpInput) => {
  const { email, otp } = data;

  await connectDB();

  const user = await User.findOne({ email }).select(
    "+otp +otpExpiry +otpAttempts",
  );

  // Check OTP
  if (!user || !user.otp || !user.otpExpiry) {
    throw new ApiError(400, "Invalid or expired OTP");
  }

  // Check OTP Expiry
  if (user.otpExpiry.getTime() <= Date.now()) {
    throw new ApiError(400, "OTP has expired");
  }

  // Compare OTP
  const isValidOTP = await compareOTP(otp, user.otp);

  if (!isValidOTP) {
    throw new ApiError(400, "Invalid OTP");
  }

  // Generate Reset Token
  const resetToken = generateResetToken();

  // Hash Reset Token
  const hashedResetToken = hashResetToken(resetToken);

  // Save Reset Token and Delete OTP
  const result = await User.updateOne(
    {
      _id: user._id,
      otp: user.otp,
      otpExpiry: { $gt: new Date() },
    },
    {
      $set: {
        resetToken: hashedResetToken,
        resetTokenExpiry: generateResetTokenExpiry(),
      },
      $unset: {
        otp: 1,
        otpExpiry: 1,
        otpAttempts: 1,
      },
    },
  );

  if (result.modifiedCount !== 1) {
    throw new ApiError(400, "Invalid or expired OTP");
  }

  return { resetToken };
};

const resetPassword = async (data: ResetPasswordInput) => {
  const { email, resetToken, password } = data;

  await connectDB();

  // Hash Received Reset Token
  const hashedResetToken = hashResetToken(resetToken);

  // Find User with Valid Reset Token
  const user = await User.findOne({
    email,
    resetToken: hashedResetToken,
    resetTokenExpiry: { $gt: new Date() },
  });

  if (!user) {
    throw new ApiError(400, "Invalid or expired reset token");
  }

  // Hash New Password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Update Password and Delete Reset Token
  const result = await User.updateOne(
    {
      _id: user._id,
      resetToken: hashedResetToken,
      resetTokenExpiry: { $gt: new Date() },
    },
    {
      $set: {
        password: hashedPassword,
      },
      $unset: {
        resetToken: 1,
        resetTokenExpiry: 1,
      },
    },
  );

  if (result.modifiedCount !== 1) {
    throw new ApiError(400, "Invalid or expired reset token");
  }
};

export { registerUser, sendOtp, verifyOtp, resetPassword };
