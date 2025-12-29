import React from "react";
import { FaFacebook, FaInstagram, FaWhatsapp, FaViber } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white text-dark pt-5 border-top">
      <div className="container">
        <div className="row gy-4">
          {/* Brand Info */}
          <div className="col-md-4">
            <div className="navbar-brand d-flex align-items-center fs-4" to="/">
              <span className="fw-bold" style={{ color: "#3976b8ff" }}>
                Tech
              </span>
              <span style={{ color: "#333" }}>Thread</span>
            </div>

            <p className="small text-muted">
              Your trusted source for tech in Nepal
            </p>
            <h6 className="fw-bold">Store Location</h6>
            <p className="mb-2">
              2nd Floor, Times Np <br />
              Durbar Marg, Kathmandu <br />
              Bagmati 44600, Nepal
            </p>
            <h6 className="fw-bold">Contact</h6>
            <p className="mb-1">Tel: +977-1-1987</p>
            <p>Email: support@techstore.com.np</p>

            <div className="d-flex gap-3">
              <a href="#" className="text-dark">
                <FaFacebook size={22} />
              </a>
              <a href="#" className="text-dark">
                <FaInstagram size={22} />
              </a>
              <a href="#" className="text-dark">
                <FaWhatsapp size={22} />
              </a>
              <a href="#" className="text-dark">
                <FaViber size={22} />
              </a>
            </div>
          </div>

          <div className="col-md-2 col-6">
            <h6 className="fw-bold">Shop</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Gaming PCs
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Laptops
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Desktop PCs
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Components
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Apple Products
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Audio
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-2 col-6">
            <h6 className="fw-bold">Help</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Return & Refund
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-2 col-6">
            <h6 className="fw-bold">About</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  PC Builder
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="d-flex flex-wrap justify-content-between align-items-center py-4 mt-4 border-top">
          <p className="mb-0 small">
            © 2025 iTechStore. All rights reserved. <br />
            Developed and maintained by us with ❤️
          </p>

          <div className="d-flex gap-4">
            <img src="src/assets/img/es1.png" alt="eSewa" height="35" />
            <img src="src/assets/img/ks.png" alt="Khalti" height="35" />
            <img src="src/assets/img/fp.png" alt="Fonepay" height="35" />
            <img src="src/assets/img/cn.png" alt="ConnectIPS" height="35" />
          </div>
        </div>
      </div>
    </footer>
  );
}
