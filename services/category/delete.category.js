
const mongoose = require("mongoose")
const Users = require("../../models/users/users.model")
const Category = require("../../models/category/category.model")
const {
  BadRequest,
  Unauthorized,
  Forbidden,
  NotFound,
  Conflict,
} = require("../../utils/index");

const deleteCategoryService = async(userId, categoryId)=>{
     const user = await Users.findById(userId).select("role").lean();

     if(!user){
          throw new NotFound("user does not exist")
     }

     if(user.role !== "admin"){
        throw new Forbidden("you do not have permission to acces this recource")
     }

  
     if(categoryId == undefined || categoryId == null || typeof categoryId !== "string"){
          throw new BadRequest("please provide category id")
     }

     if(!mongoose.Types.ObjectId.isValid(categoryId)){
        throw new BadRequest("please provide valid category id")
     }

  
     const isCategoryExist = await Category.findById(categoryId);

     if(!isCategoryExist){
          throw new NotFound("category does not exist")
     }

     //check if category has product then can not delete 


     //if category has subcategory then delete subcategory 
      const subCategoryExist = await Category.exists({parentCategory: categoryId})


      if(subCategoryExist){
         throw new Conflict("delete sub category first ")
      }


   
      const deletCategory = await Category.findOneAndDelete(
         {_id: isCategoryExist._id}
      )

  return deletCategory

}

module.exports = deleteCategoryService