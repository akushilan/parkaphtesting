import React from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";
import logo from "../assets/parka-ph-logo.png";

function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="nav-left">
          <div className="nav-logo-circle">
            <img src={logo} alt="Parka PH" />
          </div>
        </div>

        <nav className="nav-links">
          <Link to="/dashboard/slots">Book</Link>
          <Link to="/dashboard/cancellation">Cancellation</Link>
          <Link to="/dashboard/rates">Rates</Link>
          <Link to="/dashboard/services">Services</Link>
          <Link to="/dashboard/mybookings">My Bookings</Link>
        </nav>

        <div className="nav-right">
          <Link to="/logout" className="nav-logout">
            Logout
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
