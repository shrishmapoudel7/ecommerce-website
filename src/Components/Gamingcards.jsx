import React from "react";

export default function GamingCards() {
  const laptops = [
    {
      brand: "LENOVO",
      name: "IdeaPad 5x 2-in-1",
      price: "Rs. 98,499",
      img: "src/assets/img/g1.png",
    },
    {
      brand: "DELL",
      name: "15 Laptop",
      price: "Rs. 59,499",
      img: "src/assets/img/g2.png",
    },
    {
      brand: "HP",
      name: "Envy x360 2-in-1 Laptop 14",
      price: "Rs. 82,499",
      img: "src/assets/img/g3.png",
    },
    {
      brand: "HP",
      name: "OmniBook 5 Flip 14",
      price: "Rs. 89,499",
      img: "src/assets/img/g4.png",
    },
    {
      brand: "ASUS",
      name: "Vivobook Pro",
      price: "Rs. 99,999",
      img: "src/assets/img/g5.png",
    },
    {
      brand: "APPLE",
      name: "MacBook Air M2",
      price: "Rs. 150,000",
      img: "src/assets/img/g6.png",
    },
  ];

  return (
    <div className="container my-5 card-group">
      <h2 className="mb-4 fw-bold fs-5">Gaming Laptops & Desktops</h2>

      <div className="d-flex overflow-auto gap-4 pb-3">
        {laptops.map((laptop, index) => (
          <div
            className="card shadow-sm border-0 h-100"
            style={{ minWidth: "250px", height: "300px" }}
            key={index}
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
        ))}
      </div>
    </div>
  );
}
