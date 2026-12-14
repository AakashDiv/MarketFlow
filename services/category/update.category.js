const mongoose = require("mongoose");
const Users = require("../../models/users/users.model");
const Category = require("../../models/category/category.model");
const {
  BadRequest,
  Unauthorized,
  Forbidden,
  NotFound,
  Conflict,
} = require("../../utils/index");

const updateCategory = async (userId, categoryId, updateData) => {
  const user = await Users.findById(userId).select("role");
  if (!user) {
    throw new NotFound("user not found");
  }
  if (user.role !== "admin") {
    throw new Forbidden("You do not have permission to access this resource");
  }
};

module.exports = updateCategory;
