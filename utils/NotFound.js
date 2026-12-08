
const CustomApiError = require("../utils/CustomApiError");

class NotFound extends CustomApiError{
      constructor(message){
        super(404, message)
      }
}

module.exports = NotFound