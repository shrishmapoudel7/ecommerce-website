import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signin = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validation
  const validate = () => {
    let newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        const savedUserStr = localStorage.getItem("user");
        
        if (!savedUserStr) {
          alert("❌ No account found. Please register first!");
          navigate("/register");
          return;
        }

        const savedUser = JSON.parse(savedUserStr);

        if (
          savedUser &&
          savedUser.email === formData.email &&
          savedUser.password === formData.password
        ) {
          console.log("✅ Logged in user:", savedUser);

          // 👉 Mark login session
          localStorage.setItem("isLoggedIn", "true");
          // Store user info in session
          localStorage.setItem("currentUser", JSON.stringify(savedUser));

          // Check if there's a redirect destination (e.g., from checkout)
          const redirectPath = localStorage.getItem("redirectAfterLogin");
          if (redirectPath) {
            localStorage.removeItem("redirectAfterLogin");
            navigate(redirectPath);
          } else {
            // ✅ Redirect to dashboard if no redirect path
            navigate("/dashboard");
          }
        } else {
          alert("❌ Invalid email or password!");
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
        alert("❌ Error reading user data. Please try again or register.");
      }
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg p-4"
        style={{ maxWidth: "400px", width: "100%", borderRadius: "12px" }}
      >
        <h2 className="text-center fw-bold mb-2">
          <span style={{ color: "#3976b8ff" }}>Tech</span>
          <span style={{ color: "#000000ff" }}>Thread</span>
        </h2>
        <p
          className="text-center text-muted mb-4"
          style={{ fontSize: "12px" }}
        >
          INFORMATION TECHNOLOGY STORE PVT. LTD.
        </p>

        <h4 className="fw-bold text-center mb-3">Sign in to your account</h4>
        <p className="text-center">
          Or{" "}
          <Link to="/register" className="text-primary">
            create a new account
          </Link>
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Email <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="email@example.com"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              value={formData.email}
              onChange={handleChange}
            />
            <div className="invalid-feedback">{errors.email}</div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Password <span className="text-danger">*</span>
            </label>
            <input
              type="password"
              name="password"
              placeholder="********"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              value={formData.password}
              onChange={handleChange}
            />
            <div className="invalid-feedback">{errors.password}</div>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="rememberMe"
              />
              <label className="form-check-label" htmlFor="rememberMe">
                Remember me
              </label>
            </div>
            <a href="/forgot-password" className="text-primary small">
              Forgot your password?
            </a>
          </div>

          <button
            type="submit"
            className="btn btn-dark w-100 fw-semibold"
            style={{ borderRadius: "8px" }}
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signin;
