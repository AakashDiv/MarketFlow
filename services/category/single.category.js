
const mongoose = require("mongoose")
const Category = require("../../models/category/category.model");
const { BadRequest,
  Unauthorized,
  Forbidden,
  NotFound} = require("../../utils/index")


const singleCategoryService = async(categoryId)=>{

     if(!mongoose.Types.ObjectId.isValid(categoryId)){
           throw new BadRequest("please provide valid category id")
      }
         
      const categoryExist = await Category.findById(categoryId);

     

      if(!categoryExist){
        throw new NotFound("category does not exist")
      }

      return categoryExist

}

module.exports = singleCategoryService