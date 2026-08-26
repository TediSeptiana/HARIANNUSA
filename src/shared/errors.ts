export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly code: string = "INTERNAL_SERVER_ERROR",
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ExternalApiError extends AppError {
  constructor(statusCode: number, message: string) {
    super(statusCode, message, "EXTERNAL_API_ERROR");
  }
}
