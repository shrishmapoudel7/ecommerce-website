import React from "react";

export default function Clear() {
  const clearanceLaptops = [
    {
      brand: "DELL",
      name: "Vostro 14 3468",
      price: "Rs. 35,999",
      img: "src/assets/img/c2.png",
    },
    {
      brand: "HP",
      name: "Pavilion 15 (i7)",
      price: "Rs. 79,999",
      img: "src/assets/img/c1.png",
    },
  ];

  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-4">Clearance</h2>

      <div className="row g-4">
        {clearanceLaptops.map((laptop, index) => (
          <div className="col-md-6 col-lg-4" key={index}>
            <div className="card border-0 shadow-sm rounded-4 p-3 h-100">
              
          
              <span
                className="badge bg-success text-white mb-3"
                style={{ width: "fit-content" }}
              >
                Stock clearance
              </span>

              
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ height: "220px" }}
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

              <div className="card-body text-start px-0">
                <h6 className="text-uppercase text-muted fw-bold mb-1">
                  {laptop.brand}
                </h6>
                <h5 className="mb-2">{laptop.name}</h5>
                <p className="fw-bold text-dark mb-0">{laptop.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
