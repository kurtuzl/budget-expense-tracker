const Expense = require("../models/Expense");

// CREATE
exports.create = async (req, res) => {
  const expense = await Expense.create({
    ...req.body,
    user: req.user.id,
  });
  res.json(expense);
};

// READ
exports.getAll = async (req, res) => {
  const data = await Expense.find({ user: req.user.id });
  res.json(data);
};

// DELETE
exports.remove = async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};