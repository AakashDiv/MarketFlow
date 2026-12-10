const approverejectVendor = require("./applyvendor.service");
const applyVendorService = require("./applyvendor.service");
const getAllVendors = require("./getAll.vendor");
const singleVendor = require("./single.vendor");
const updateVendorService = require("./update.vendor");
const deleteVendor = require("./delete.vendor");


module.exports = {
  approverejectVendor,
  applyVendorService,
  getAllVendors,
  singleVendor,
  updateVendorService,
  deleteVendor
};
