export type FieldErrors = Record<string, string[] | undefined>;

export interface ApiErrorResponse {
  success: false;
  statusCode: number;
  message: string;
  errors?: {
    formErrors: string[];
    fieldErrors: FieldErrors;
  } | null;
}

export interface NormalizedApiError {
  message: string;
  status: number | string | null;
  fieldErrors: FieldErrors | null;
}