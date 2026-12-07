
const mongoose = require("mongoose");
const bcrypt = require("bcrypt")

const userSchema = mongoose.Schema({
     name:{
         firstname:{
            type:String,
            required:true,
            trim:true,
            maxlength: [20, "name can not be exceed 20 character"]
         },
         lastname:{
            type:String,
            required:true,
            trim:true,
            maxlength: [20, "lastname can not be exceed 20 character"]
         },
     },
     email:{
          type:String,
          required:true,
          unique:true,
          trim:true,
          lowercase:true
     },
     password:{
          type:String,
          required:true,
          select:false,
          maxlength: [6, "password can not be exceed 6 character"]
     },
     phone:{
          type:String,
          required:true,
          maxlength: [10, "phone number can not be exceed 20 character"]
     },
     isEmailVerified:{
         type:Boolean,
         default:false
     },
     roles:{
          type:String,
          enum:["customer", "vendor", "admin"],
          default: "customer"
     },
     accountStatus:{
             type:String,
             enum:["active", "blocked", "deactive"],
             default: "pending"
     }
}
,
 {timestamps: true}
)


userSchema.pre("save", async function(){
      if(!this.isModified("password")) return
      return this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.comparePassword = async function(userPassword){
      this.password = await bcrypt.compare(userPassword, this.password)
}

const Users = mongoose.model("Users", userSchema)
module.exports = Users