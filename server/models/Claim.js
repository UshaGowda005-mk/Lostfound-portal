const mongoose = require("mongoose");

const claimSchema = new mongoose.Schema(
  {
    item: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    message: String,

    status: {
      type: String,
      default: "Pending",
    },
  },

  { timestamps: true }
);

module.exports = mongoose.model("Claim", claimSchema);