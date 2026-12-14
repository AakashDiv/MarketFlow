const Vendor = require("../../models/vendor/vendor.model");
const User = require("../../models/users/users.model");
const { Conflict, NotFound, BadRequest } = require("../../utils/index");

const applyVendorService = async (userId, vendorData) => {
 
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
   } = vendorData;

  //check user exist
  const user = await User.findOne({ _id: userId });

  if (!user) {
    throw new NotFound("customer does not exist");
  }

  //check already apply
  if(user.role == "vendor"){
      throw new BadRequest("you have already apply for vendor")
  }

  const duplicationFileds = [{user: userId}, {businessEmail}, {slug}];

  if(gstNumber){
     duplicationFileds.push({gstNumber})
  }

  const existingVendor = await Vendor.findOne({$or: duplicationFileds})

 
  if(existingVendor){
 
    if(existingVendor.user == userId){
       throw new Conflict("user is already submitted a vendor application")
    }
       if(existingVendor.businessEmail == businessEmail){
         throw new Conflict("email is already taken")
       }

       if(existingVendor.slug == slug){
           throw new Conflict("store slug is already taken")
       }

       if(gstNumber && existingVendor.gstNumber == gstNumber){
         throw new Conflict("gst number is already taken")
       }
       
  }




 const newVendor = await Vendor.create({
  user: userId , 
  storeName,
    description,
    slug,
    logo,
    businessName,
    businessEmail,
    businessPhone,
    businessAddress,
    ...(gstNumber && {gstNumber}) ,
    documents: {
      panCard: documents.panCard,
      accountProof: documents.accountProof
    } ,
  })


return newVendor

};

module.exports = applyVendorService;
