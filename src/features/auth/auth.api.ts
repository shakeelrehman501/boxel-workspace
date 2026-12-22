import { baseApi } from "@/lib/redux/api/base-api";

import type { SignupInput, ForgotPasswordInput, VerifyOtpInput, ResetPasswordInput } from "@/schemas/auth.schema";

import type { ApiResponse } from "@/types/ApiResponse";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Register User
    registerUser: builder.mutation<ApiResponse, SignupInput>({
      query: (data) => ({
        url: "/auth/sign-up",
        method: "POST",
        body: data,
      }),
    }),

    // Forgot Password
    forgotPassword: builder.mutation<ApiResponse, ForgotPasswordInput>({
      query: (data) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: data,
      }),
    }),

    // Verify OTP
    verifyOtp: builder.mutation<
      ApiResponse<{ resetToken: string }>,
      VerifyOtpInput
    >({
      query: (data) => ({
        url: "/auth/verify-otp",
        method: "POST",
        body: data,
      }),
    }),

    // Reset Password
    resetPassword: builder.mutation<ApiResponse, ResetPasswordInput>({
      query: (data) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useForgotPasswordMutation,
  useVerifyOtpMutation,
  useResetPasswordMutation,
} = authApi;