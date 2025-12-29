import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";

import dellImg from "../assets/img/dell.png";
import hpImg from "../assets/img/hp.png";
import lenovoImg from "../assets/img/lenvo.png"; 
import omniImg from "../assets/img/omni.png";
import asusImg from "../assets/img/asus.png";
import appleImg from "../assets/img/apple.webp";

export default function LaptopDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  const laptops = [
    {
      id: 1,
      brand: "LENOVO",
      name: "IdeaPad 5x 2-in-1",
      price: 98499,
      img: lenovoImg,
      description:
        'The Lenovo IdeaPad 5x Snapdragon X Plus (16GB RAM, 512GB SSD) is a slim, lightweight 14" OLED Windows ARM laptop with a fast 8-core Snapdragon processor, long battery life (up to 20 hours), modern connectivity (Wi-Fi 7, Thunderbolt 4), and AI features. Ideal for productivity, media, and light creative work on the go.'
    },
    {
      id: 2,
      brand: "DELL",
      name: "15 Laptop",
      price: 59499,
      img: dellImg,
      description:
        'The Dell 15 Laptop DC15250 features a 15.6" Full HD 120Hz display, Intel Core i3 100U 6-core CPU (up to 4.7 GHz), 8 GB DDR4 RAM, 512 GB NVMe SSD, Intel UHD graphics, and runs Windows 11 Home. Budget-friendly for everyday productivity and light multitasking.'
    },
    {
      id: 3,
      brand: "HP",
      name: "Envy x360 2-in-1 Laptop 14",
      price: 82499,
      img: hpImg,
      description:
        'The HP Envy x360 2-in-1 14" laptop offers a flexible convertible design, 16GB RAM, 512GB SSD, and AMD Ryzen 5 processor. Perfect for students and professionals needing performance and portability.'
    },
    {
      id: 4,
      brand: "HP",
      name: "OmniBook 5 Flip 14",
      price: 89499,
      img: omniImg,
      description:
        'HP OmniBook 5 Flip 14" features a sleek design, Intel Core i5 processor, 8GB RAM, 256GB SSD, and a Full HD touchscreen. Great for daily work and light creative tasks.'
    },
    {
      id: 5,
      brand: "ASUS",
      name: "Vivobook Pro",
      price: 99999,
      img: asusImg,
      description:
        'The ASUS Vivobook Pro combines power and portability with Intel Core i7 processor, 16GB RAM, 1TB SSD, and NVIDIA graphics. Ideal for creative professionals and gamers alike.'
    },
    {
      id: 6,
      brand: "APPLE",
      name: "MacBook Air M2",
      price: 150000,
      img: appleImg,
      description:
        'Apple MacBook Air M2 offers the new M2 chip, 8GB RAM, 256GB SSD, and a stunning Retina display. Lightweight, fast, and perfect for students and professionals on the go.'
    }
  ];

  const laptop = laptops.find((l) => l.id === parseInt(id));

  if (!laptop) {
    return <h2 className="text-center mt-5">Laptop not found</h2>;
  }

  const handleAddToCart = () => {
    addToCart({ ...laptop, quantity });
    navigate("/cart"); // navigate to cart page
  };

  return (
    <div className="container my-5">
      <div className="row">
       
        <div className="col-md-6 d-flex justify-content-center align-items-center">
          <img
            src={laptop.img}
            alt={laptop.name}
            className="img-fluid"
            style={{ maxHeight: "400px", objectFit: "contain" }}
          />
        </div>

        
        <div className="col-md-6">
          <h2 className="fw-bold">
            {laptop.brand} {laptop.name}
          </h2>

          {laptop.description && <p>{laptop.description}</p>}

          <h4 className="text-success fw-bold">
            Rs. {laptop.price.toLocaleString()}
          </h4>

          
          <div className="d-flex align-items-center my-3">
            <button
              className="btn btn-outline-secondary"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              -
            </button>
            <input
              type="text"
              className="form-control text-center mx-2"
              style={{ width: "60px" }}
              value={quantity}
              readOnly
            />
            <button
              className="btn btn-outline-secondary"
              onClick={() => setQuantity((q) => q + 1)}
            >
              +
            </button>
          </div>

         
          <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
            <i className="bi bi-cart"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
