import React from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/style.css";

const Navbar = ({ currentUser }) => {
  const navigate = useNavigate();

  const getInitial = (name) => {
    return name ? name.charAt(0).toUpperCase() : "";
  };

  return (
    <div className="top-navbar">
      {/* Logo */}
      <div className="logo" onClick={() => navigate("/")}>
        COD Intelligence
      </div>

      {/* Search */}
      <input
        className="search-input"
        placeholder="قلب بالنمرة أو بالمشكل..."
      />

      {/* Auth / Avatar */}
      {!currentUser ? (
        <div className="auth-buttons">
          <button className="btn-outline" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="btn-primary" onClick={() => navigate("/register")}>
            Register
          </button>
        </div>
      ) : (
        <div className="user-avatar" title={currentUser.name}>
          {getInitial(currentUser.name)}
        </div>
      )}
    </div>
  );
};

export default Navbar;
