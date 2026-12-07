
const express = require("express");
const Route = express.Router();

const {
    registerController,
    loginController,
    refreshTokenController,
    logoutController,
    forgotController,
    profileController
} = require("../../controllers/auth/auth.controller")


Route.post("/auth/register", registerController)


module.exports = Route