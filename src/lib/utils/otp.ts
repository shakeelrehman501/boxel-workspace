import bcrypt from "bcryptjs";
import { randomInt } from "node:crypto";

// Generate 6-digit OTP
export const generateOTP = (): string => {
  return randomInt(100000, 1000000).toString();
};

// Hash OTP
export const hashOTP = async (otp: string): Promise<string> => {
  return bcrypt.hash(otp, 10);
};

// Compare OTP
export const compareOTP = async (
  otp: string,
  hashedOTP: string,
): Promise<boolean> => {
  return bcrypt.compare(otp, hashedOTP);
};

// Generate OTP Expiry (10 Minutes)
export const generateOTPExpiry = (): Date => {
  return new Date(Date.now() + 10 * 60 * 1000);
};
