import { NextResponse } from "next/server";

type SuccessStatus = 200 | 201 | 202;

type ApiResponseOptions<T> = {
  statusCode?: SuccessStatus;
  message?: string;
  data?: T | null;
};

export function apiResponse<T = unknown>({
  statusCode = 200,
  message = "Success",
  data = null,
}: ApiResponseOptions<T> = {}) {
  return NextResponse.json(
    {
      success: true,
      statusCode,
      message,
      data,
    },
    { status: statusCode },
  );
}