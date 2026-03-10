// src/pages/Register.jsx
import React, { useState } from "react";
import API from "../api.js";
import { Link } from "react-router-dom";

const Register = ({ onRegistered }) => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await API.post("/auth/register", form);
      onRegistered(data.token);
    } catch (err) {
      setError(err.response?.data?.message || "Server error");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "80vh",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "linear-gradient(145deg, rgba(10, 17, 40, 0.95), rgba(15, 25, 55, 0.85))",
          borderRadius: 28,
          padding: "40px 36px",
          border: "1px solid rgba(100, 120, 180, 0.15)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4), 0 0 60px rgba(0, 255, 136, 0.05)",
          maxWidth: 420,
          width: "100%",
          animation: "cardFloat 0.5s ease both",
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 20,
              background: "linear-gradient(135deg, #00ff88, #00d4ff)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              boxShadow: "0 0 30px rgba(0, 255, 136, 0.3)",
              marginBottom: 16,
            }}
          >
            {"\uD83D\uDCAA"}
          </div>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#f0f4ff", margin: 0 }}>
            Join FitAI
          </h2>
          <p style={{ fontSize: 14, color: "#94a3b8", marginTop: 6 }}>
            Create your account to start training with AI
          </p>
        </div>

        {error && <p className="error-text">{error}</p>}

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label className="form-label">Name</label>
            <input
              className="form-input"
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="Your name"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className="form-input"
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-input"
              name="password"
              type="password"
              value={form.password}
              onChange={onChange}
              placeholder="Create a strong password"
              required
            />
          </div>
          <button className="btn-primary" type="submit" style={{ width: "100%", marginTop: 8 }}>
            {"\u26A1"} Create Account
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: "#94a3b8" }}>
          Already have an account?{" "}
          <Link className="btn-link" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
