import { apiResponse, asyncHandler } from "@/lib/api";
import { resetPasswordSchema } from "@/schemas/auth.schema";
import { resetPassword } from "@/services/auth.service";

export const POST = asyncHandler(async (req) => {
  const body = resetPasswordSchema.parse(await req.json());

  await resetPassword(body);

  return apiResponse({
    statusCode: 200,
    message: "Password reset successfully",
  });
});