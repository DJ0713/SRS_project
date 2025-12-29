import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { isLoggedIn, logout } = useContext(AuthContext);

  return (
    <div className="navbar">
      <h2>B2B OMS</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {isLoggedIn && <Link to="/orders">Manage Orders</Link>}

        {!isLoggedIn ? (
          <Link to="/login">Login</Link>
        ) : (
          <button
            onClick={logout}
            style={{
              background: "none",
              border: "none",
              color: "#cbd5f5",
              cursor: "pointer",
              marginLeft: "20px"
            }}
          >
            Logout
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
