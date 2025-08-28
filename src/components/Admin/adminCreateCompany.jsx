import React, { useState } from "react";
import "./adminProfile.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AdminCreateCompany() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isProfilebarOpen, setProfilebarOpen] = useState(false);
  const empId = localStorage.getItem("empId");
  const navigate = useNavigate();
  const API_URL = "http://localhost:8080/api/v1";

  // ✅ Company form state
  const [companyData, setCompanyData] = useState({
    cmpName: "",
    cmpId: "",
    industry: "",
    location: "",
    description: "",
    email: "",
    website: "",
    contactNo: "",
    logo: "",
    achievements: [] // new field
  });

  const [achievementInput, setAchievementInput] = useState("");

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/addcomp`, companyData);
      alert("Company created successfully!");
      navigate("/adminCompanyList"); // Redirect to company list
    } catch (err) {
      console.error("Error creating company:", err);
      alert("Failed to create company");
    }
  };

  // ✅ Add achievement
  const addAchievement = () => {
    if (achievementInput.trim() !== "") {
      setCompanyData({
        ...companyData,
        achievements: [...companyData.achievements, achievementInput.trim()]
      });
      setAchievementInput("");
    }
  };

  // ✅ Remove achievement
  const removeAchievement = (index) => {
    const newAchievements = [...companyData.achievements];
    newAchievements.splice(index, 1);
    setCompanyData({ ...companyData, achievements: newAchievements });
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="admin-container">
      {/* Navbar */}
      <header className="navbar">
        <div className="menu-icon" onClick={() => setSidebarOpen(!isSidebarOpen)}>
          <img style={{ width: "40px", height: "40px" }} src="https://i.ibb.co/B5x18FFT/list.png" alt="Menu" />
        </div>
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
      <aside className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        <div className="sidebar-icon" onClick={() => navigate("/adminRequestPage")}>
          <img src="https://i.ibb.co/Zz1XnjJh/form.png" alt="Requests" />
        </div>
        <div className="sidebar-icon" onClick={() => navigate("/adminCreateEmployee")}>
          <img src="https://i.ibb.co/Ld5x0f64/add-user.png" alt="Create Employee" />
        </div>
        <div className="sidebar-icon" onClick={() => navigate("/adminCreateCompany")}>
          <img src="https://i.ibb.co/fV42ghXt/enterprise.png" alt="Create Company" />
        </div>
        <div className="sidebar-icon" onClick={() => navigate("/adminEmployeeList")}>
          <img src="https://i.ibb.co/bMwGt2L9/contact-list.png" alt="EmployeeList" />
        </div>
        <div className="sidebar-icon" onClick={() => navigate("/adminCompanyList")}>
          <img src="https://i.ibb.co/fznvCdV7/building.png" alt="CompanyList" />
        </div>
         <div className="sidebar-icon" style={{marginTop:'80px'}}>
          <img src="https://i.ibb.co/vFwcXTz/share-1.png" alt="share" onClick={()=> navigate("/businessCard", { state: { empId } })}/>
        </div>
      </aside>

      {/* Main Content */}
      <main className="profile-section">
        <h2>Create Company</h2>
        <form className="form-container" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Company Name"
            value={companyData.cmpName}
            onChange={(e) => setCompanyData({ ...companyData, cmpName: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Company ID"
            value={companyData.cmpId}
            onChange={(e) => setCompanyData({ ...companyData, cmpId: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Location"
            value={companyData.location}
            onChange={(e) => setCompanyData({ ...companyData, location: e.target.value })}
          />
          <input
            type="text"
            placeholder="Email"
            value={companyData.email}
            onChange={(e) => setCompanyData({ ...companyData, email: e.target.value })}
          />
          <input
            type="text"
            placeholder="Website"
            value={companyData.website}
            onChange={(e) => setCompanyData({ ...companyData, website: e.target.value })}
          />
          <input
            type="text"
            placeholder="Contact No"
            value={companyData.contactNo}
            onChange={(e) => setCompanyData({ ...companyData, contactNo: e.target.value })}
          />
          <input
            type="text"
            placeholder="Logo URL"
            value={companyData.logo}
            onChange={(e) => setCompanyData({ ...companyData, logo: e.target.value })}
          />

          {/* Achievements */}
          <div className="achievements-section">
            <h4>Achievements</h4>
            <div className="achievement-input">
              <input
                type="text"
                placeholder="Add Achievement"
                value={achievementInput}
                onChange={(e) => setAchievementInput(e.target.value)}
              />
              <button type="button" onClick={addAchievement}>Add</button>
            </div>
            <ul className="achievement-list">
              {companyData.achievements.map((ach, index) => (
                <li key={index}>
                  {ach} <span onClick={() => removeAchievement(index)} style={{ cursor: "pointer", color: "red" }}>✖</span>
                </li>
              ))}
            </ul>
          </div>

          <button type="submit">Save Company</button>
        </form>
      </main>
    </div>
  );
}
