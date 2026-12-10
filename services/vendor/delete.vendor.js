
const mongoose = require("mongoose")
const Users = require("../../models/users/users.model");
const Vendor = require("../../models/vendor/vendor.model");


const deleteVendor = async(userId, vendorId)=>{

          const user = await Users.findById(userId).select("role").lean();

      if(!user){
           throw new NotFound("vendor not found")
      }

      if(user.role !== "admin"){
           throw new Forbidden("you do not have permission to access this resouce")
      }

      //check req params user id  in vendor
        
      if(!vendorId || !mongoose.Type.ObjectId.isValid(vendorId) ){
           throw new BadRequest("please provide vendor id")
      }

      const vendor = await Vendor.findById(vendorId);

      if(!vendor){
           throw new NotFound("vendor doest not exist")
      }

      const vendorDelete = await Vendor.findByIdAndDelete(
            vendorId
      )

      return vendorDelete
        
}

module.exports = deleteVendor