import { asyncHandler } from "../../common/errors/asyncHandler.js";
import AuthService from "./auth.service.js";

const authService = new AuthService();

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
};

export default class AuthController {
  register = asyncHandler(async (req, res) => {
    const result = await authService.register(req.body, {
      ipAddress: req.ip,
      userAgent: req.headers["user-agent"],
    });
    console.log("REGISTER RESULT:", result);
    res.cookie("accessToken", result.accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", result.refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      success: true,
      user: {
        uuid: result.user.uuid,
        name: result.user.name,
      },
    });
  });

  login = asyncHandler(async (req, res) => {
    const result = await authService.login(req.body, {
      ipAddress: req.ip,
      userAgent: req.headers["user-agent"],
    });

    res.cookie("accessToken", result.accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", result.refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      success: true,
      user: {
        uuid: result.user.uuid,
        name: result.user.name,
      },
    });
  });
}
