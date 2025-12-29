import React from "react";
import blog1 from "../assets/img/blog1.png";
import blog2 from "../assets/img/blog2.png";
import blog3 from "../assets/img/blog3.png";
import blog4 from "../assets/img/blog4.png";
import blog5 from "../assets/img/blog5.png";
import blog6 from "../assets/img/blog6.png";

const Blogs = () => {
  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-5 mt-5">Explore All Blog Posts</h2>

      <div className="row">
      
        <div className="col-md-4 mb-4 mt-4">
          <div className="card shadow-sm h-100">
            <img src={blog1} className="card-img-top" alt="Blog 1" />
            <div className="card-body">
              <small className="text-muted">8/8/2025, 4:05:33 PM | Informational</small>
              <h5 className="card-title mt-2">
                Lenovo IdeaPad 5x Snapdragon X Plus (2025)
              </h5>
              <p className="card-text">
                A powerful and portable AI-driven Windows ARM laptop with 16GB RAM and 512GB SSD.
              </p>
              <a href="#" className="btn btn-link">Read more</a>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4 mt-4">
          <div className="card shadow-sm h-100">
            <img src={blog2} className="card-img-top" alt="Blog 2" />
            <div className="card-body">
              <small className="text-muted">7/25/2025, 11:43 AM | Informational</small>
              <h5 className="card-title mt-2">
                Intel® Core™ Ultra Processors (Series 2)
              </h5>
              <p className="card-text">
                Designed for professionals, gamers, and power users with ultra-efficient performance.
              </p>
              <a href="#" className="btn btn-link">Read more</a>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4 mt-4">
          <div className="card shadow-sm h-100">
            <img src={blog3} className="card-img-top" alt="Blog 3" />
            <div className="card-body">
              <small className="text-muted">7/18/2025, 12:01 PM | Informational</small>
              <h5 className="card-title mt-2">
                Apple’s iPhone 17 Series: Rumors & Leaks
              </h5>
              <p className="card-text">
                Expected in Sept 2025 with major design, hardware, and AI improvements.
              </p>
              <a href="#" className="btn btn-link">Read more</a>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4 mt-4">
          <div className="card shadow-sm h-100">
            <img src={blog4} className="card-img-top" alt="Blog 4" />
            <div className="card-body">
              <small className="text-muted">7/25/2025, 11:43 AM | Informational</small>
              <h5 className="card-title mt-2">
               SAMSUNG 990 PRO PCIe 4: Blistering speed..
              </h5>
              <p className="card-text">
              The Samsung 990 PRO PCIe 4.0 SSD offers blazing-fast speeds, high endurance, and excellent power efficiency, making it ideal for gamers,......
              </p>
              <a href="#" className="btn btn-link">Read more</a>
            </div>
          </div>
        </div>


<div className="col-md-4 mb-4 mt-4">
          <div className="card shadow-sm h-100">
            <img src={blog5} className="card-img-top" alt="Blog 5" />
            <div className="card-body">
              <small className="text-muted">7/25/2025, 11:43 AM | Informational</small>
              <h5 className="card-title mt-2">
                HP Envy x360 2-in-1: Designed to elevate your productivity..
              </h5>
              <p className="card-text">
               The HP Envy x360 2-in-1 Laptop 14-es1013dx features a powerful Intel Core i5 processor, 8GB of RAM,..
              </p>
              <a href="#" className="btn btn-link">Read more</a>
            </div>
          </div>
        </div>


<div className="col-md-4 mb-4 mt-4">
          <div className="card shadow-sm h-100">
            <img src={blog6} className="card-img-top" alt="Blog 6" />
            <div className="card-body">
              <small className="text-muted">7/25/2025, 11:43 AM | Informational</small>
              <h5 className="card-title mt-2">
                HP OmniBook 5 Flip 14: Performance you need in a compact package
              </h5>
              <p className="card-text">
               The HP OmniBook 5 Flip 14-fp0013dx is a lightweight 14-inch 2-in-1 laptop featuring a 2K touchscreen,..
              </p>
              <a href="#" className="btn btn-link">Read more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
