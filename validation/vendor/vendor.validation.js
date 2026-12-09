const { BadRequest } = require("../../utils/index");

const vendorValidation = (req, res, next) => {
  const {
    storeName,
    description,
    slug,
    logo,
    businessName,
    businessEmail,
    businessPhone,
    businessAddress,
    gstNumber,
    documents,
    status = "pending",
  } = req.body;

  //check incoming requiest
  if (
    !storeName ||
    typeof storeName !== "string" ||
    !description ||
    typeof description !== "string" ||
    !slug ||
    typeof slug !== "string" ||
    !businessName ||
    typeof businessName !== "string" ||
    !businessEmail ||
    !businessPhone ||
    !businessAddress ||
    !gstNumber ||
    !documents ||
    typeof documents !== "object"
  ) {
    return next(new BadRequest("All fields are required"));
  }

  //check email validation
  const cleanEmail = businessEmail.trim().toLowerCase();
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(cleanEmail)) {
    return next(new BadRequest("Please provide a valid email address"));
  }

  //phone validation
  const phoneRegex = /^\d{10}$/;
  if (!phoneRegex.test(businessPhone)) {
    return next(
      new BadRequest(
        "Phone Number should be less 10 and not greater then 10 and its should be number",
      ),
    );
  }

  req.body.businessEmail = cleanEmail;
  req.body.businessPhone = businessPhone.trim();

  return next();
};

module.exports = vendorValidation;
