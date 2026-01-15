export type AppError = {
  status: number;
  code: string;
  message: string;
  details?: unknown;
};

export function isAppError(x: any): x is AppError {
  return (
    x &&
    typeof x === "object" &&
    typeof x.status === "number" &&
    typeof x.code === "string" &&
    typeof x.message === "string"
  );
}
