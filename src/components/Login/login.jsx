  import React , { useState } from "react";
import { useNavigate } from "react-router-dom";
import './login.css';
  
  function login({setIsLoggedIn}) {
    const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    
    if (username === "admin" && password === "1234") {
      setIsLoggedIn(true);
      navigate("/admin"); 
    } else {
      alert("Invalid credentials!");
    }
  };
    return (
      <div>
        <div className="login-container">
      {/* Background overlay */}
      <div className="login-background"></div>

      {/* Logo / Header Image */}
      <div className="login-logo"></div>

      {/* Main card */}
      <div className="login-card">
        <h2 className="login-headline">Together We can make I.T</h2>

        {/* Email */}
        <form onSubmit={handleLogin}>
        <label className="login-label">ID</label>
        <input className="login-input" type="text" placeholder="Enter your ID" value={username} onChange={(e) => setUsername(e.target.value)} required/>

        {/* Password */}
        <label className="login-label">Password</label>
        <input
          className="login-input"
          type="password"
          placeholder="**********"
          value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
        />

        {/* Remember & Forgot */}
        <div className="login-remember">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <a href="#" className="forgot-link">
            Forgot password?
          </a>
        </div>

        {/* Button */}
        <button className="login-button">Login</button>
        </form>
        {/* Bottom images */}
        <div className="login-images">
          <div className="img img1"></div>
        </div>
      </div>
    </div>
      </div>
    )
  }
  
  export default login
  