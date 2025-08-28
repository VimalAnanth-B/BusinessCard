  import React , { useEffect, useState } from "react";
  import axios from "axios";
import { useNavigate } from "react-router-dom";
import './login.css';
  
  function Login({setIsLoggedIn,setRole}) {
    const [empId, setEmpId] = useState("");
  const [passwordHash, setPasswordHash] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const navigate = useNavigate();

  
   const handleLogin=async(e)=>{
    e.preventDefault();

    try{
      const response=await axios.post("http://localhost:8080/api/v1/login", {
        empId,
        passwordHash,
      });
      const message=response.data;
      setAlertMessage(message);
      console.log("Backend says:",message);

      if(message.includes("Admin")){
        setIsLoggedIn(true);
        setRole("admin");
        localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "admin");
      localStorage.setItem("empId", empId);
         setTimeout(() => {
        navigate("/admin", { state: { empId } }); 
      }, 1500);
      }
      else if(message.includes("employee")){
        setIsLoggedIn(true);
        setRole("employee");
         localStorage.setItem("isLoggedIn", "true");
         localStorage.setItem("role", "employee")
         setTimeout(() => {
        navigate("/employee", { state: { empId } });
      }, 1500);
      }
      else{
        setAlertMessage("Invalid credentials!");
      }
    }catch(err){
      console.error("Login failed:",err);
      setAlertMessage("Something went wrong while logging in!");
    }
   };
   

  //   if (username === "admin" && password === "admin1234") {
  //     setIsLoggedIn(true);
  //     setRole("admin");
  //     localStorage.setItem("isLoggedIn", "true");   // ✅ Save immediately
  // localStorage.setItem("role", "admin"); 
  //     navigate("/admin"); 
  //     console.log("admin_login");
  //       console.log(localStorage.getItem("role"));
  //   } else if(username === "employee" && password==="employee1234"){
  //     setIsLoggedIn(true);
  //     setRole("employee");
  //     localStorage.setItem("isLoggedIn", "true");   // ✅ Save immediately
  // localStorage.setItem("role", "employee"); 
  //     navigate("/employee"); 
  //     console.log("employee_login");
  //     console.log(localStorage.getItem("role")); 
  //   }
  //   else {
  //     alert("Invalid credentials!");
  //   }
  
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
        <input className="login-input" type="text" placeholder="Enter your ID" value={empId} onChange={(e) => setEmpId(e.target.value)} required/>

        {/* Password */}
        <label className="login-label">Password</label>
        <input
          className="login-input"
          type="password"
          placeholder="**********"
          value={passwordHash}
            onChange={(e) => setPasswordHash(e.target.value)}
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

    {alertMessage && (
        <div className="alert-overlay">
          <div className="alert-box">
            <p>{alertMessage}</p>
            <button onClick={() => setAlertMessage("")}>OK</button>
          </div>
        </div>
      )}
      </div>
    )
  }
  
  export default Login
  