const Claim = require("../models/Claim");

exports.addClaim = async (req, res) => {
  try {
    const claim = await Claim.create(req.body);

    res.json(claim);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getClaims = async (req, res) => {
  try {
    const claims = await Claim.find()
      .populate("item")
      .populate("user");

    res.json(claims);
  } catch (error) {
    res.status(500).json(error);
  }
};