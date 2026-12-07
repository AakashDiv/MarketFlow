
const CustomApiError = require("./CustomApiError")

class BadRequest extends CustomApiError {
          constructor(message){
               super(400, message)
          }
}

module.exports = BadRequest