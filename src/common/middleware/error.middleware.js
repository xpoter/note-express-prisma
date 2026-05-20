import { mapPrismaError } from "../errors/mapPrismaError.js";

import AppError from "../errors/AppError.js";

export default function errorMiddleware(err, req, res, next) {

    console.log("ERROR NAME:", err.name);
  console.log("ERROR MESSAGE:", err.message);
  console.log("ERROR CODE:", err.code);
  console.log("ERROR STACK:", err.stack);

  let error = err;

  // 1. Handle Prisma errors
  if (err.code?.startsWith("P")) {
    error = mapPrismaError(err);
  }

  // 2. Ensure AppError format
  if (!(error instanceof AppError)) {
    error = new AppError(
      error.message || "Internal server error",
      500
    );
  }

  return res.status(error.statusCode).json({
    success: false,
    message: error.message,
  });
}