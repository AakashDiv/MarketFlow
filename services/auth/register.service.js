const Users = require("../../models/users/users.model");
const Sessions = require("../../models/sessions/sessions.model");
const BadRequest = require("../../utils/BadRequest");
const {
  createAccessToken,
  createRefreshToken,
  hashToken,
  createAccessTokenRefreshToken,
} = require("../../services/auth/auth.service");

const registerService = async (res, userData, meta) => {
  const { name, email, phone, password, role="customer" } = userData;

  //check user not exit
  const emailTaken = await Users.exists({ email: email });

  if (emailTaken) {
    throw new BadRequest("User already register");
  }

  //create user
  const user = await Users.create({
    name: {
      firstname: name.firstname,
      lastname: name.lastname,
    },
    email,
    phone,
    password,
    role,
  });

  const payload = {
    userID: user._id,
    role: user.role,
  };

  //Create Access token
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

module.exports = registerService;
