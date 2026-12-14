
const mongoose = require("mongoose")
const Users = require("../../models/users/users.model");
const Category = require("../../models/category/category.model");
const {NotFound, Forbidden} = require("../../utils/index")

const getAllCategories = async(userId)=>{

    const user = await Users.findById(userId).select("role").lean();

    if(!user){
          throw new NotFound("user does not exist")
    }

    if(user.role !== "admin"){
          throw new Forbidden("you do not have permission")
    }


    const allCaetgories = await Category.find({});

    return allCaetgories


}

module.exports = getAllCategories