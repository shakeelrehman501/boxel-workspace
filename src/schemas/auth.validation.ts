import { DEPARTMENTS, STATUS } from "@/constants/user";
import { z } from "zod";

const nameValidation = z
  .string({ error: "Name is required" })
  .trim()
  .min(1, "Name is required")
  .min(3, "Name must contain at least 3 characters")
  .max(20, "Name cannot exceed 20 characters")
  .regex(/^[a-zA-Z]+(?:[ '-][a-zA-Z]+)*$/, "Invalid name format");

const phoneNumberValidation = z
  .string({ error: "Phone number is required" })
  .min(1, "Phone number is required")
  .trim()
  .regex(/^03[0-9]{9}$/, "Enter a valid mobile number");

const emailValidation = z
  .string({ error: "Email is required" })
  .trim()
  .toLowerCase()
  .min(1, "Email is required")
  .max(254, "Email cannot exceed 254 characters")
  .email("Please provide a valid email address");

const departmentValidation = z.enum(DEPARTMENTS, {
  error: (issue) =>
    issue.input === "" || issue.input == null
      ? "Please select a department"
      : "Please select a valid department",
});

const statusValidation = z.enum(STATUS, {
  error: (issue) =>
    issue.input === "" || issue.input == null
      ? "Please select a status"
      : "Please select a valid status",
});

// Yahan aapke existing password rules hain
const passwordValidation = z
  .string({ error: "Password is required" })
  .min(1, "Password is required")
  // .min(8, "Password must be at least 8 characters long")
  .max(32, "Password cannot exceed 32 characters")
  .refine(
    (value) => new TextEncoder().encode(value).byteLength <= 72,
    "Password exceeds the maximum supported length",
  )
  // .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  // .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  // .regex(/[0-9]/, "Password must contain at least one number")
  // .regex(
  //   /[^A-Za-z0-9]/,
  //   "Password must contain at least one special character",
  // );

const confirmPasswordValidation = z.object({
  password: passwordValidation,
  confirmPassword: z
    .string({ error: "Confirm password is required" })
    .min(1, "Please confirm your password"),
});

const passwordsMatch = (data: z.infer<typeof confirmPasswordValidation>) =>
  data.password === data.confirmPassword;

const passwordMismatch = {
  message: "Password and confirm password do not match",
  path: ["confirmPassword"],
};

const otpValidation = z
  .string({ error: "OTP is required" })
  .trim()
  .regex(/^\d{6}$/, "OTP must be exactly 6 digits");

const resetTokenValidation = z
  .string({ error: "Reset token is required" })
  .regex(/^[a-f0-9]{64}$/, "Invalid reset token");

export {
  nameValidation,
  phoneNumberValidation,
  emailValidation,
  departmentValidation,
  statusValidation,
  passwordValidation,
  confirmPasswordValidation,
  passwordsMatch,
  passwordMismatch,
  otpValidation,
  resetTokenValidation
};
