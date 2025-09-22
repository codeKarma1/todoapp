// src/components/Navbar.tsx
import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user } = useAuth();

  return (
    <nav className="flex justify-between p-4 bg-gray-100">
      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/chat">Chat</Link>
      </div>
      <div>
        {user ? (
          <button
            onClick={() => signOut(auth)}
            className="px-3 py-1 bg-red-500 text-white rounded"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
