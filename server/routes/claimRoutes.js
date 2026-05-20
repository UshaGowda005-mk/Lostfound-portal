const router = require("express").Router();

const {
  addClaim,
  getClaims,
} = require("../controllers/claimController");

router.post("/", addClaim);

router.get("/", getClaims);

module.exports = router;