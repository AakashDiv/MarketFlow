const registerService = require("../../services/auth/register.service");
const {
  CustomApiError,
  ApiResponse,
  BadRequest,
} = require("../../utils/index");
const registerValidation = require("../../validation/auth/register.validation");

//Register controller
const registerController = async (req, res, next) => {
  try {
    const newuser = await registerService(req.body);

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
  return res.status(200).json("login api run successfuly");
};

//RefreshToken controller
const refreshTokenController = async (req, res, next) => {
  return res.status(200).json("refreshToken api run successfuly");
};

//Logout controller
const logoutController = async (req, res, next) => {
  return res.status(200).json("logoutController api run successfuly");
};

//Forgot controller
const forgotController = async (req, res, next) => {
  return res.status(200).json("forgotController api run successfuly");
};

//Get Profile controller
const profileController = async (req, res, next) => {
  return res.status(200).json("profileController api run successfuly");
};

module.exports = {
  registerController,
  loginController,
  refreshTokenController,
  logoutController,
  forgotController,
  profileController,
};
