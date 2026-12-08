
const Sessions = require("../../models/sessions/sessions.model")
const Users = require("../../models/users/users.model")
const {Unauthorized} = require("../../utils/index");
const JWT = require("jsonwebtoken");
const {createAccessToken, createRefreshToken, hashToken} = require("../../services/auth/auth.service")

const refreshTokenService = async(req)=>{
           const incomingToken = req.cookies.refreshToken
           if(!incomingToken){
                return next(new Unauthorized("refresh token missing") ) 
           } 
        let decode
        try {
           decode =  JWT.verify(incomingToken, process.env.REFRESH_TOKEN_SECRET);
        } catch (error) {
            return next(new Unauthorized("Invalid or expired refresh token"))
        }
        let tokenHash = hashToken(incomingToken)

        //check session
        const session = await Sessions.findOne({refreshToken :tokenHash})
        

     if(!session || session.isRevoked){
        await Sessions.updateMany(
            {userId: decode.userID},
            {$set : {isRevoked: true}}
        )
          throw new Error (new Unauthorized("session reuse detect. please login again"))
     }


     if(session.expireAt <= new Date()){
           throw new Error(new Unauthorized("Session expired"))
     }


     const user = await Users.findById(decode.userID);

     if(!user){
            await Sessions.deleteOne({_id: session._id})
            throw new Error(new Unauthorized("user no longer exist"))
     }

const payload = {
     userID: user._id,
     role: user.role
}
       //Create Access token
  const accessToken = await createAccessToken(payload);
  const refereshToken = await createRefreshToken(payload);
  const hashedRefreshToken = hashToken(refereshToken)

  res.cookie("accessToken",accessToken, {
       httpOnly:true,
       secure: process.env.NODE_ENV === "production",
       sameSite:"strict",
       maxAge: 15 * 60 * 1000
  } );

  //Create Refreshtoken token
   res.cookie("refereshToken",refereshToken, {
       httpOnly:true,
       secure: process.env.NODE_ENV === "production",
       sameSite:"strict",
       maxAge: 7 * 24 * 60 * 60 * 1000
  });

     await Sessions.create({
       userId: user._id,
       refreshToken: hashedRefreshToken,
       isRevoked: false,
       userAgent: meta.userAgent,
       ipAddress: meta.ipAddress,
       expireAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 )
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
  refereshToken,
 }


}

module.exports = refreshTokenService