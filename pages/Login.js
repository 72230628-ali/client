import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import "../styles/Login.css";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const navigate = useNavigate();  

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.email === "" || form.password === "") {
      setError("Please fill all fields.");
      return;
    }

    alert("Login successfully");
    navigate("/admin");
    setForm({ email: "", password: "" });
    setError("");
  };

  return (
    <section className="login">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p className="login-sub">Login to access your MenStyle account</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-row">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="login-row">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Your password"
              required
            />
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-btn">Login</button>
        </form>

        <p className="login-footer">
          Don’t have an account? <div>Create one!</div>
        </p>
      </div>
    </section>
  );
}

export default Login;
