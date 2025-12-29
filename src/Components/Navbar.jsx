import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../Page/CartContext";

import { FiSearch } from "react-icons/fi";
import { BsCart } from "react-icons/bs";

function Navbar() {
  const { cart } = useCart();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const loadUser = () => {
    try {
      const isLogged = localStorage.getItem("isLoggedIn");
      const userStr = localStorage.getItem("currentUser") || localStorage.getItem("user");
      setIsLoggedIn(!!isLogged);
      setUser(userStr ? JSON.parse(userStr) : null);
    } catch {
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  useEffect(() => {
    loadUser();
    const handleStorage = () => loadUser();
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    loadUser();
    navigate("/signin");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white py-3 shadow-sm">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center fs-4" to="/">
          <span className="fw-bold" style={{ color: "#3976b8ff" }}>
            Tech
          </span>
          <span style={{ color: "#333" }}>Thread</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item me-4">
              <Link className="nav-link fw-bold text-dark" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item dropdown me-4">
              <Link
                className="nav-link fw-bold dropdown-toggle text-dark"
                to="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                Shop
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/laptops">
                    Laptops
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="#">
                    Accessories
                  </Link>
                </li>
              </ul>
            </li>
            <li className="nav-item me-4">
              <Link className="nav-link fw-bold text-dark" to="/brands">
                Brands
              </Link>
            </li>
            <li className="nav-item dropdown me-4">
              <Link
                className="nav-link fw-bold dropdown-toggle text-dark"
                to="/blogs"
                role="button"
                data-bs-toggle="dropdown"
              >
                Blogs
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item me-4" to="/blogs">
                    Tech
                  </Link>
                </li>
              </ul>
            </li>
            <li className="nav-item me-4">
              <Link className="nav-link fw-bold text-dark" to="#">
                PC BLD
              </Link>
            </li>
          </ul>

          <div className="ms-auto d-flex align-items-center">
            <Link to="/search" className="me-3 text-dark">
              <FiSearch size={20} style={{ cursor: "pointer" }} />
            </Link>

            <Link to="/cart" className="position-relative text-dark">
              <BsCart size={22} />
              {cart.length > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark">
                  {cart.length}
                </span>
              )}
            </Link>

            <div className="ms-3 d-flex align-items-center gap-2">
              {isLoggedIn && user ? (
                <>
                  <span className="small text-muted d-none d-md-inline">
                    Hi, {user.firstName || user.email}
                  </span>
                  <button className="btn btn-outline-dark btn-sm" onClick={handleLogout}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/signin" className="btn btn-outline-dark btn-sm">
                    Login
                  </Link>
                  <Link to="/register" className="btn btn-dark btn-sm">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
