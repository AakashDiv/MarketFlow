const Users = require("../../models/users/users.model");
const Sessions = require("../../models/sessions/sessions.model")
const BadRequest = require("../../utils/BadRequest");
const {createAccessToken, createRefreshToken, hashToken} = require("../../services/auth/auth.service")

const registerService = async (userData) => {
  const { name, email, phone, password, role } = userData;

  //check user not exit
  const emailTaken = await Users.exists({ email: email });

  if (emailTaken) {
     throw new Error (new BadRequest("User already register"));
  }

  //create user
  const user = await Users.create({
    name: {
      firstname: name.firstname,
      lastname: name.lastname,
    },
    email,
    phone,
    password,
    role,
  });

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

module.exports = registerService;
