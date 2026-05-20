import AuthRepository from "./auth.repository.js";

import {
  hashedPassword,
  comparePassword,
} from "../../utils/hash.js";
import {
  verifyRefreshToken,
  generateRefreshToken,
  generateAccessToken,
} from "../../utils/jwt.js";
import AppError from "../../common/errors/AppError.js";

const authRepository = new AuthRepository();

export default class AuthService {
  async register(data, meta) {
    const existingUser = await authRepository.findUserByEmail(data.email);

    if (existingUser) {
      throw new AppError("User already exists", 400);
    }

    const password = await hashedPassword(data.password);

    const user = await authRepository.createUser({
      name: data.name,
      email: data.email,
      password: password,
    });
    console.log("USER:", user);
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    console.log("TOKENS:", accessToken, refreshToken);

    await authRepository.createSession({
      userId: user.uuid,
      refreshToken,
      ipAddress: meta.ipAddress,
      userAgent: meta.userAgent,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
    console.log("SESSION CREATED");

    return {
      user,
      accessToken,
      refreshToken,
    };
  }

  //login function

  async login(data, meta) {
    const user = await authRepository.findUserByEmail(data.email);
    if (!user) {
      throw new AppError("Invalid credential", 400);
    }
    const validPassword = await comparePassword(data.password, user.password);

    if (!validPassword) {
      throw new AppError("New invalid", 400);
    }
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    await authRepository.createSession({
      userId: user.uuid,
      refreshToken,
      ipAddress: meta.ipAddress,
      userAgent: meta.userAgent,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return {
      user,
      accessToken,
      refreshToken,
    };
  }

  async refreshToken(refreshToken){
    const decoded = verifyRefreshToken(refreshToken);

    const session = await authRepository.findSessionByToken(refreshToken);

    if (!session) {
        throw new AppError("Invalid session", 400)
    }

    const user = await authRepository.findUserByUUID(decoded.uuid);
     const newAccessToken =
      generateAccessToken(user);

    return {
      accessToken:
        newAccessToken,
    };
  }

  async logout(refreshToken) {

    return authRepository
      .deleteSessionByToken(
        refreshToken
      );
  }
}
