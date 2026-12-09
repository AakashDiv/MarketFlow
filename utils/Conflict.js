const CustomApiError = require("./CustomApiError");

class Conflict extends CustomApiError {
  constructor(message) {
    super(409, message);
  }
}

module.exports = Conflict;
