import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Check if email already exists
      const existingUser = localStorage.getItem("user");
      if (existingUser) {
        const user = JSON.parse(existingUser);
        if (user.email === formData.email) {
          alert("❌ This email is already registered!");
          return;
        }
      }

      // 👉 Save user data in localStorage (exclude confirmPassword)
      const { confirmPassword, ...userData } = formData;
      localStorage.setItem("user", JSON.stringify(userData));

      console.log("Saved user:", userData);

      alert("✅ Registration successful! Redirecting to login...");

      // Redirect to signin page after successful registration
      setTimeout(() => {
        navigate("/signin");
      }, 1000);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center bg-light py-5">
      <div
        className="card shadow p-4"
        style={{ width: "500px", borderRadius: "12px" }}
      >
        <h2 className="text-center mb-2" style={{ color: "#3976b8ff" }}>
          Tech<span className="fw-bold text-dark">Thread</span>
        </h2>
        <p className="text-center text-muted small mb-4">
          INFORMATION TECHNOLOGY STORE PVT. LTD.
        </p>

        <h4 className="fw-bold text-center mb-3">Register your new account</h4>
        <p className="text-center text-muted">
          Or{" "}
          <Link to="/signin" className="text-primary text-decoration-none">
            login, if already have an account
          </Link>
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-2">
            <div className="col">
              <label className="form-label">First Name *</label>
              <input
                type="text"
                className={`form-control ${
                  errors.firstName ? "is-invalid" : ""
                }`}
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Shrishma"
              />
              <div className="invalid-feedback">{errors.firstName}</div>
            </div>
            <div className="col">
              <label className="form-label">Last Name *</label>
              <input
                type="text"
                className={`form-control ${
                  errors.lastName ? "is-invalid" : ""
                }`}
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Poudel"
              />
              <div className="invalid-feedback">{errors.lastName}</div>
            </div>
          </div>

          <div className="mt-3">
            <label className="form-label">Email *</label>
            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email@example.com"
            />
            <div className="invalid-feedback">{errors.email}</div>
          </div>

          <div className="mt-3">
            <label className="form-label">Password *</label>
            <input
              type="password"
              className={`form-control ${
                errors.password ? "is-invalid" : ""
              }`}
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
            <div className="invalid-feedback">{errors.password}</div>
          </div>

          <div className="mt-3">
            <label className="form-label">Confirm Password *</label>
            <input
              type="password"
              className={`form-control ${
                errors.confirmPassword ? "is-invalid" : ""
              }`}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            <div className="invalid-feedback">{errors.confirmPassword}</div>
          </div>

          <p className="small mt-3 text-muted">
            By registering, you agree to our{" "}
            <Link to="/terms" className="text-primary">
              terms of service
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="text-primary">
              privacy policy
            </Link>
            .
          </p>

          <button type="submit" className="btn btn-primary w-100">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
