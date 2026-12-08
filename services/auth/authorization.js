
const {Unauthorized} = require("../../utils/index");
const JWT = require("jsonwebtoken");

const authorization = async(req, res, next)=>{
       const token = req.cookies?.accessToken || req.headers.authorization?.split(" ")[1]
       try {
           if(!token){
               return next(new Unauthorized("Access Token Missing"))
          }

          let decode;
          try {
             decode = JWT.verify(token, process.env.ACCESS_TOKEN_SECRET)
          } catch (error) {
                return next(new Unauthorized("token invalid"))
          }

         req.user = {
              userID:  decode.userID, 
              role: decode.role
         }

         return next()
       } catch (error) {
             return next(new Unauthorized("Invalid or expired token"))
       }
}


module.exports = authorization

