import { apiResponse, asyncHandler } from "@/lib/api";
import { signupSchema } from "@/schemas/auth.schema";
import { registerUser } from "@/services/auth.service";

export const POST = asyncHandler(async (req) => {
  const body = signupSchema.parse(await req.json());
  
  const user = await registerUser(body);
  return apiResponse({
    statusCode: 200,
    message: "User created successfully",
    data:user
  });
});


