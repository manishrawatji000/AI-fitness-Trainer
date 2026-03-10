import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = ({ onLogout }) => {
  const linkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " nav-link-active" : "");

  return (
    <header className="navbar">
      <div className="nav-brand">
        <div className="nav-brand-icon">{"\u26A1"}</div>
        <div className="nav-brand-text">
          <span className="nav-brand-main">FitAI Trainer</span>
          <span className="nav-brand-sub">AI-Powered Coach</span>
        </div>
      </div>
      <nav className="nav-links">
        <NavLink to="/dashboard" className={linkClass}>
          {"\uD83E\uDD16"} Coach
        </NavLink>
        <NavLink to="/workout" className={linkClass}>
          {"\uD83C\uDFAE"} Workouts
        </NavLink>
        <NavLink to="/diet" className={linkClass}>
          {"\uD83C\uDF4E"} Diet
        </NavLink>
        <NavLink to="/progress" className={linkClass}>
          {"\uD83D\uDDFA\uFE0F"} Journey
        </NavLink>
      </nav>
      <div className="nav-spacer" />
      <button className="nav-logout" onClick={onLogout}>
        Logout
      </button>
    </header>
  );
};

export default Navbar;
