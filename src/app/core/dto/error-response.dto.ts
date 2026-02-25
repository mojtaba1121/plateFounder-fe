export interface ErrorResponseDto {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}
