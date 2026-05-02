const mongoose = require("mongoose");

const BudgetSchema = new mongoose.Schema({

  userId: {
    type: String,
    required: true
  },

  month: {
    type: String,
    required: true
  },

  totalBudget: {
    type: Number,
    default: 0
  },

  totalExpenses: {
    type: Number,
    default: 0
  },

  // EXPENSES
  expenses: [
    {
      title: String,
      amount: Number,
      category: String
    }
  ],

  // ✅ ALLOWANCE ENTRIES (EDITABLE)
  allowances: [
    {
      amount: Number,
      date: {
        type: Date,
        default: Date.now
      }
    }
  ]

});

module.exports = mongoose.model("Budget", BudgetSchema);