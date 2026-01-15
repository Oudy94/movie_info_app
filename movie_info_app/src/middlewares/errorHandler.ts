import type { ErrorRequestHandler } from "express";
import { isAppError } from "../types/errors";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const e = isAppError(err)
    ? err
    : ({
        status: 500,
        code: "INTERNAL_ERROR",
        message: "Unexpected error",
      } as const);

  res.status(e.status).json({
    error: {
      code: e.code,
      message: e.message,
    },
  });
};
