
const Vendor = require("../../models/vendor/vendor.model");
const Users = require("../../models/users/users.model");
const {Forbidden} = require("../../utils/index")

const getAllVendors = async(user)=>{

    if(!user || !user.userID){
          throw new Forbidden("you can not access this resource") 
    }
         
    const adminUser = await Users.findById(user.userID).select("role").lean();

    if(!adminUser){
          throw new Forbidden("you can not access this resource") 
    }

    if(adminUser.role !== "admin"){
           throw new Forbidden("you have not permission  access this resource")
    }
         

         const getAllVendors = await Vendor.find({});

         return getAllVendors
}

module.exports = getAllVendors