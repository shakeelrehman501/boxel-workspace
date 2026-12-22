
import { apiResponse, asyncHandler } from "@/lib/api";
import { verifyOtpSchema } from "@/schemas/auth.schema";
import { verifyOtp } from "@/services/auth.service";

export const POST = asyncHandler(async (req) => {
  const body = verifyOtpSchema.parse(await req.json());

  const data = await verifyOtp(body);

  return apiResponse({
    statusCode: 200,
    message: "OTP verified successfully",
    data,
  });
});

