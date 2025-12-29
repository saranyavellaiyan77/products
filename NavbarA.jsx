import Reat from "react";
import "./NavbarA.css";

function NavbarA() {
  return (
    <nav className="navbar">
     
      <div className="logo">
        <div className="logo-icon">⚡</div>
        <span className="logo-text">clever</span>
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Product</li>
        <li>Features</li> 
        <li>Pricing</li>
      </ul>

      <div className="nav-actions">
        <span className="signin">Sign in</span>
        <button className="register">Register</button>
      </div>
    </nav>
  );
}

export default NavbarA;
