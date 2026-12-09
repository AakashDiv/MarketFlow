const Sessions = require("../../models/sessions/sessions.model");
const Users = require("../../models/users/users.model");
const { Unauthorized } = require("../../utils/index");
const JWT = require("jsonwebtoken");
const {
  hashToken,
  createAccessTokenRefreshToken,
} = require("../../services/auth/auth.service");

const refreshTokenService = async (res, req, meta) => {
  const incomingToken = req.cookies.refreshToken;
  if (!incomingToken) {
     throw new Unauthorized("refresh token missing");
  }
  let decode;
  try {
    decode = JWT.verify(incomingToken, process.env.REFRESH_TOKEN_SECRET);
  } catch (error) {
    throw new Unauthorized("Invalid or expired refresh token");
  }
  let tokenHash = hashToken(incomingToken);

  //check session
  const session = await Sessions.findOneAndUpdate({ refreshToken: tokenHash, isRevoked:false }, {$set: {isRevoked: true}} , {new: false} ) ;

  if (!session || session.isRevoked) {
    await Sessions.updateMany(
      { userId: decode.userID },
      { $set: { isRevoked: true } },
    );
    throw new Unauthorized("session reuse detect. please login again");
  }

  if (session.expiresAt <= new Date()) {
    throw new Unauthorized("Session expired");
  }

  const user = await Users.findById(decode.userID);

  if (!user) {
    await Sessions.deleteOne({ _id: session._id });
    throw new Unauthorized("user no longer exist");
  }

  const payload = {
    userID: user._id,
    role: user.role,
  };

  const token = createAccessTokenRefreshToken(res, payload);

  await Sessions.create({
    userId: user._id,
    refreshToken: token.hashedRefreshToken,
    isRevoked: false,
    userAgent: meta.userAgent,
    ipAddress: meta.ipAddress,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  return {
    user: {
      id: user._id,
      name: {
        firstname: user.name.firstname,
        lastname: user.name.lastname,
      },
      email: user.email,
      phone: user.phone,
      role: user.role,
    },
    accessToken: token.accessToken,
    refreshToken: token.refreshToken,
  };
};

module.exports = refreshTokenService;
