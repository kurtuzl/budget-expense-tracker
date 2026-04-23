const Expense = require("../models/Expense");
const mongoose = require("mongoose");
const { validateExpense } = require("../utils/ai");

// CREATE
exports.createExpense = async (req, res, next) => {
  try {
    const { title, amount, category } = req.body;

    if (!title || !amount || !category) {
      return res.status(400).json({ msg: "Missing fields" });
    }

    const aiFeedback = await validateExpense(req.body);

    const expense = await Expense.create({
      ...req.body,
      user: req.user.id,
    });

    res.json({ expense, aiFeedback });
  } catch (err) {
    next(err);
  }
};

// READ
exports.getExpenses = async (req, res, next) => {
  try {
    const expenses = await Expense.find({ user: req.user.id })
      .select("title amount category date")
      .sort({ date: -1 })
      .limit(50);

    res.json(expenses);
  } catch (err) {
    next(err);
  }
};

// UPDATE
exports.updateExpense = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ msg: "Invalid ID" });
    }

    const expense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(expense);
  } catch (err) {
    next(err);
  }
};

// DELETE
exports.deleteExpense = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ msg: "Invalid ID" });
    }

    await Expense.findByIdAndDelete(req.params.id);

    res.json({ msg: "Deleted successfully" });
  } catch (err) {
    next(err);
  }
};