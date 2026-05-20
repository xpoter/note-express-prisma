import { verifyAccessToken } from "../../utils/jwt.js";
import AppError from "../errors/AppError.js";

export const authMiddleware = (req, res, next) => {
  const token = req.cookies.accessToken;

  if (!token) {
    throw new AppError("Unauthorized", 401);
  }
  const decoded = verifyAccessToken(token);

  req.user = decoded;

  next();
};
