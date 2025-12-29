import React from "react";
import { Link } from "react-router-dom"; 

export default function LaptopCards() {
  const laptops = [
    {
      id: 1,
      brand: "LENOVO",
      name: "IdeaPad 5x 2-in-1",
      price: "Rs. 98,499",
      img: "src/assets/img/dell.png",
    },
    {
      id: 2,
      brand: "DELL",
      name: "15 Laptop",
      price: "Rs. 59,499",
      img: "src/assets/img/hp.png",
    },
    {
      id: 3,
      brand: "HP",
      name: "Envy x360 2-in-1 Laptop 14",
      price: "Rs. 82,499",
      img: "src/assets/img/lenvo.png",
    },
    {
      id: 4,
      brand: "HP",
      name: "OmniBook 5 Flip 14",
      price: "Rs. 89,499",
      img: "src/assets/img/omni.png",
    },
    {
      id: 5,
      brand: "ASUS",
      name: "Vivobook Pro",
      price: "Rs. 99,999",
      img: "src/assets/img/asus.png",
    },
    {
      id: 6,
      brand: "APPLE",
      name: "MacBook Air M2",
      price: "Rs. 150,000",
      img: "src/assets/img/apple.webp",
    },
  ];

  return (
    <div className="container my-5 card-group">
      <h2 className="mb-4 fw-bold fs-5">Laptops</h2>
      <div className="d-flex overflow-auto gap-4 pb-3">
        {laptops.map((laptop, index) => (
      
          <Link
            to={`/laptops/${laptop.id}`} // Dynamic URL for each laptop
            key={laptop.id} // Change key to use a unique ID
            className="text-decoration-none text-dark"
          >
            <div
              className="card shadow-sm border-0 h-100"
              style={{ minWidth: "250px", height: "300px" }}
            >
              <div
                className="position-absolute bg-primary text-white px-2 py-1 rounded"
                style={{ top: "10px", left: "10px", fontSize: "0.7rem" }}
              >
                Available now
              </div>

              <div
                className="d-flex justify-content-center align-items-center"
                style={{ height: "300px", width: "100%", overflow: "hidden" }}
              >
                <img
                  src={laptop.img}
                  alt={laptop.name}
                  style={{
                    maxHeight: "100%",
                    maxWidth: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>

              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h6 className="text-uppercase text-muted fw-bold mb-1">
                    {laptop.brand}
                  </h6>
                  <h5 className="card-title mb-2">{laptop.name}</h5>
                </div>
                <p className="fw-bold mb-0 text-purple">{laptop.price}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}