import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [groups, setGroups] = useState([]);
  const [name, setName] = useState("");

  const fetchGroups = async () => {
    const res = await api.get("/groups");
    setGroups(res.data);
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  const createGroup = async () => {
    if (!name.trim()) return;

    await api.post("/groups", {
      name,
      participants: []
    });

    setName("");
    fetchGroups();
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Your Groups</h2>

      {/* Create Group */}
      <div className="flex gap-2 mb-6">
        <input
          className="border px-3 py-2 flex-1 rounded"
          placeholder="New group name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          onClick={createGroup}
          className="bg-black text-white px-4 rounded"
        >
          Create
        </button>
      </div>

      {/* Groups List */}
      {groups.length === 0 && (
        <p className="text-gray-500">No groups yet. Create one 👆</p>
      )}

      {groups.map((g) => (
        <Link
          key={g._id}
          to={`/group/${g._id}`}
          className="block border p-4 rounded mb-3 hover:bg-gray-50"
        >
          {g.name}
        </Link>
      ))}
    </div>
  );
}
