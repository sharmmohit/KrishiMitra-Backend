const mongoose = require("mongoose");

const buyerSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    address: { type: String, required: true },
    contactNumber: { type: String, required: true },
    role: { type: String, default: "buyer" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Buyer", buyerSchema);
