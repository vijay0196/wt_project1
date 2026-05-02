import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{ background: "#1976d2", padding: "10px" }}>
      <Link to="/" style={{ color: "white", marginRight: "20px" }}>Home</Link>
      <Link to="/jobs" style={{ color: "white", marginRight: "20px" }}>Jobs</Link>
      <Link to="/applications" style={{ color: "white" }}>Applications</Link>
    </div>
  );
}

export default Navbar;