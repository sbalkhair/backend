import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export const errorHandler = (err: Error | ZodError, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      errors: err.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  let title = "Error";

  switch (statusCode) {
    case 400:
      title = "Bad Request";
      break;
    case 401:
      title = "Unauthorized";
      break;
    case 403:
      title = "Forbidden";
      break;
    case 404:
      title = "Not Found";
      break;
    case 405:
      title = "Method Not Allowed";
      break;
    case 409:
      title = "Conflict";
      break;
    case 422:
      title = "Unprocessable Entity";
      break;
    case 500:
      title = "Internal Server Error";
      break;
    case 502:
      title = "Bad Gateway";
      break;
    case 503:
      title = "Service Unavailable";
      break;
    case 504:
      title = "Gateway Timeout";
      break;
    default:
      title = "Error";
      break;
  }

  res.status(statusCode).json({
    success: false,
    title,
    message: err.message || "Something went wrong",
  });
};
