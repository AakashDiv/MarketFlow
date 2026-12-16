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

const updateCategoryService = async (userId, categoryId, updateData) => {

   const {title, description, categoryImage, parentCategory, level} = updateData

  const user = await Users.findById(userId).select("role");
  if (!user) {
    throw new NotFound("user not found");
  }
  if (user.role !== "admin") {
    throw new Forbidden("You do not have permission to access this resource");
  }

 if(categoryId && !mongoose.Types.ObjectId.isValid(categoryId)){
    throw new BadRequest("please provide valid category id")
 }


  const isCategoryExist = await Category.findById(categoryId);

  if(!isCategoryExist){
        throw new NotFound("Category does not exist")
  }

  const updates = {};


        if(title != undefined){

           if(typeof title !== "string" || !title.trim()){
              throw new BadRequest("title can not be empty")
           }
           
             const cleanTtile = title.trim().toLowerCase();

              if(cleanTtile !== isCategoryExist.title){
                const duplicateCategoryName = await Category.findOne({
                  title: cleanTtile, 
                  _id: {$ne: categoryId}
                }
                         
             ).lean()
          

             if(duplicateCategoryName){
                  throw new BadRequest("a category with this name already exist")
             }

                   updates.title = title
              }

        }

        if(description !== undefined){
          if(typeof description !== "string" || !description.trim()){
               throw new BadRequest("category description can not be empty")
          }
              updates.description = description
        }

        if(categoryImage !== undefined){
           if(typeof categoryImage !== "string" || !categoryImage.trim() ){
                 throw new BadRequest("")
           }
            updates.categoryImage = categoryImage
        }


     if(parentCategory !== undefined){
            if(parentCategory == null || parentCategory == ""){
                  updates.parentCategory = null;
                  updates.level = 1
            }else{
                if(!mongoose.Types.ObjectId.isValid(parentCategory)){
                    throw new BadRequest("please provide valid parent category id")
                }

      //check parent category id not same child id 
        if(parentCategory.toString() == categoryId.toString()){
          throw new BadRequest("parent id and child id can not be same")
        }


        const parentDoc = await Category.findById(parentCategory);

        if(!parentDoc){
          throw new NotFound("parent cateogry not found")
        }

           if(parentDoc.parentCategory?.toString() == categoryId.toString()){
                    throw new BadRequest("circular category hierachy is not allowed")
           } 


           updates.parentCategory = parentDoc._id;
           updates.level = parentDoc.level + 1


            }
     }

       
      if(Object.keys(updates).length == 0){
           throw new BadRequest("No valid fileds provide to update")
      }



  const updateCategory = await Category.findByIdAndUpdate(
    categoryId, 
    {$set: updates},
    {new: true, runValidators: true}
  )

  return updateCategory

};

module.exports = updateCategoryService;
