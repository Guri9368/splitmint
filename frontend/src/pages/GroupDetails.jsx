import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";
import BalanceTable from "../components/BalanceTable";

export default function GroupDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get(`/balance/${id}`).then((res) => setData(res.data));
  }, [id]);

  if (!data) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-bold">Group Details</h2>
        <Link
          to={`/group/${id}/add-expense`}
          className="bg-black text-white px-4 py-2 rounded"
        >
          + Add Expense
        </Link>
      </div>

      <BalanceTable balance={data.balances} />

      <h3 className="text-lg font-semibold mt-6 mb-2">
        Settlement Suggestions
      </h3>

      {data.settlements.map((s, i) => (
        <div key={i} className="border p-3 rounded mb-2">
          <strong>{s.from}</strong> pays <strong>{s.to}</strong> ₹{s.amount}
        </div>
      ))}
    </div>
  );
}
