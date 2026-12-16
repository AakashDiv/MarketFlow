const Category = require("../../models/category/category.model");
const { NotFound, Forbidden } = require("../../utils/index");

const getAllCategoriesService = async (query = {}) => {
  const filter = {};

  if (query.level) {
    filter.level = query.level;
  }

  if (query.parentCategory) {
    filter.parentCategory = query.parentCategory == "null" ? null : query.parentCategory;
  }

  const allCategories = await Category.find(filter)
    .populate("parentCategory" , "title  level")
    .sort({ level: 1, title: 1 })
    .lean();

  return allCategories;
};

module.exports = getAllCategoriesService;
