
const mongoose = require("mongoose");

const sessionSchema = mongoose.Schema({
       userId:{
           type:mongoose.Schema.Types.ObjectId,
           ref:"Users",
           required:true,
           index:true
       },
       refreshToken:{
           type:String,
           required:true,
           unique:true
       },
       isRevoked:{
        type:Boolean,
        default: false
       },
       expiresAt:{
          type: Date,
          required:true,
          expires: 0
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

const Sessions = mongoose.model("Session", sessionSchema);
module.exports = Sessions

