import React from "react";
import { Link } from "react-router-dom";

function TopHeader() {
  return (
    <div className="bg-dark text-white py-2">
      <div className="container d-flex justify-content-between align-items-center">
        <span>NPR ▼</span>
        <div className="d-flex align-items-center">
          <Link className="nav-link" to="/register">Create an Account</Link>

          <span className="vr mx-2"></span>
          <Link className="nav-link text-white" to="/signin">Sign In</Link>


        </div>
      </div>
    </div>
  );
}

export default TopHeader;
