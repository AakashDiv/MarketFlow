const Users = require("../../models/users/users.model");
const Sessions = require("../../models/sessions/sessions.model");
const { BadRequest } = require("../../utils/index");
const { createAccessTokenRefreshToken } = require("./auth.service");

const loginService = async (res, userData, meta = {}) => {
  const { email, password } = userData;

  //check user exist
  const user = await Users.findOne({ email: email }).select("+password");

  if (!user) {
    throw new BadRequest("Invalid email or password");
  }

  //check password compare
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new BadRequest("Invalid email or password");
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

module.exports = loginService;
