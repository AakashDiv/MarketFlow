const mongoose = require("mongoose");
const Users = require("../../models/users/users.model");
const Vendor = require("../../models/vendor/vendor.model");
const { NotFound, Forbidden, BadRequest } = require("../../utils/index");

const statusVendorService = async (userId, vendorId, updateStatus) => {
  const user = await Users.findById(userId).select("role");

  if (!user) {
    throw new NotFound("user doest not exist");
  }

  if (user.role !== "admin") {
    throw new Forbidden("you do not have permission to access this route");
  }

  if (!vendorId || !mongoose.Types.ObjectId.isValid(vendorId)) {
    throw new BadRequest("vendor is invalid");
  }

  const status = updateStatus?.status?.trim()?.toLowerCase();
  const rejectionReason = updateStatus?.rejectionReason?.trim();

  if (!status || !["approved", "rejected"].includes(status)) {
    throw new BadRequest("status must be approved or reject");
  }

  const vendor = await Vendor.findById(vendorId);

  if (!vendor) {
    throw new NotFound("vendor doest not exist");
  }

  if (vendor.status == status) {
    throw new BadRequest(`vendor status already ${status}`);
  }

  if (status == "approved") {
    ((vendor.status = status),
      (vendor.approvedBy = userId),
      (vendor.approvedAt = new Date()));
    vendor.rejectionReason = undefined;

    await Users.updateOne({_id: vendor.user}, { $set: { role: "vendor" } });
  } else if (status == "rejected") {
    if (!rejectionReason) {
      throw new BadRequest("rejection reason is required");
    }
    ((vendor.status = "rejected"),
      (vendor.approvedBy = userId),
      (vendor.approvedAt = new Date()));
    vendor.rejectionReason = rejectionReason;

    await Users.updateOne(
      { _id: vendor.user, role: "vendor" },
      { $set: { role: "customer" } },
    );
  }

  await vendor.save();

  return vendor;
};


module.exports = statusVendorService