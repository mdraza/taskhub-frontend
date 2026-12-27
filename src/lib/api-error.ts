export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly code?: string;
  public readonly details?: unknown;
  public readonly requestId?: string;

  constructor(
    statusCode: number,
    message: string,
    code?: string,
    details?: unknown,
    requestId?: string,
  ) {
    super(message);

    this.name = "ApiError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.requestId = requestId;

    Object.setPrototypeOf(this, ApiError.prototype);
  }
}
