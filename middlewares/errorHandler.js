
const CustomApiError = require("../utils/CustomApiError")

const errorHandler = async(error, req, res , next)=>{
        console.log("error message ==", error.message, "error", error)
     if(error instanceof CustomApiError){
           return res.status(error.statusCode).json({
               message: error.message,
               status: error.statusCode,
               success: false
           })
     }  



     //common
     return res.status(500).json({
              message: "something went wrong",
               status: 500,
               success: false
     })

}

module.exports = errorHandler