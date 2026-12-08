
const JWT = require("jsonwebtoken");
const crypto = require("crypto");


const hashToken = (token)=>{
         return crypto.createHash("sha256").update(token).digest("hex")
}

const createJWTToken = (payload, secret, expiresIn)=>{
        const createToken =  JWT.sign(payload, secret, {expiresIn});
        return createToken
}

const createAccessToken = async(user)=>{
        return createJWTToken(user, process.env.ACCESS_TOKEN_SECRET, process.env.ACCESS_TOKEN_EXPIRY)
}

const createRefreshToken = async(user)=>{
       return createJWTToken(user, process.env.REFRESH_TOKEN_SECRET, process.env.REFRESH_TOKEN_EXPIRY)
}

module.exports = {
       createAccessToken,
       createRefreshToken,
       hashToken
}