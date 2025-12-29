import React, { useState, useEffect } from "react";
import { useCart } from "./CartContext";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const { cart } = useCart();
  const navigate = useNavigate();
  
  // Get user data for auto-fill
  const getUserData = () => {
    try {
      const userStr = localStorage.getItem("user") || localStorage.getItem("currentUser");
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      return null;
    }
  };

  const user = getUserData();
  
  // Check if user is logged in
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    
    if (!isLoggedIn || !user) {
      // Store the intended destination so we can redirect back after login
      localStorage.setItem("redirectAfterLogin", "/checkout");
      navigate("/signin");
    }
  }, [navigate, user]);

  // Auto-fill form with user data if available
  const [formData, setFormData] = useState({
    name: user ? `${user.firstName || ""} ${user.lastName || ""}`.trim() : "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
  });
  const [errors, setErrors] = useState({});

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const taxAmount = total * 0.13; // 13% VAT
  const serviceCharge = 0;
  const deliveryCharge = 0;
  const grandTotal = total + taxAmount + serviceCharge + deliveryCharge;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEsewaPayment = (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty!");
      navigate("/cart");
      return;
    }

    // Generate unique transaction ID
    const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    // eSewa payment parameters
    // Note: Replace 'YOUR_MERCHANT_CODE' with your actual eSewa merchant code
    const esewaParams = {
      amt: total.toFixed(2), // Product/Service Amount
      psc: serviceCharge.toFixed(2), // Product/Service Charge
      pdc: deliveryCharge.toFixed(2), // Product/Service Delivery Charge
      txAmt: taxAmount.toFixed(2), // Tax Amount
      tAmt: grandTotal.toFixed(2), // Total Amount
      pid: transactionId, // Product ID (Unique transaction ID)
      scd: "EPAYTEST", // Service Code (Merchant Code) - Use "EPAYTEST" for testing
      su: `${window.location.origin}/payment-success`, // Success URL
      fu: `${window.location.origin}/payment-failure`, // Failure URL
    };

    // Store transaction data in localStorage for success/failure pages
    localStorage.setItem("pendingTransaction", JSON.stringify({
      transactionId,
      cart: cart,
      customerInfo: formData,
      total,
      taxAmount,
      serviceCharge,
      deliveryCharge,
      grandTotal,
    }));

    // Create form and submit to eSewa
    const form = document.createElement("form");
    form.method = "POST";
    form.action = "https://uat.esewa.com.np/epay/main"; // Use "https://esewa.com.np/epay/main" for production

    Object.keys(esewaParams).forEach((key) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = esewaParams[key];
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
  };

  // Don't render if user is not logged in (will redirect)
  if (!user) {
    return null;
  }

  if (cart.length === 0) {
    return (
      <div className="container my-5 text-center">
        <h2>Checkout</h2>
        <p>Your cart is empty.</p>
        <button className="btn btn-primary" onClick={() => navigate("/cart")}>
          ← Back to Cart
        </button>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Checkout</h2>
        <div className="text-muted small">
          Logged in as: <strong>{user.firstName} {user.lastName}</strong> ({user.email})
        </div>
      </div>
      <div className="row">
        <div className="col-md-8">
          <div className="card mb-4">
            <div className="card-header">
              <h5>Shipping Information</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleEsewaPayment}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Full Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <div className="invalid-feedback">{errors.name}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email <span className="text-danger">*</span>
                  </label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <div className="invalid-feedback">{errors.email}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="phone" className="form-label">
                    Phone Number <span className="text-danger">*</span>
                  </label>
                  <input
                    type="tel"
                    className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="98XXXXXXXX"
                  />
                  {errors.phone && (
                    <div className="invalid-feedback">{errors.phone}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="address" className="form-label">
                    Address <span className="text-danger">*</span>
                  </label>
                  <textarea
                    className={`form-control ${errors.address ? "is-invalid" : ""}`}
                    id="address"
                    name="address"
                    rows="3"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your delivery address"
                  />
                  {errors.address && (
                    <div className="invalid-feedback">{errors.address}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="city" className="form-label">
                    City <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.city ? "is-invalid" : ""}`}
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter your city"
                  />
                  {errors.city && (
                    <div className="invalid-feedback">{errors.city}</div>
                  )}
                </div>

                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-success btn-lg">
                    <img
                      src="src/assets/img/es1.png"
                      alt="eSewa"
                      height="24"
                      className="me-2"
                    />
                    Pay with eSewa
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h5>Order Summary</h5>
            </div>
            <div className="card-body">
              <ul className="list-group list-group-flush mb-3">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="list-group-item d-flex justify-content-between align-items-center px-0"
                  >
                    <div>
                      <strong>{item.name}</strong>
                      <br />
                      <small className="text-muted">
                        Qty: {item.quantity} × Rs. {item.price.toLocaleString()}
                      </small>
                    </div>
                    <span>Rs. {(item.price * item.quantity).toLocaleString()}</span>
                  </li>
                ))}
              </ul>

              <div className="border-top pt-3">
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span>Rs. {total.toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>VAT (13%):</span>
                  <span>Rs. {taxAmount.toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Service Charge:</span>
                  <span>Rs. {serviceCharge.toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Delivery Charge:</span>
                  <span>Rs. {deliveryCharge.toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between border-top pt-2 mt-2">
                  <strong>Total:</strong>
                  <strong className="text-success">
                    Rs. {grandTotal.toLocaleString()}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

