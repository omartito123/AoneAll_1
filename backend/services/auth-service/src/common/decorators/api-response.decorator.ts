import { v4 as uuidv4 } from 'uuid';

export class ApiResponse {
  static success<T>(data: T, message?: string) {
    return {
      success: true,
      data,
      message,
      timestamp: new Date().toISOString(),
      requestId: uuidv4(),
    };
  }

  static error(code: string, message: string, statusCode: number, details?: Record<string, string[]>) {
    return {
      success: false,
      error: { code, message, statusCode, details },
      timestamp: new Date().toISOString(),
      requestId: uuidv4(),
    };
  }
}
