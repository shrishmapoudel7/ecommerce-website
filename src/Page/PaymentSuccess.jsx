import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "./CartContext";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [transactionData, setTransactionData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get transaction data from localStorage
    const storedData = localStorage.getItem("pendingTransaction");
    
    if (storedData) {
      const data = JSON.parse(storedData);
      setTransactionData(data);
      
      // Clear cart after successful payment
      clearCart();
      
      // Clear pending transaction from localStorage
      localStorage.removeItem("pendingTransaction");
    }
    
    setLoading(false);
  }, [clearCart]);

  const handleContinueShopping = () => {
    navigate("/laptops");
  };

  const handleViewOrders = () => {
    navigate("/dashboard");
  };

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card border-success">
            <div className="card-header bg-success text-white text-center">
              <h3 className="mb-0">
                <i className="bi bi-check-circle-fill me-2"></i>
                Payment Successful!
              </h3>
            </div>
            <div className="card-body text-center py-5">
              <div className="mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="80"
                  height="80"
                  fill="#28a745"
                  className="bi bi-check-circle-fill"
                  viewBox="0 0 16 16"
                >
                  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 2.97 4.923a.75.75 0 0 0-1.08 1.04l4.5 4.5a.75.75 0 0 0 1.08-.022l4.5-5.5a.75.75 0 0 0-.022-1.08z" />
                </svg>
              </div>

              <h4 className="text-success mb-3">Thank you for your purchase!</h4>
              <p className="text-muted mb-4">
                Your payment has been processed successfully. We've received your order
                and will process it shortly.
              </p>

              {transactionData && (
                <div className="card bg-light mb-4">
                  <div className="card-body text-start">
                    <h5 className="card-title">Order Details</h5>
                    <hr />
                    <p className="mb-2">
                      <strong>Transaction ID:</strong> {transactionData.transactionId}
                    </p>
                    <p className="mb-2">
                      <strong>Customer Name:</strong> {transactionData.customerInfo.name}
                    </p>
                    <p className="mb-2">
                      <strong>Email:</strong> {transactionData.customerInfo.email}
                    </p>
                    <p className="mb-2">
                      <strong>Phone:</strong> {transactionData.customerInfo.phone}
                    </p>
                    <p className="mb-2">
                      <strong>Delivery Address:</strong> {transactionData.customerInfo.address}, {transactionData.customerInfo.city}
                    </p>
                    <hr />
                    <p className="mb-2">
                      <strong>Items Ordered:</strong> {transactionData.cart.length}
                    </p>
                    <p className="mb-0">
                      <strong>Total Amount:</strong>{" "}
                      <span className="text-success">
                        Rs. {transactionData.grandTotal.toLocaleString()}
                      </span>
                    </p>
                  </div>
                </div>
              )}

              <div className="d-grid gap-2 d-md-flex justify-content-md-center">
                <button
                  className="btn btn-primary me-md-2"
                  onClick={handleContinueShopping}
                >
                  Continue Shopping
                </button>
                <button className="btn btn-outline-primary" onClick={handleViewOrders}>
                  View Orders
                </button>
              </div>

              <div className="mt-4">
                <small className="text-muted">
                  A confirmation email has been sent to your registered email address.
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;

