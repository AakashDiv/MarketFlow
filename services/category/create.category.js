
const monggose = require("mongoose")
const Users = require("../../models/users/users.model");
const Category = require("../../models/category/category.model");
const {NotFound, Forbidden, BadRequest, Conflict} = require("../../utils/index")


const createCatgoryService = async(userId, data)=>{

    const {title, description, categoryImage, parentCategory, level} = data
        const user = await Users.findById(userId).select("role").lean();

        



        if(!user){
               throw new NotFound("user does not exist") 
        }

        if(user.role !== "admin"){
            throw new Forbidden("you have no permission to access this resource")
        }


        const catTitle = title?.trim()?.toLowerCase()


     const existCategory = await Category.findOne({title: catTitle}).lean()

     if(existCategory){
          throw new Conflict("A category with this name already exists")
     }

   
     if(parentCategory && !monggose.Types.ObjectId.isValid(parentCategory) ){
        
        throw new BadRequest("please provide valide parent category id")
    }
    
    
let valideParent = null
let calulateedLevel = 1

    if(parentCategory){
        const isParentCatExist = await Category.findOne({_id: parentCategory});
    if(!isParentCatExist){
          throw new NotFound("category does not exist")
    }

 
     valideParent = isParentCatExist._id;
     calulateedLevel = isParentCatExist.level + 1
     
    }




   const newCategory =  await Category.create({
          title: catTitle,
          description: description,
          categoryImage:categoryImage,
          parentCategory: valideParent,
          level: calulateedLevel

    })
   
return newCategory


}

module.exports = createCatgoryService