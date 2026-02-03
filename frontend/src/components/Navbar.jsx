import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="bg-black text-white px-6 py-4 flex justify-between">
      <Link to="/" className="font-bold text-lg">
        SplitMint
      </Link>

      {localStorage.getItem("token") && (
        <button onClick={logout} className="hover:underline">
          Logout
        </button>
      )}
    </div>
  );
}
