const expenseService = require("../services/expense.service");

exports.add = async (req, res, next) => {
  try {
    res.json(await expenseService.addExpense(req.body));
  } catch (e) {
    next(e);
  }
};
