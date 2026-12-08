
const {hashToken} = require("../../services/auth/auth.service");
const Sessions = require("../../models/sessions/sessions.model")




const logoutService = async(incomingToken)=>{

    if(!incomingToken) return

    const tokenHash = hashToken(incomingToken)
      
      await Sessions.updateOne(
        {refreshToken: tokenHash, isRevoked:false },
        {$set: {isRevoked: true}}
    );

}

module.exports = logoutService