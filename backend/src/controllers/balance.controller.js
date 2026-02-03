const Expense = require("../models/Expense");
const balanceService = require("../services/balance.service");
const settlementService = require("../services/settlement.service");

exports.getBalance = async (req, res) => {
  const expenses = await Expense.find({ groupId: req.params.groupId });
  const balances = balanceService.calculateBalances(expenses);
  const settlements = settlementService.getSettlements(balances);

  res.json({ balances, settlements });
};
