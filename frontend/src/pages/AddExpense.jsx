import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AddExpense() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [participants, setParticipants] = useState([]);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [payer, setPayer] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ ALWAYS fetch group from backend
  useEffect(() => {
    const fetchGroup = async () => {
      try {
        const res = await api.get("/groups");
        const group = res.data.find((g) => g._id === id);
        setParticipants(group?.participants || []);
      } catch (err) {
        console.error("Failed to load group", err);
      } finally {
        setLoading(false);
      }
    };

    fetchGroup();
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();

    if (!participants.length) return;

    const perHead = Number(amount) / participants.length;

    const splits = participants.map((p) => ({
      participant: p.name,
      amount: perHead,
    }));

    await api.post("/expenses", {
      groupId: id,
      amount: Number(amount),
      description,
      payer,
      date: new Date(),
      splits,
    });

    navigate(`/group/${id}`);
  };

  if (loading) {
    return <p className="p-6">Loading participants...</p>;
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={submit}
        className="bg-white p-8 rounded shadow w-full max-w-md"
      >
        <h2 className="text-xl font-bold mb-6">Add Expense</h2>

        <input
          className="w-full border p-2 mb-4 rounded"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <input
          className="w-full border p-2 mb-4 rounded"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <select
          className="w-full border p-2 mb-6 rounded"
          value={payer}
          onChange={(e) => setPayer(e.target.value)}
          required
        >
          <option value="">Paid by</option>
          {participants.map((p) => (
            <option key={p.name} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>

        <button className="w-full bg-black text-white py-2 rounded">
          Save Expense
        </button>
      </form>
    </div>
  );
}
