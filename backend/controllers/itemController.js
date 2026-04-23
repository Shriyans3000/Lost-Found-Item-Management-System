const Item = require("../models/Item");

exports.addItem = async (req, res) => {
  try {
    const item = new Item({
      ...req.body,
      user: req.user.id
    });
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).send("Error adding item");
  }
};

exports.getItems = async (req, res) => {
  const items = await Item.find().populate("user", "name email");
  res.json(items);
};

exports.getItemById = async (req, res) => {
  const item = await Item.findById(req.params.id);
  res.json(item);
};

exports.updateItem = async (req, res) => {
  let item = await Item.findById(req.params.id);

  if (!item) return res.status(404).json({ msg: "Not found" });

  if (item.user.toString() !== req.user.id)
    return res.status(401).json({ msg: "Unauthorized" });

  item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
};

exports.deleteItem = async (req, res) => {
  let item = await Item.findById(req.params.id);

  if (!item) return res.status(404).json({ msg: "Not found" });

  if (item.user.toString() !== req.user.id)
    return res.status(401).json({ msg: "Unauthorized" });

  await item.deleteOne();
  res.json({ msg: "Deleted" });
};

exports.searchItems = async (req, res) => {
  const { name } = req.query;

  const items = await Item.find({
    itemName: { $regex: name, $options: "i" }
  });

  res.json(items);
};