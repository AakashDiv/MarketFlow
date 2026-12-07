const Users = require("../../models/users/users.model");
const BadRequest = require("../../utils/BadRequest");

const registerService = async (userData) => {
  const { name, email, phone, password, role } = userData;

  //check user not exit
  const emailTaken = await Users.exists({ email: email });

  if (emailTaken) {
    return next(new BadRequest("User already register"));
  }

  //create user
  const user = await Users.create({
    name: {
      firstname: name.firstname,
      lastname: name.lastname,
    },
    email,
    phone,
    password,
    role,
  });

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
  };
};

module.exports = registerService;
