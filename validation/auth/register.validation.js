
const Users = require("../../models/users/users.model")
const {BadRequest} = require("../../utils/BadRequest")

const registerValidation = async(req, res, next)=>{
         const {name, email, phone, password, role} = req.body;

             try {
                  
                 //check all fields are required
                 if(!name || !email  || !phone || !password || !role){
                         return next(new BadRequest("All Fields are required"))
                 }     
                
                //validate email
                const cleanEmail = email.trim().toLowerCase();
                const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                if (!emailRegex.test(cleanEmail)) {
                return next(new BadRequest("Please provide a valid email address"));
                } 

                 //check user not exit
                 const emailTaken  = await Users.exists({email: email});
         
                 if(emailTaken ){
                       return next (new BadRequest("User already register"))
                 }

                 req.body.email = cleanEmail

                 return next()
         
             } catch (error) {
                 console.log("Failed register validation:", error.message)
                 return next(error)
             }
}

module.exports = registerValidation