import React from 'react'
import { useNavigate } from 'react-router-dom';
import "./employeeRequestPage.css";
import { useState } from 'react';

function employeeRequestPage() {
const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isProfilebarOpen, setProfilebarOpen] = useState(false);
  const empId = localStorage.getItem("empId");
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="employee-request-container">
      {/* Top Navbar */}
      <header className="navbar">
        <div className="menu-icon" onClick={() => setSidebarOpen(true)}>
          <img
            style={{ width: "40px", height: "40px" }}
            src="https://i.ibb.co/B5x18FFT/list.png"
            alt="menu"
          />
        </div>
        <div className="navbar-right">
          <div className="notif-icon">
            <img
              src="https://i.ibb.co/vf2vXKb/notification-1.png"
              alt="Notifications"
            />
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
          <div className="sidebar-icon">
            <img src="https://i.ibb.co/RtbZH8R/dashboard.png" alt="Dashboard" onClick={()=>navigate("/employee")}/>
          </div>
          <div className="sidebar-icon">
            <img src="https://i.ibb.co/Zz1XnjJh/form.png" alt="Requests" />
          </div>
          <div className="sidebar-icon">
            <img src="https://i.ibb.co/JjJRFhGq/settings.png" alt="Customization" />
          </div>
          <div className="sidebar-icon">
            <img src="https://i.ibb.co/gFbZwQfC/setting.png" alt="Settings" />
          </div>
          <div className="sidebar-icon">
            <img src="https://i.ibb.co/vf2vXKb/notification-1.png" alt="Notifications" />
          </div>
           <div className="sidebar-icon" style={{marginTop:'80px'}}>
          <img src="https://i.ibb.co/vFwcXTz/share-1.png" alt="share" onClick={()=> navigate("/businessCard", { state: { empId } })}/>
        </div>
        </aside>
      ) : (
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
            <img src="https://i.ibb.co/JjJRFhGq/settings.png" alt="Customization" />
            <span>Customization</span>
          </div>
          <div className="sidebar-item">
            <img src="https://i.ibb.co/gFbZwQfC/setting.png" alt="Settings" />
            <span>Settings</span>
          </div>
          <div className="sidebar-item">
            <img src="https://i.ibb.co/vf2vXKb/notification-1.png" alt="Notifications" />
            <span>Notifications</span>
          </div>
        </aside>
      )}

      {/* Employee Request Main Section */}
      <main className="request-section">
        <div className="request-header">
          <h2>Employee Request Page</h2>
        </div>

        <div className="form-group">
          <label>Subject:</label>
          <input type="text" className="subject-input" placeholder="Enter subject" />
        </div>

        <div className="form-group">
          <label>Message:</label>
          <textarea
            className="message-box"
            placeholder="Type your message here..."
          ></textarea>
        </div>

        <button className="send-btn">Send</button>
      </main>
    </div>
  );
}

export default employeeRequestPage