
const express = require("express");
const Router = express.Router();

const {
    createVendor,
      applyVendor,
      getAllVendor,
      getSingleVendor,
      updateVendor,
      deleteVendor,
      statusVendor,
} = require("../../controllers/vendor/vendor.controller");

const authorization = require("../../services/auth/authorization");
const authPermission = require("../../services/auth/authPermission");
const vendorValidation = require("../../validation/vendor/vendor.validation")


//
Router.post("/vendor/apply",authorization, vendorValidation, applyVendor)
Router.get("/vendor/all",authorization, authPermission("admin"), getAllVendor)
Router.get("/vendor/:id",authorization, authPermission("admin"), getSingleVendor)
Router.patch("/vendor/:id",authorization, updateVendor )
Router.patch("/vendor/:id/status",authorization, authPermission("admin") , statusVendor )
Router.delete("/vendor/:id",authorization, authPermission("admin") , deleteVendor)


module.exports = Router