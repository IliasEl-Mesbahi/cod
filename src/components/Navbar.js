import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/style.css";

const Navbar = ({ currentUser, setCurrentUser, showSearch = true, search, setSearch }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const getInitial = (name) => (name ? name.charAt(0).toUpperCase() : "");

  const handleLogout = () => {
    if (setCurrentUser) setCurrentUser(null); // خروج
    setOpen(false);
    navigate("/"); // رجوع للـ Home
  };

  return (
    <div className="top-navbar">
      {/* Logo */}
      <div className="logo" onClick={() => navigate("/")}>
        COD Intelligence
      </div>

      {/* Search */}
      {showSearch && setSearch && (
        <input
          className="search-input"
          placeholder="قلب بالنمرة أو بالمشكل..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}

      {/* Avatar */}
      {currentUser && (
        <div className="avatar-wrapper">
          <div
            className="user-avatar"
            title={currentUser.name}
            onClick={() => setOpen(!open)}
          >
            {getInitial(currentUser.name)}
          </div>

          {/* Dropdown */}
          {open && (
            <div className="avatar-dropdown">
              <div className="dropdown-name">{currentUser.name}</div>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Navbar;
