const router = require("express").Router();

const multer = require("multer");

const {
  addItem,
  getItems,
} = require("../controllers/itemController");

const storage = multer.diskStorage({
  destination: "uploads/",

  filename: (req, file, cb) => {
    cb(null, Date.now() + file.originalname);
  },
});

const upload = multer({ storage });

router.post(
  "/",
  upload.single("image"),
  addItem
);

router.get("/", getItems);

module.exports = router;