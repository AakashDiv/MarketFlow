
const CustomApiError = require("./CustomApiError");

class Unauthorized extends CustomApiError{
           constructor(message){
               super(401, message)
           }
}

module.exports = Unauthorized