
const {BadRequest} = require("../../utils/index")

const loginValidation = async(req, res, next)=>{
          const{name, email , password} = req.body;

          //check all fields
          if(!name || typeof name !== "object" || !name.firstname || !name.lastname || !email || !password ){
                return next(new BadRequest('All Fields are required'))
          }


        const cleanEmail = email.trim().lowerCase();
          const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
          if (!emailRegex.test(cleanEmail)) {
            return next(new BadRequest("Please provide a valid email address"));
          }

       


            req.body.name = {
                 firstname: name.firstname.trim(),
                 lastname: name.lastname.trim()
            }

            req.body.email = cleanEmail;
            

            return next()

}

module.exports = loginValidation