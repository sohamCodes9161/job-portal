import { Link } from "react-router-dom";
import { getUser } from "../utils/auth";

const Navbar = () => {
  const user = getUser();

  return (
    <nav className="navbar">
      {/* Left */}
      <div className="navbar-left">
        <Link to="/">JobPortal</Link>
      </div>

      {/* Right */}
      <div className="navbar-right">
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {user && user.role === "user" && (
          <>
            <Link to="/profile">Profile</Link>
            <button>Logout</button>
          </>
        )}

        {user && user.role === "admin" && (
          <>
            <Link to="/admin">Dashboard</Link>
            <button>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;