import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <NavLink to="/">Dashboard</NavLink>
      <NavLink to="/transactions">Transactions</NavLink>
      <NavLink to="/analytics">Analytics</NavLink>
      <NavLink to="/settings">Settings</NavLink>
    </div>
  );
}

export default Sidebar;