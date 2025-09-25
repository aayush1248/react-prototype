import React from "react";
import { NavLink } from "react-router-dom";

export default function Nav() {
  const linkClass = ({ isActive }) => (isActive ? "link active" : "link");
  return (
    <nav className="nav">
      <h1>Framework Benchmark — React</h1>
      <div className="links">
        <NavLink to="/" className={linkClass}>Static</NavLink>
        <NavLink to="/list" className={linkClass}>Dynamic List</NavLink>
        <NavLink to="/login" className={linkClass}>Login (Validated)</NavLink>
      </div>
    </nav>
  );
}
