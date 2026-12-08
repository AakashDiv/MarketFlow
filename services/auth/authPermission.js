
const {Forbidden} = require("../../utils/index")

const authPermission = (...allowRole)=>{
       return (req, res, next)=>{
           if(!req.user || !allowRole.includes(req.user.role)){
                 return next(new Forbidden("you do not have permission to access this resource") )
           }

           return next()
       }
}

module.exports = authPermission