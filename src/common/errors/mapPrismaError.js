import AppError from "./AppError.js";


export  function mapPrismaError(error){

  // Record not found
  if (error.code === "P2025") {
    return new AppError("Resource not found", 404);
  }

  // Unique constraint failed
  if (error.code === "P2002") {
    return new AppError("Duplicate entry", 409);
  }

  // Default fallback
  return new AppError("Database error", 500);
}