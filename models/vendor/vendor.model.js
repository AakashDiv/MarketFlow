
const mongoose = require("mongoose")

const vendorSchema = mongoose.Schema({
        user:{
              type: mongoose.Schema.Types.ObjectId,
              ref:"Users",
              unique:true,
              required:true
        },
        storeName:{
            type:String,
            required:true,
             maxlength:[50, "Store Name can not be more then 50 character"],
              trim:true,
        },
        description: {
            type:String,
            required: true,
            trim: true   
        },
        slug:{
             type:String,
             required:true,
             unique:true,
             trim:true,
             lowercase:true
        },
        logo:{
            type:String,
            trim:true
        },
        businessName: {
              type:String,
              required:true,
              maxlength:[50, "Business can not be more then 50 character"],
        },
        businessEmail:{
              type:String,
              required:true,
              trim:true,
              unique:true,
              lowercase:true
        },
        businessPhone: {
            type:String,
            required:true
        },
        businessAddress: {
              type:String,
              required:true
        },
        gstNumber:{
            type:String,
            unique:true,
            uppercase:true,
            trim:true,
            sparse:true
        },
        documents: {
                panCard:{
                   type:String,
                   required: true    
                },
                 accountProof:{
                   type:String,
                   required: true    
                },
        },
        status: {
            type:String,
            enum: ["pending", "approved", "rejected"],
            default: "pending"
        },
        rejectionReason:{
             type:String,
             trim:true
        },

        approvedBy: {
              type: mongoose.Schema.Types.ObjectId,
              ref:"Users"
        },
         approvedAt:{
            type: Date
         }

},{timestamps : true} )


const Vendor = mongoose.model("Vendor", vendorSchema);
module.exports = Vendor