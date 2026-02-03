const mongoose = require("mongoose");

const splitSchema = new mongoose.Schema({
  participant: String,
  amount: Number,
});

const expenseSchema = new mongoose.Schema(
  {
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
      required: true,
    },
    amount: { type: Number, required: true },
    description: { type: String, required: true },
    date: { type: Date, default: Date.now },
    payer: { type: String, required: true },
    splits: [splitSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Expense", expenseSchema);
