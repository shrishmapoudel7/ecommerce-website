import React from "react";
import { useCart } from "./CartContext";
import { Link, useNavigate } from "react-router-dom";

const CartPage = () => {
  const { cart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const user = localStorage.getItem("user") || localStorage.getItem("currentUser");
    
    if (!isLoggedIn || !user) {
      // Store the intended destination
      localStorage.setItem("redirectAfterLogin", "/checkout");
      alert("Please login first to proceed to checkout");
      navigate("/signin");
    } else {
      navigate("/checkout");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="text-center my-5">
        <h2>Cart</h2>
        <p>Your cart is empty.</p>
        <Link to="/laptops" className="btn btn-primary">
          ← Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h2>Your Cart</h2>
      <ul className="list-group mb-3">
        {cart.map((item) => (
          <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{item.name}</strong>
              <br />
              Quantity: {item.quantity}
            </div>
            <span>Rs. {(item.price * item.quantity).toLocaleString()}</span>
          </li>
        ))}
      </ul>

      <h4 className="text-end">Total: Rs. {total.toLocaleString()}</h4>

      <div className="text-end mt-3">
        <button onClick={handleCheckout} className="btn btn-success">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;
