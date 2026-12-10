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
    !documents ||
    typeof documents !== "object" || 
    !documents?.panCard || typeof documents?.panCard != "string" || 
    !documents?.accountProof || typeof documents?.accountProof != "string" 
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
  const cleanPhone = businessName.trim()
  if (!phoneRegex.test(cleanPhone)) {
    return next(
      new BadRequest(
        "Phone Number should be less 10 and not greater then 10 and its should be number",
      ),
    );
  }


  if(gstNumber !== undefined && gstNumber !== ""){
    const cleanGst = String(gstNumber).trim().toUpperCase();
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    if (!gstRegex.test(cleanGst)) {
      return next(new BadRequest("Please provide a valid 15-character GSTIN"));
    }
    req.body.gstNumber = cleanGst
  }else{
     delete req.body.gstNumber;
  }


  req.body.businessEmail = cleanEmail;
  req.body.businessPhone = cleanPhone;
  req.body.slug = slug.trim().toLowerCase()

  return next();
};

module.exports = vendorValidation;
