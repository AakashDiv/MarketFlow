
const mongoose = require("mongoose");

const sessionSchema = mongoose.Schema({
       userId:{
           type:mongoose.Schema.Types.ObjectId,
           ref:"Users",
           required:true
       },
       refreshToken:{
           type:String,
           required:true
       },
       isRevoked:{
        type:Boolean,
        default: false
       },
       expiresAt:{
          type: Date,
       },
       userAgent:{
          type:String,
          default: "Unknown"
       },
       ipAddress:{
          type:String,
          default: "Unknown"
       }
}, {timestamps : true} );

