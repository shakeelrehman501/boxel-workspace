import { resend } from "@/lib/resend";
import { ApiResponse } from "@/types/ApiResponse";
import EmailTemplate from "@/components/email-template";

type resetOtpPramas = {
  email: string;
  username: string;
  otp: string;
};

// const FROM = process.env.EMAIL_FROM ?? "MyApp <onboarding@resend.dev>";

export async function sendResetOTP({
  email,
  username,
  otp,
}: resetOtpPramas): Promise<ApiResponse> {
  try {
    // Resend API errors par throw nahi karta: { data, error } return karta hai
    const { error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Your password reset code",
      react: EmailTemplate({ username, otp }),
    });

    if (error) {
      console.error("[email] Reset OTP failed:", error);
      return { success: false, message: "Failed to send reset OTP email" };
    }

    return { success: true, message: "Reset OTP email sent successfully" };
  } catch (err) {
    // Network jaisi unexpected errors yahan aati hain
    console.error("[email] Reset OTP error:", err);
    return { success: false, message: "Failed to send reset OTP email" };
  }
}
