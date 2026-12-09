const JWT = require("jsonwebtoken");
const crypto = require("crypto");

const hashToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

const createJWTToken = (payload, secret, expiresIn) => {
  const createToken = JWT.sign(payload, secret, { expiresIn });
  return createToken;
};

const createAccessToken = (user) => {
  return createJWTToken(
    user,
    process.env.ACCESS_TOKEN_SECRET,
    process.env.ACCESS_TOKEN_EXPIRY,
  );
};

const createRefreshToken = (user) => {
  return createJWTToken(
    user,
    process.env.REFRESH_TOKEN_SECRET,
    process.env.REFRESH_TOKEN_EXPIRY,
  );
};

const createAccessTokenRefreshToken = (res, payload) => {
  //create tokens
  const accessToken = createAccessToken(payload);
  const refereshToken = createRefreshToken(payload);
  const hashedRefreshToken = hashToken(refereshToken);

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV == "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", refereshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV == "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  const createAccessTokenRefreshToken = {
    accessToken,
    refereshToken,
    hashedRefreshToken,
  };

  return createAccessTokenRefreshToken;
};

module.exports = {
  createAccessToken,
  createRefreshToken,
  hashToken,
  createAccessTokenRefreshToken,
};
