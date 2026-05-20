import jwt from "jsonwebtoken";

export const generateAccessToken = (user) => {
  return jwt.sign(
    {
      uuid: user.uuid,
      name: user.name,
    },
    process.env.JWT_ACCESS_SECRET,
    {
      expiresIn:
        process.env.ACCESS_TOKEN_EXPIRES,
    }
  );
};

export const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      uuid: user.uuid,
    },
    process.env.JWT_REFRESH_SECRET,
    {
      expiresIn:
        process.env.REFRESH_TOKEN_EXPIRES,
    }
  );
};

export const verifyAccessToken = (
  token
) => {
  return jwt.verify(
    token,
    process.env.JWT_ACCESS_SECRET
  );
};

export const verifyRefreshToken = (
  token
) => {
  return jwt.verify(
    token,
    process.env.JWT_REFRESH_SECRET
  );
};