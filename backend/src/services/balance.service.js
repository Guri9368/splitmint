exports.calculateBalances = (expenses) => {
  const balance = {};

  expenses.forEach(exp => {
    if (!balance[exp.payer]) balance[exp.payer] = 0;
    balance[exp.payer] += exp.amount;

    exp.splits.forEach(s => {
      if (!balance[s.participant]) balance[s.participant] = 0;
      balance[s.participant] -= s.amount;
    });
  });

  return balance;
};
