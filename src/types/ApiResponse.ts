// export interface ApiResponse {
//   success: boolean;
//   message: string;
// }

export type ApiResponse<T = unknown> = {
  success: boolean;
  message: string;
  data?: T;
};