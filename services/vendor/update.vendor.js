
const mongoose = require("mongoose")
const Users = require("../../models/users/users.model");
const Vendor = require("../../models/vendor/vendor.model")
const {NotFound, Forbidden, BadRequest} = require("../../utils/index")


const updateVendorService = async(userId, vendorId, updateData)=>{
      const user = await Users.findById(userId).select("role");

      if(!user){
          throw new NotFound("user does not exist")
      }

      if(user.role !== "admin"){
           throw new Forbidden("you do not have permission to access this resource")
      }

      if(!vendorId || !mongoose.Types.ObjectId.isValid(vendorId)){
             throw new BadRequest("please provide vendor id")
      }

      const vendor = await Vendor.findById(vendorId)

 
       if(!vendor){
          throw new NotFound("vendor does not exist")
       }


       //allowfileds
       const allowedFields = [
    "storeName",
    "description",
    "slug",
    "logo",
    "businessName",
    "businessEmail",
    "businessPhone",
    "businessAddress",
    "gstNumber",
    "status",
    "rejectionReason",
       ]


       //filter fileds
        const filteredUpdates = {}

        for(const field of allowedFields){
              if(updateData[field] !== undefined){
                   filteredUpdates[field] = updateData[field]
              }    
        }


         if(filteredUpdates.length < 0){
             throw new BadRequest("no valid fields provide for updates")
         }


       //unique check if data update email , slug, gst number
       const uniqueChecks = []
       if(filteredUpdates.businessEmail){
         filteredUpdates.businessEmail = filteredUpdates.businessEmail.trim().toLowerCase();
         uniqueChecks.push({businessEmail: filteredUpdates.businessEmail})
       }

       
       if(filteredUpdates.slug){
         filteredUpdates.slug = filteredUpdates.slug.trim().toLowerCase();
         uniqueChecks.push({slug: filteredUpdates.slug})
       }


         if(filteredUpdates.gstNumber){
         filteredUpdates.gstNumber = filteredUpdates.gstNumber.trim().toLowerCase();
         uniqueChecks.push({gstNumber: filteredUpdates.gstNumber})
       }



        const duplicate = await Vendor.findOne(
              {
                _id: {$ne: vendorId},
                $or: uniqueChecks
            
            },

        ).lean()





     if(duplicate){
           throw new BadRequest("email, slug, gst number already in use")
     }



       //check status

       if(filteredUpdates.status == "approved"){
   
         filteredUpdates.user = userId;
         filteredUpdates.approvedBy = userId
         filteredUpdates.approvedAt = new Date();
         filteredUpdates.rejectionReason = undefined
           
       }else if(filteredUpdates.status == "rejected"){
             if(!filteredUpdates.rejectionReason){
                 throw new BadRequest("please provide reason for reject vendor")
             }

             filteredUpdates.approvedBy = undefined
         filteredUpdates.approvedAt = undefined;
       }
 


 
       const updateVendor = await Vendor.findByIdAndUpdate(
    
            vendorId, 
            {$set : filteredUpdates},
            {new: true, runValidator: true}

       )


       return updateVendor


}

module.exports = updateVendorService