import React, { useState } from "react";
import "./adminRequestPage.css";
import { useNavigate } from "react-router-dom";

export default function adminRequestPage() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isProfilebarOpen, setProfilebarOpen] = useState(false);
  const navigate = useNavigate();
  const empId = localStorage.getItem("empId");
  const handleLogout = () => {
    navigate("/");
  };

  // Dummy employees (replace with API data later)
  const employees = [
    {
      id: 1,
      name: "Request1",
      role: "Sysnet",
      avatar: "https://i.ibb.co/pjzNNwCM/74fabe4d-baf4-48d1-b0f0-d7f7f2b91d03.png",
    },
    {
      id: 2,
      name: "Request2",
      role: "Sysnet",
      avatar: "https://i.ibb.co/pjzNNwCM/74fabe4d-baf4-48d1-b0f0-d7f7f2b91d03.png",
    },
    {
      id: 3,
      name: "request3",
      role: "Sysnet",
      avatar: "https://i.ibb.co/pjzNNwCM/74fabe4d-baf4-48d1-b0f0-d7f7f2b91d03.png",
    },
  ];

  return (
    <div className="employee-container">
      {/* Navbar */}
      <header className="navbar">
        <div className="menu-icon" onClick={() => setSidebarOpen(true)}>
          <img style={{ width: "40px", height: "40px" }} src="https://i.ibb.co/B5x18FFT/list.png" />
        </div>
        <h2 className="page-title">Requests List</h2>
        <div className="navbar-right">
          <div className="notif-icon">
            <img src="https://i.ibb.co/vf2vXKb/notification-1.png" alt="Notifications" />
            <span className="notif-badge">2</span>
          </div>
          <img
            src="https://i.ibb.co/pjzNNwCM/74fabe4d-baf4-48d1-b0f0-d7f7f2b91d03.png"
            alt="Profile"
            className="profile-pic"
            onClick={() => setProfilebarOpen(!isProfilebarOpen)}
          />
          {isProfilebarOpen && (
            <div className="profile-dropdown">
              <p onClick={handleLogout}>Logout</p>
            </div>
          )}
        </div>
      </header>

      {/* Sidebar */}
      {!isSidebarOpen ? (
         <aside className="sidebar">
        {/* <div className="sidebar-icon">
          {/* <img src="https://i.ibb.co/JjJRFhGq/settings.png" alt="Dashboard"/> */}
          {/* <img src="https://i.ibb.co/RtbZH8R/dashboard.png" alt="Dashboard" onClick={()=>navigate("/employee")}/>
        </div> */} 
        <div className="sidebar-icon">
          <img src="https://i.ibb.co/Zz1XnjJh/form.png" alt="Requests" onClick={()=>navigate("/adminRequestPage")}/>
        </div>
         <div className="sidebar-icon">
          <img src="https://i.ibb.co/Ld5x0f64/add-user.png" alt="Create Employee" onClick={()=> navigate("/adminCreateEmployee")}/>
        </div>
        <div className="sidebar-icon">
          <img src="https://i.ibb.co/fV42ghXt/enterprise.png" alt="Create Company" onClick={()=> navigate("/adminCreateCompany")}/>
        </div>
         <div className="sidebar-icon">
          <img src="https://i.ibb.co/bMwGt2L9/contact-list.png" alt="EmployeeList" onClick={()=> navigate("/adminEmployeeList")}/>
        </div>
        <div className="sidebar-icon">
          <img src="https://i.ibb.co/fznvCdV7/building.png" alt="CompanyList" onClick={()=> navigate("/adminCompanyList")}/>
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
      ) : (
        <aside className={`sidebar-drawer ${isSidebarOpen ? "open" : ""}`}>
          <button className="close-btn" onClick={() => setSidebarOpen(false)}>✖</button>
          <div className="sidebar-item" onClick={() => navigate("/employee")}>
            <img src="https://i.ibb.co/RtbZH8R/dashboard.png" alt="Dashboard" />
            <span>Dashboard</span>
          </div>
          <div className="sidebar-item" onClick={() => navigate("/EmployeeRequestPage")}>
            <img src="https://i.ibb.co/Zz1XnjJh/form.png" alt="Requests" />
            <span>Requests</span>
          </div>
          <div className="sidebar-item">
            <img src="https://i.ibb.co/gFbZwQfC/setting.png" alt="Settings" />
            <span>Settings</span>
          </div>
        </aside>
      )}

      {/* Employee List */}
      <main className="employee-list">
        {employees.map((emp, index) => (
          <div key={emp.id} className="employee-card">
            <span className="emp-index">{index + 1}.</span>
            <img src={emp.avatar} alt={emp.name} className="emp-avatar" />
            <div className="emp-info">
              <h3>Name : {emp.name}</h3>
              <p>Role : {emp.role}</p>
            </div>
            <div className="emp-actions">
              <button className="btn-view">request date: 00/00/0000</button>
              <button className="btn-edit">employee name: john</button>
              
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
