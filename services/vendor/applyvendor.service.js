const Vendor = require("../../models/vendor/vendor.model");
const User = require("../../models/users/users.model");
const { Conflict, NotFound } = require("../../utils/index");

const applyVendorService = async (vendorData) => {
  const userId = req.user.userID;
  const { businessEmail } = vendorData;

  //isVendorEmailTaken
  const isVendorEmailTaken = await Vendor.findOne({
    businessEmail: businessEmail,
  });

  if (isVendorEmailTaken) {
    throw new Conflict("email already taken");
  }

  //check user exist
  const user = await User.findOne({ _id: userId });

  if (!user) {
    throw new NotFound("customer does not exist");
  }
};

module.exports = applyVendorService;
