const approverejectVendor = require("./applyvendor.service");
const applyVendorService = require("./applyvendor.service");
const getAllVendors = require("./getAll.vendor");
const singleVendor = require("./single.vendor");
const updateVendorService = require("./update.vendor");
const deleteVendorService = require("./delete.vendor");
const statusVendorService = require("./status.vendor");


module.exports = {
  approverejectVendor,
  applyVendorService,
  getAllVendors,
  singleVendor,
  updateVendorService,
  deleteVendorService,
  statusVendorService
};
