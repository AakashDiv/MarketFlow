
const {BadRequest} = require("../../utils/index")

const loginValidation = async(req, res, next)=>{
          const{ email , password} = req.body;

          //check all fields
          if(!email || typeof email !== "string"    || !password || typeof password !== "string" ){
                throw new BadRequest('Invaild email or password')
          }


        const cleanEmail = email.trim().toLowerCase();
          const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
          if (!emailRegex.test(cleanEmail)) {
            throw new BadRequest("Please provide a valid email address");
          }

       

            req.body.email = cleanEmail;
            

            return next()

}

module.exports = loginValidation