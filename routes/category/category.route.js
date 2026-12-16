
const express = require("express");
const Router = express.Router();

const {createCategoryController,
    getAllCategoryController,
    singleCategoryController,
    updateCategoryController,
    deleteCategoryController} = require("../../controllers/category/category.controller");

 const authorization = require("../../services/auth/authorization");
 const authPermission = require("../../services/auth/authPermission")

 const categoryValidation = require("../../validation/category/category.validation")

 Router.post("/category", authorization, authPermission("admin"), categoryValidation, createCategoryController);
 Router.get("/cateogies/all", getAllCategoryController)
 Router.get("/category/:id", singleCategoryController)
 Router.patch("/category/:id", authorization, authPermission("admin"), updateCategoryController)
 Router.delete("/category/:id", authorization, authPermission("admin"), deleteCategoryController)

 module.exports = Router