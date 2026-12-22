import type {
  ApiErrorResponse,
  NormalizedApiError,
} from "../../../types/api.types";

export const normalizeError = (
  error: unknown
): NormalizedApiError => {

  if (error && typeof error === "object") {
    if ("status" in error) {
      const data = (
        "data" in error ? error.data : null
      ) as Partial<ApiErrorResponse> | null;
      return {
        message:
          data?.message ||
          ("error" in error &&
          typeof error.error === "string"
            ? error.error
            : "Something went wrong"),

        status:
          typeof error.status === "number" ||
          typeof error.status === "string"
            ? error.status
            : null,

        fieldErrors:  data?.errors?.fieldErrors ?? null,
      };
    }

    if (
      "message" in error &&
      typeof error.message === "string"
    ) {
      return {
        message: error.message,
        status: null,
        fieldErrors: null,
      };
    }
  }

  return {
    message: "Something went wrong",
    status: null,
    fieldErrors: null,
  };
};