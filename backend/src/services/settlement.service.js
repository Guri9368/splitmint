exports.getSettlements = (balances) => {
  const debtors = [];
  const creditors = [];

  for (let person in balances) {
    if (balances[person] < 0)
      debtors.push({ person, amount: -balances[person] });
    else if (balances[person] > 0)
      creditors.push({ person, amount: balances[person] });
  }

  const settlements = [];
  let i = 0,
    j = 0;

  while (i < debtors.length && j < creditors.length) {
    const min = Math.min(debtors[i].amount, creditors[j].amount);

    settlements.push({
      from: debtors[i].person,
      to: creditors[j].person,
      amount: min,
    });

    debtors[i].amount -= min;
    creditors[j].amount -= min;

    if (debtors[i].amount === 0) i++;
    if (creditors[j].amount === 0) j++;
  }

  return settlements;
};
