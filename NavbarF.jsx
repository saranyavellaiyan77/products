import React from "react";
import "./NavbarF.css";

const NavbarF = () => {
  return (
    <nav className="navbar">

      <div className="nav-left">
        <div className="logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">clever</span>
        </div>
      </div>

      <div className="nav-center">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search" />
        </div>
      </div>

      <div className="nav-right">
        <span className="icon">💬</span>

        <div className="notification">
          🔔
          <span className="dot"></span>
        </div>

        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="avatar"
        />
      </div>

    </nav>
  );
};

export default NavbarF;
