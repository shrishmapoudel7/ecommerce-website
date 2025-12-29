import React from "react";

export default function PhoneCards() {
  const laptops = [
    {
      brand: "APPLE",
      name: "Apple iPhone 16 Pro Max",
      price: "Rs. 18,499",
      img: "src/assets/img/p1.png",
    },
    {
      brand: "APPLE",
      name: "Apple iPhone 16 Pro",
      price: "Rs. 15000",
      img: "src/assets/img/p2.png",
    },
    {
      brand: "APPLE",
      name: "Apple iPhone 16",
      price: "Rs. 30,000",
      img: "src/assets/img/p3.png",
    },
    {
      brand: "APPLE",
      name: "Apple iPhone 16 Pro Max",
      price: "Rs. 50,499",
      img: "src/assets/img/p4.png",
    },
    {
      brand: "APPLE",
      name: "Apple iPhone 16 Plus",
      price: "Rs. 99,999",
      img: "src/assets/img/p5.png",
    },
    {
      brand: "APPLE",
      name: "Apple iPhone 16 Pro Max",
      price: "Rs. 110,000",
      img: "src/assets/img/p6.png",
    },
  ];

  return (
    <div className="container my-5 card-group">
      <h2 className="mb-4 fw-bold fs-5">Phones, Tablets & E-Readers</h2>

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
