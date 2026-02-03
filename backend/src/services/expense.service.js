const Expense = require("../models/Expense");

exports.addExpense = (data) => Expense.create(data);

exports.getGroupExpenses = (groupId) =>
  Expense.find({ groupId });

exports.deleteExpense = (id) =>
  Expense.findByIdAndDelete(id);
