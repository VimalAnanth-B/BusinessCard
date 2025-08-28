import React, { useState } from "react";
import "./employeeProfile.css"; 
import BusinessCard from "../Admin/BusinessCard";
import { useNavigate } from "react-router-dom";

export default function employeeProfile() {

  const[isSidebarOpen,setSidebarOpen]=useState(false);
  const[isProfilebarOpen,setProfilebarOpen]=useState(false);
  const[islogout,setlogout]=useState(false);
  const empId = localStorage.getItem("empId");
  const navigate=useNavigate();

  const handleLogout = () => {
    navigate("/");
  }

  return (
    <div className="admin-container">
      {/* Top Navbar */}
      <header className="navbar">
        <div className="menu-icon" onClick={()=>setSidebarOpen(true)}><img style={{width:'40px',height:'40px'}} src="https://i.ibb.co/B5x18FFT/list.png" /></div>
        <div className="navbar-right">
          <div className="notif-icon">
            <img src="https://i.ibb.co/vf2vXKb/notification-1.png" alt="Notifications"/>
            <span className="notif-badge">2</span>
          </div>
          <img src="https://i.ibb.co/pjzNNwCM/74fabe4d-baf4-48d1-b0f0-d7f7f2b91d03.png" alt="Profile" className="profile-pic" onClick={()=> setProfilebarOpen(!isProfilebarOpen)}/>
        {
          isProfilebarOpen && (
            <div className="profile-dropdown">
              <p onClick={handleLogout}>Logout</p>
              </div>
          )
        }
        </div>
      </header>
      {/* Figma Company Bar */}
<div className="company-bar">
  <button className="company">Company-1</button>
  <div className="divider"></div>
  <button className="company">Company-2</button>
  <div className="divider"></div>
  <button className="company">Company-3</button>
</div>

      {/* Sidebar */}
      {!isSidebarOpen ? (
      <aside className="sidebar">
        <div className="sidebar-icon">
          {/* <img src="https://i.ibb.co/JjJRFhGq/settings.png" alt="Dashboard"/> */}
          <img src="https://i.ibb.co/RtbZH8R/dashboard.png" alt="Dashboard" onClick={()=>navigate("/employee")}/>
        </div>
        <div className="sidebar-icon">
          <img src="https://i.ibb.co/Zz1XnjJh/form.png" alt="Requests" onClick={()=>navigate("/EmployeeRequestPage")}/>
        </div>
         <div className="sidebar-icon">
          <img src="https://i.ibb.co/JjJRFhGq/settings.png" alt="Customization"/>
        </div>
        <div className="sidebar-icon">
          <img src="https://i.ibb.co/gFbZwQfC/setting.png" alt="Settings"/>
        </div>
        <div className="sidebar-icon">
          <img src="https://i.ibb.co/vf2vXKb/notification-1.png" alt="Notifications"/>
        </div>
         <div className="sidebar-icon" style={{marginTop:'80px'}}>
          <img src="https://i.ibb.co/vFwcXTz/share-1.png" alt="share" onClick={()=> navigate("/businessCard", { state: { empId } })}/>
        </div>
        
      </aside>
):(
      <aside className={`sidebar-drawer ${isSidebarOpen ? "open" : ""}`}>
  <button className="close-btn" onClick={() => setSidebarOpen(false)}>✖</button>
  
  <div className="sidebar-item">
    <img src="https://i.ibb.co/RtbZH8R/dashboard.png" alt="Dashboard" onClick={()=>navigate("/employee")}/>
    <span onClick={()=>navigate("/employee")}>Dashboard</span>
  </div>
  <div className="sidebar-item">
    <img src="https://i.ibb.co/Zz1XnjJh/form.png" alt="Requests" onClick={()=>navigate("/EmployeeRequestPage")}/>
    <span onClick={()=>navigate("/EmployeeRequestPage")}>Requests</span>
  </div>
  <div className="sidebar-item">
    <img src="https://i.ibb.co/JjJRFhGq/settings.png" alt="Customization"/>
    <span>Customization</span>
  </div>
  <div className="sidebar-item">
    <img src="https://i.ibb.co/gFbZwQfC/setting.png" alt="Customization"/>
    <span>Settings</span>
  </div>
  <div className="sidebar-item">
    <img src="https://i.ibb.co/vf2vXKb/notification-1.png" alt="Notifications"/>
    <span>Notifications</span>
  </div>
</aside>
)}

      {/* Profile Section */}
      <main className="profile-section">
        <div className="profile-header">
          <img src="https://i.ibb.co/pjzNNwCM/74fabe4d-baf4-48d1-b0f0-d7f7f2b91d03.png" alt="Admin" className="main-avatar"/>         
<div className="profile-info">
            <h2>Name : Steve</h2>
            <p>Employee ID : EMP2520</p>
            <p>Role : Java Developer</p>
            <p>DOB : 30/06/1977</p>
            <p>Blood Group : O+ve</p>
            <p>Address : 221B Park Avenue, New York, USA</p>
          </div>
        </div>

        <div className="achievements">
          <h3>Achievements:</h3>
          <ul>
    <li style={{marginBottom:'15px'}}>Developed a scalable microservices-based Java application that reduced downtime by 30%.</li>
    <li style={{marginBottom:'15px'}}>Awarded "Best Performer of the Year" in 2023 for exceptional contributions to backend systems.</li>
    <li style={{marginBottom:'15px'}}>Automated CI/CD pipelines with Jenkins & Docker, improving deployment efficiency.</li>
    <li style={{marginBottom:'15px'}}>Contributed to open-source Java frameworks with active GitHub repositories.</li>
    <li style={{marginBottom:'15px'}}>Led a team of 5 developers in building a high-performance e-commerce backend.</li>
  </ul>
        </div>

        
      </main>
    </div>
  );
}
