import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  
  const getUser = () => {
    try {
      const userStr = localStorage.getItem("user") || localStorage.getItem("currentUser");
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error("Error parsing user data:", error);
      return null;
    }
  };

  const user = getUser();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!user || !isLoggedIn) {
      navigate("/signin");
    }
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    navigate("/signin");
  };

  if (!user) return null;

  const fullName = user.firstName && user.lastName 
    ? `${user.firstName} ${user.lastName}` 
    : user.firstName || user.email || "User";

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="bg-white p-5 rounded shadow text-center" style={{ maxWidth: "500px", width: "100%" }}>
        <h1 className="mb-3">Welcome, {fullName} 👋</h1>
        <p className="text-muted mb-4">You are now logged into your account.</p>

        <div className="card bg-light mb-4">
          <div className="card-body text-start">
            <h5 className="card-title">Account Information</h5>
            <hr />
            <p className="mb-2"><strong>Name:</strong> {fullName}</p>
            <p className="mb-2"><strong>Email:</strong> {user.email}</p>
          </div>
        </div>

        <div className="d-grid gap-2">
          <button
            onClick={() => navigate("/")}
            className="btn btn-primary"
          >
            Go to Home Page
          </button>
          <button
            onClick={handleLogout}
            className="btn btn-outline-danger"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
