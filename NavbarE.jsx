import React from "react";
import "./NavbarE.css";

const NavbarE = () => {
  return (
    <nav className="navbar">

      <div className="nav-left">
        <div className="logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">clever</span>
        </div>

        <ul className="menu">
          <li>Home</li>
          <li>Product</li>
          <li>Features</li>
          <li>Pricing</li>
        </ul>
      </div>

      <div className="nav-right">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search" />
        </div>

        <div className="profile">
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="avatar"
          />
          <span className="username">Magda</span>
          <span className="arrow">▾</span>
        </div>
      </div>

    </nav>
  );
};

export default NavbarE;
