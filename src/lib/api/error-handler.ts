import { NextResponse } from "next/server";
import { z, ZodError } from "zod";
import { ApiError } from "./api-error";

function errorResponse(
  statusCode: number,
  message: string,
  errors: unknown = null,
) {
  return NextResponse.json(
    {
      success: false,
      statusCode,
      message,
      errors,
    },
    { status: statusCode },
  );
}

export function errorHandler(error: unknown) {
  // Custom API errors
  if (
    error instanceof ApiError &&
    error.statusCode >= 400 &&
    error.statusCode < 500
  ) {
    return errorResponse(error.statusCode, error.message, error.errors);
  }

  // Zod validation errors
  if (error instanceof ZodError) {
    return errorResponse(
      422,
      "Validation failed",
      z.flattenError(error),
    );
  }

  // MongoDB duplicate key errors
  if (
    error instanceof Error &&
    error.name === "MongoServerError" &&
    "code" in error &&
    error.code === 11000
  ) {
    return errorResponse(409, "Resource already exists");
  }

  // Unexpected server errors
  console.error("[API Error]", error);

  return errorResponse(500, "Internal server error");
}
