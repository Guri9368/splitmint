export default function BalanceTable({ balance }) {
  if (!balance || Object.keys(balance).length === 0) {
    return (
      <p className="text-gray-500 mt-4">
        No expenses yet. Add one to see balances.
      </p>
    );
  }

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-3">Balances</h3>

      <div className="border rounded">
        {Object.entries(balance).map(([name, amount]) => (
          <div
            key={name}
            className="flex justify-between px-4 py-3 border-b last:border-b-0"
          >
            <span className="font-medium">{name}</span>

            <span
              className={
                amount >= 0
                  ? "text-green-600 font-semibold"
                  : "text-red-600 font-semibold"
              }
            >
              ₹{Math.abs(amount)}
              {amount >= 0 ? " gets" : " owes"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
