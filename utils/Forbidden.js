
const CustomApiError = require("../utils/CustomApiError");

class Forbidden extends CustomApiError{
      constructor(message){
           super(403, message)
      }
}

module.exports = Forbidden
