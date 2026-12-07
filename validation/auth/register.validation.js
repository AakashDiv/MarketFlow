const Users = require("../../models/users/users.model");
const { BadRequest } = require("../../utils/BadRequest");

const registerValidation = async (req, res, next) => {
  const { name, email, phone, password, role } = req.body;

  //check all fields are required
  if (
    !name ||
    typeof name !== "object" ||
    !name.firstname ||
    !name.lastname ||
    !email ||
    !phone ||
    !password ||
    !role
  ) {
    return next(new BadRequest("All Fields are required"));
  }

  //validate email
  const cleanEmail = email.trim().toLowerCase();
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(cleanEmail)) {
    return next(new BadRequest("Please provide a valid email address"));
  }

  const phoneRegex = /^\d{10}$/;
  if (typeof phone !== "string" || !phoneRegex.test(phone.trim())) {
    return next(
      BadRequest(
        "Phone Number should be less 10 and not greater then 10 and its should be number",
      ),
    );
  }

  const passRegex = /^[A-Za-z]\w{7,14}$/;
  if (!passRegex.test(password)) {
    return next(
      new BadRequest(
        "Password must be 8–15 characters, start with a letter, and contain only letters, numbers, or underscores",
      ),
    );
  }

  const allowRole = ["customer", "vendor"];
  if (!allowRole.includes(role)) {
    return next(new BadRequest("Invalid role provided"));
  }

  req.body.name = {
    firstname: name.firstname.trim(),
    lastname: name.lastname.trim(),
  };
  req.body.email = cleanEmail;
  req.body.phone = phone.trim();

  return next();
};

module.exports = registerValidation;
