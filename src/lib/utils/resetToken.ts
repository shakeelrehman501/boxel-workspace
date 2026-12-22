import { randomBytes, createHash } from "node:crypto";

// Generate Reset Token
export const generateResetToken = (): string => {
  return randomBytes(32).toString("hex");
};

// Hash Reset Token
export const hashResetToken = (token: string): string => {
  return createHash("sha256")
    .update(token)
    .digest("hex");
};

// Generate Reset Token Expiry (10 Minutes)
export const generateResetTokenExpiry = (): Date => {
  return new Date(Date.now() + 10 * 60 * 1000);
};