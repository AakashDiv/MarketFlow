const {
  applyVendorService,
  getAllVendors,
  singleVendor,
  updateVendorService,
  deleteVendorService,
  statusVendorService
} = require("../../services/vendor/index");
const { ApiResponse } = require("../../utils/index");

const createVendor = async (req, res, vendor) => {};

//apply vendor
const applyVendor = async (req, res, next) => {
  try {
    const userId = req.user.userID;
    const newVendor = await applyVendorService(userId, req.body);

    const response = new ApiResponse(
      201,
      newVendor,
      "customer apply for vendor successfully",
    );

    return res.status(201).json(response);
  } catch (error) {
    console.log("failed to apply for vendors", error.message);
    return next(error);
  }
};

//get all vendor
const getAllVendor = async (req, res, next) => {
  try {
    const user = req.user;
    const AllVendors = await getAllVendors(user);
    const response = new ApiResponse(
      200,
      AllVendors,
      "get all vendors successfully",
    );

    return res.status(200).json(response);
  } catch (error) {
    console.log("failed to get all vendors", error.message);
    return next(error);
  }
};

//get single vendor
const getSingleVendor = async (req, res, next) => {
  try {
    const userId = req.user.userID;
    const { id: vendorID } = req.params;
    const vendorData = await singleVendor(userId, vendorID);

    const response = new ApiResponse(
      200,
      vendorData,
      "vendor get successfully",
    );

    return res.status(200).json(response);
  } catch (error) {
    console.log("failed to get single vendor", error.message);
    return next(error);
  }
};

//update vendor
const updateVendor = async (req, res, next) => {
  try {
    const userId = req.user.userID;
    const { id: vendorId } = req.params;
    const vendorUpdateData = await updateVendorService(
      userId,
      vendorId,
      req.body,
    );

    const response = new ApiResponse(
      200,
      vendorUpdateData,
      "vendor update successfully",
    );

    return res.status(200).json(response);
  } catch (error) {
    console.log("failed to update vendor", error.message);
    return next(error);
  }
};

//delete vendor
const deleteVendor = async (req, res, next) => {
  try {
    const userId = req.user.userID;
    const { id: vendorID } = req.params;
    const vendorData = await deleteVendorService(userId, vendorID);

    const response = new ApiResponse(
      200,
      vendorData,
      "vendor delete successfully",
    );

    return res.status(200).json(response);
  } catch (error) {
    console.log("failed to  delete vendor", error.message);
    return next(error);
  }
};

const statusVendor = async (req, res, next) => {
  try {
    const userId = req.user.userID;
    const vendorId = req.params.id
    const statusvendor = await statusVendorService(userId, vendorId, req.body);

    const response = new ApiResponse(200, statusvendor, "vendor status update succesfully");

    return res.status(200).json(response)

  } catch (error) {
    console.log("failed to update vendor status", error.message);
    return next(error);
  }
};

module.exports = {
  createVendor,
  applyVendor,
  getAllVendor,
  getSingleVendor,
  updateVendor,
  deleteVendor,
  statusVendor,
};
