import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const PaymentFailure = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [transactionData, setTransactionData] = useState(null);

  useEffect(() => {
    // Get transaction data from localStorage
    const storedData = localStorage.getItem("pendingTransaction");
    
    if (storedData) {
      const data = JSON.parse(storedData);
      setTransactionData(data);
    }
  }, []);

  const handleRetryPayment = () => {
    navigate("/checkout");
  };

  const handleGoToCart = () => {
    navigate("/cart");
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card border-danger">
            <div className="card-header bg-danger text-white text-center">
              <h3 className="mb-0">
                <i className="bi bi-x-circle-fill me-2"></i>
                Payment Failed
              </h3>
            </div>
            <div className="card-body text-center py-5">
              <div className="mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="80"
                  height="80"
                  fill="#dc3545"
                  className="bi bi-x-circle-fill"
                  viewBox="0 0 16 16"
                >
                  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z" />
                </svg>
              </div>

              <h4 className="text-danger mb-3">Payment Unsuccessful</h4>
              <p className="text-muted mb-4">
                Unfortunately, your payment could not be processed. This could be due to:
              </p>

              <ul className="list-unstyled text-start mb-4" style={{ maxWidth: "400px", margin: "0 auto" }}>
                <li className="mb-2">
                  <i className="bi bi-dash-circle text-danger me-2"></i>
                  Insufficient balance in your eSewa account
                </li>
                <li className="mb-2">
                  <i className="bi bi-dash-circle text-danger me-2"></i>
                  Transaction was cancelled
                </li>
                <li className="mb-2">
                  <i className="bi bi-dash-circle text-danger me-2"></i>
                  Network or technical issues
                </li>
                <li className="mb-2">
                  <i className="bi bi-dash-circle text-danger me-2"></i>
                  Invalid payment details
                </li>
              </ul>

              {transactionData && (
                <div className="card bg-light mb-4">
                  <div className="card-body text-start">
                    <h5 className="card-title">Transaction Details</h5>
                    <hr />
                    <p className="mb-2">
                      <strong>Transaction ID:</strong> {transactionData.transactionId}
                    </p>
                    <p className="mb-0">
                      <strong>Amount:</strong>{" "}
                      <span className="text-danger">
                        Rs. {transactionData.grandTotal.toLocaleString()}
                      </span>
                    </p>
                  </div>
                </div>
              )}

              <div className="alert alert-info" role="alert">
                <strong>Note:</strong> No amount has been deducted from your account. You
                can try again or contact our support team if the problem persists.
              </div>

              <div className="d-grid gap-2 d-md-flex justify-content-md-center">
                <button
                  className="btn btn-danger me-md-2"
                  onClick={handleRetryPayment}
                >
                  Try Again
                </button>
                <button className="btn btn-outline-secondary" onClick={handleGoToCart}>
                  Back to Cart
                </button>
              </div>

              <div className="mt-4">
                <small className="text-muted">
                  Need help? Contact our support team at{" "}
                  <a href="mailto:support@techthread.com">support@techthread.com</a>
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailure;

