import React, { useState } from "react";
import axios from "axios";
import "./Signup.css";

/*
function Signup({ goToLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [error, setError] = useState("");

    const handleSignup = () => {
        setError("");
        if (!username || !password || !confirm) {
            setError("All fields are required.");
            return;
        }
        if (password !== confirm) {
            setError("Passwords do not match.");
            return;
        }

        axios
            .post("http://localhost:8080/api/auth/signup", {
                username,
                password,
            })
            .then(() => {
                alert("Signup successful. Please login.");
                goToLogin();
            })
            .catch(() => {
                setError("Signup failed. Try a different username.");
            });
    };

    return (
        <div className="signup-page">
            <div className="signup-card">
                <div className="signup-header">
                    <h2>Create your account</h2>
                    <p>Join now and keep your tasks organized with a fresh new workspace.</p>
                </div>
                {error && <div className="signup-error">{error}</div>}
                <input
                    className="signup-input"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Username"
                />
                <div className="password-field">
                    <input
                        className="signup-input"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                    />
                    <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(prev => !prev)}
                    >
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>
                <div className="password-field">
                    <input
                        className="signup-input"
                        type={showConfirm ? "text" : "password"}
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        placeholder="Confirm password"
                    />
                    <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowConfirm(prev => !prev)}
                    >
                        {showConfirm ? "Hide" : "Show"}
                    </button>
                </div>
                <button className="signup-button" onClick={handleSignup}>Sign Up</button>
                <div className="signup-footer">
                    <span>Already have an account?</span>
                    <button type="button" className="signup-link" onClick={goToLogin}>Login</button>
                </div>
            </div>
        </div>
    );
}
   
*/

function Signup({ goToLogin }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async () => {
    setError("");
    if (!username || !email || !password || !confirm) {
      setError("All fields are required.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    try {
      await axios.post("http://localhost:8080/api/auth/signup", {
        username,
        email,
        password,
      });

      alert("Signup successful. Please login.");
      goToLogin();
    } catch (error) {
      setError("Signup failed. Try a different username or email.");
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <div className="signup-header">
          <h2>Create your account</h2>
          <p>Join now and keep your tasks organized with a fresh new workspace.</p>
        </div>
        {error && <div className="signup-error">{error}</div>}
        <input
          className="signup-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />
        <input
          className="signup-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <div className="password-field">
          <input
            className="signup-input"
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
        <div className="password-field">
          <input
            className="signup-input"
            type={showConfirm ? "text" : "password"}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Confirm password"
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowConfirm((prev) => !prev)}
          >
            {showConfirm ? "Hide" : "Show"}
          </button>
        </div>
        <button className="signup-button" onClick={handleSignup}>
          Sign Up
        </button>
        <div className="signup-footer">
          <span>Already have an account?</span>
          <button type="button" className="signup-link" onClick={goToLogin}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Signup;
