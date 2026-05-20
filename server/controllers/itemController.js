const Item = require("../models/Item");

exports.addItem = async (req, res) => {
  try {
    const item = await Item.create({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      location: req.body.location,
      status: req.body.status,
      image: req.file.filename,
      user: req.body.user,
    });

    res.json(item);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getItems = async (req, res) => {
  try {
    const items = await Item.find()
      .populate("user")
      .sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    res.status(500).json(error);
  }
};