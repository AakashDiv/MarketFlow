const registerService = require("../../services/auth/register.service");
const loginService = require("../../services/auth/login.service");
const refreshTokenService = require("../../services/auth/refreshToken.service");
const logoutService = require("../../services/auth/logout.service");
const userProfileService = require("../../services/auth/userProfile.service");
const createAccessTokenRefreshToken = require("../../services/auth/auth.service");

const {
  CustomApiError,
  ApiResponse,
  BadRequest,
} = require("../../utils/index");
const registerValidation = require("../../validation/auth/register.validation");

const clearAuthCookies = (res) => {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV == "production",
    sameSite: "strict",
  };

  res.clearCookie("accessToken", cookieOptions);
  res.clearCookie("refreshToken", cookieOptions);
};

//Register controller
const registerController = async (req, res, next) => {
  try {
    const meta = {
      userAgent: req.headers["user-agent"] || "Unknown",
      ipAddress: req.ip || "Unkown",
    };
    const newuser = await registerService(res, req.body, meta);

    const response = new ApiResponse(
      201,
      newuser,
      "user register successfully",
    );

    return res.status(201).json(response);
  } catch (error) {
    console.log("failed to register", error.message);
    return next(error);
  }
};

//Login controller
const loginController = async (req, res, next) => {
  try {
    const meta = {
      userAgent: req.headers["user-agent"] || "Unkown",
      ipAddress: req.ip || "Unkown",
    };

    const loginUser = await loginService(res, req.body, meta);

    const response = new ApiResponse(200, loginUser, "user login successfully");

    return res.status(200).json(response);
  } catch (error) {
    console.log("failed to login", error.message);
    return next(error);
  }
};

//RefreshToken controller
const refreshTokenController = async (req, res, next) => {
  try {
    const meta = {
      userAgent: req.headers["user-agent"] || "Unkown",
      ipAddress: req.ip || "Unkown",
    };

    const refreshToken = await refreshTokenService(req, res, meta);
    const response = new ApiResponse(
      200,
      refreshToken,
      "Tokens refreshed successfully",
    );
    return res.status(200).json(response);
  } catch (error) {
    console.log("failed to refreshtoken", error.message);
    return next(error);
  }
};

//Logout controller
const logoutController = async (req, res, next) => {
  try {
    const incomingToken = req.cookies?.refreshToken;
    const logoutUser = await logoutService(incomingToken);

    clearAuthCookies(res);

    const response = new ApiResponse(200, logoutUser, "Logout successfully");
    res.status(200).json(response);
  } catch (error) {
    console.log("failed to logtout", error.message);
    return next(error);
  }
};

//Forgot controller
const forgotController = async (req, res, next) => {
  return res.status(200).json("forgotController api run successfuly");
};

//Get Profile controller
const profileController = async (req, res, next) => {
  try {
    const userId = req.user.userID;
    const userProfile = await userProfileService(userId);

    const response = new ApiResponse(
      200,
      userProfile,
      "profile data fetch successfully",
    );

    res.status(200).json(response);
  } catch (error) {
    console.log("failed to get user profile", error.message);
    return next(error);
  }
};

module.exports = {
  registerController,
  loginController,
  refreshTokenController,
  logoutController,
  forgotController,
  profileController,
};
