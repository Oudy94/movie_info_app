import type { RequestHandler } from "express";

export const notFound: RequestHandler = (_req, _res, next) => {
  next({ status: 404, code: "NOT_FOUND", message: "Route not found" });
};
