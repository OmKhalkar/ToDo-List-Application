import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

function Login({ setUser, goToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8080/api/auth/login",
        { email, password }
      );

      localStorage.setItem("user", JSON.stringify(res.data));
      setUser(res.data);
      alert("Login Success ✅");

    } catch (err) {
      alert("Invalid Email or Password ❌");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h2>Welcome back</h2>
          <p>Sign in to keep your to-do list focused, calm, and in one place.</p>
        </div>
        <input
          className="login-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <div className="password-field">
          <input
            className="login-input"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        <button className="login-button" onClick={handleLogin}>
          Login
        </button>
        <div className="login-footer">
          <span>New here?</span>
          <button
            type="button"
            className="link-button"
            onClick={goToSignup}
          >
            Create account
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;