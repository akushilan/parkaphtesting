import React from "react";
import { Link } from "react-router-dom";
import "./GuestPage.css";
import logo from "../assets/parka-ph-logo.png";

function GuestPage() {
  return (
    <div className="page">
      <div className="card">
        <div className="inner">
          <img src={logo} className="logo" alt="Parka PH" />

          <h1 className="title">PARKING, ANYONE?</h1>
          <p className="subtitle">
            Remove the guesswork from parking: reserve early, arrive confidently, and leave smoothly.
          </p>

          <div className="button-row">
            <Link to="/login" className="button">Login</Link>  {/* this is Fixed */}
            <Link to="/signup" className="button">Sign-up</Link> {/* this is Fixed */}
          </div>

          <div className="slots">
            <div className="slot" />
            <div className="slot" />
            <div className="slot" />
            <div className="slot" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default GuestPage;
