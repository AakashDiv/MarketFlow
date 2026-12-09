
const express = require("express");
const Route = express.Router();

const {
    registerController,
    loginController,
    refreshTokenController,
    logoutController,
    forgotController,
    profileController
} = require("../../controllers/auth/auth.controller");

const {registerValidation, loginValidation} = require("../../validation/auth/index");

const authorization = require("../../services/auth/authorization");
const authPermission = require("../../services/auth/authPermission")


Route.post("/auth/register",registerValidation, registerController)
Route.post("/auth/login", loginValidation, loginController)
Route.post("/auth/refresh", refreshTokenController)
Route.post("/auth/logout", logoutController)
Route.get("/auth/profile", authorization, profileController)


module.exports = Route