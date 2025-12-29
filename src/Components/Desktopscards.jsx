import React from "react";

export default function DesktopsCards() {
  const laptops = [
    {
      brand: "DELL",
      name: "IAll-in-One OptiPlex",
      price: "Rs. 50,000",
      img: "src/assets/img/d1.png",
    },
    {
      brand: "APPLE",
      name: "Mac studio m4 max",
      price: "Rs. 40,000",
      img: "src/assets/img/d2.png",
    },
    {
      brand: "APPLE",
      name: "Mac mini M4 pro",
      price: "Rs. 45,000",
      img: "src/assets/img/d3.png",
    },
    {
      brand: "LENVO",
      name: "OmniBook 5 Flip 14",
      price: "Rs. 19,499",
      img: "src/assets/img/d4.png",
    },
    {
      brand: "HP",
      name: "Think center m90a",
      price: "Rs. 29,999",
      img: "src/assets/img/d5.png",
    },
    {
      brand: "SAMSUNG",
      name: "Samsung 65 BU8100",
      price: "Rs. 75,000",
      img: "src/assets/img/d6.png",
    },
  ];

  return (
    <div className="container my-5 card-group">
      <h2 className="mb-4 fw-bold fs-5">Desktops</h2>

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
