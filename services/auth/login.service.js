
const Users = require("../../models/users/users.model");
const Sessions = require("../../models/sessions/sessions.model");
const {BadRequest} = require("../../utils/index");
const {createAccessToken, createRefreshToken, hashToken} = require("../../services/auth/auth.service")


const loginService = async(userData)=>{
       const {name, email, phone, password, role} = userData;

       //check user exist
       const user = await Users.exists({email: email});

       if(!user){
            return next(new BadRequest("User does not exist"))
       }

      //check password compare
      const isPasswordValid = await Users.comparePassword(password);
      if(!isPasswordValid){
        return next(new BadRequest("Password incorrect"))
      }

   
      const payload = {
             userID: user._id,
             role: user.role
      }

    //create tokens
    const accessToken =  await createAccessToken(payload)
    const refereshToken = await createRefreshToken(payload);
    const hashedRefreshToken = hashToken(refereshToken);

    res.cookie("accessToken", accessToken, {
        httpOnly:true,
        secure: process.env.NODE_ENV == "production",
        sameSite:true,
        maxAge: 15 * 60 * 1000
    });


    res.cookie("refreshToken", refereshToken, {
        httpOnly:true,
        secure: process.env.NODE_ENV == "production",
        sameSite:true,
        maxAge: 7 * 24  * 60 * 60  * 1000
    })



   await Sessions.create({
         userId: user._id,
        refreshToken: hashedRefreshToken,
       isRevoked: false,
       userAgent: meta.userAgent,
       userIpAddress: meta.ipAddress,
       expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 )
   })


   return {
    user: {
    id: user._id,
    name: {
         firstname: user.name.firstname,
         lastname: user.name.lastname,
    },
    email: user.email,
    phone: user.phone,
    role: user.role,
  }, 
  accessToken,
  refreshToken,
   }


}

module.exports = loginService