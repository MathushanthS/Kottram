import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/kottram.jpeg"; // Import your logo

function Header() {
  const navStyle = {
    padding: "0.5em 2em",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#a92926",
    color: "white",
  };

  const leftStyle = {
    display: "flex",
    alignItems: "center",
  };

  const logoStyle = {
    height: "50px", // adjust size as needed
    marginRight: "10px",
  };

  const linkStyle = {
    margin: "0 1em",
    textDecoration: "none",
    color: "white",
    fontWeight: "bold",
  };

  const activeStyle = {
    textDecoration: "underline",
  };

  return (
    <header style={navStyle}>
      <div style={leftStyle}>
        <img src={logo} alt="Logo" style={logoStyle} />
        <h1 style={{ margin: 0 }}>Kottram Property Management</h1>
      </div>
      <nav>
        <NavLink to="/" style={linkStyle} activeStyle={activeStyle} end>
          Home
        </NavLink>
        <NavLink to="/services" style={linkStyle} activeStyle={activeStyle}>
          Services
        </NavLink>
        <NavLink to="/contact" style={linkStyle} activeStyle={activeStyle}>
          Enquiry
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
