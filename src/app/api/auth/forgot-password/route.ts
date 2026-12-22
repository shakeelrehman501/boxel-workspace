import { apiResponse, asyncHandler } from "@/lib/api";
import { forgotPasswordSchema } from "@/schemas/auth.schema";
import { sendOtp } from "@/services/auth.service";

export const POST = asyncHandler(async (req) => {
  const body = forgotPasswordSchema.parse(await req.json());

  await sendOtp(body);

  return apiResponse({
    statusCode: 200,
    message: "OTP sent successfully",
  });
});
