import { z } from "zod";

import {
  nameValidation,
  emailValidation,
  confirmPasswordValidation,
  passwordsMatch,
  passwordMismatch,
  phoneNumberValidation,
  departmentValidation,
  statusValidation,
  otpValidation,
  resetTokenValidation,
} from "./auth.validation";

/* Signup Schema */
export const signupSchema = confirmPasswordValidation
  .extend({
    username: nameValidation,
    phoneNo: phoneNumberValidation,
    email: emailValidation,
    department: departmentValidation,
    status: statusValidation,
  })
  .strict()
  .refine(passwordsMatch, passwordMismatch);

/* Login Schema */
export const loginSchema = z.strictObject({
  email: emailValidation,
  password: z
    .string({ error: "Password is required" })
    .min(1, "Password is required"),
});

/* Forgot Password Schema */
export const forgotPasswordSchema = z.strictObject({
  email: emailValidation,
});

/* Verify OTP Schema */
export const verifyOtpSchema = z.strictObject({
  email: emailValidation,
  otp: otpValidation,
});

/* Reset Password Schema */
export const resetPasswordSchema = confirmPasswordValidation
  .extend({
    email: emailValidation,
    resetToken: resetTokenValidation,
  })
  .strict()
  .refine(passwordsMatch, passwordMismatch);

/* Inferred Types */
export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;