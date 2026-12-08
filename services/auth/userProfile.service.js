
const Users = require("../../models/users/users.model")
const {NotFound} = require("../../utils/index")

const userProfileService = async(userId)=>{
       const user = await Users.findById(userId);

       if(!user){
           throw new NotFound("user profile not found")
       }

       return user
}


module.exports = userProfileService