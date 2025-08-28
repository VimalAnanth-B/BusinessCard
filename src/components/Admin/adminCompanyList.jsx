import React, { useState, useEffect } from "react";
import "./adminCompanyList.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AdminCompanyList() {
 
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isProfilebarOpen, setProfilebarOpen] = useState(false);
  const empId = localStorage.getItem("empId");
  // modal states
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const navigate = useNavigate();
  const API_URL = "http://localhost:8080/api/v1";
  
 const [companies, setCompanies] = useState([]);
  // ✅ Fetch companies
  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await axios.get(`${API_URL}/getcomp`);
      setCompanies(response.data);
    } catch (err) {
      console.error("Error fetching companies:", err);
    }
  };

  const handleLogout = () => {
    navigate("/");
  };

    // ✅ View company (open modal)
  const handleView = (cmpId) => {
    const company = companies.find((c) => c.cmpId === cmpId);
    if (company) {
      setSelectedCompany(company);
      setIsViewOpen(true);
    }
  };

  // ✅ Edit company (open modal)
  const handleEdit = (cmpId) => {
    const company = companies.find((c) => c.cmpId === cmpId);
    if (company) {
      setSelectedCompany({ ...company }); // clone to avoid direct mutation
      setIsEditOpen(true);
    }
  };


  const handleEditSave = async () => {
    try {
      await axios.put(`${API_URL}/updatecomp/${selectedCompany.cmpId}`, selectedCompany);
      alert("Company updated successfully!");
      setIsEditOpen(false);
      fetchCompanies();
    } catch (err) {
      console.error("Error updating company:", err);
      alert("Failed to update company");
    }
  };

  // ✅ Delete company
  const handleDelete = async (cmpId) => {
    if (window.confirm("Are you sure you want to delete this company?")) {
      try {
        await axios.delete(`${API_URL}/deletecomp/${cmpId}`);
        alert("Company deleted successfully!");
        fetchCompanies();
      } catch (err) {
        console.error("Error deleting company:", err);
        alert("Failed to delete company.");
      }
    }
  };

  return (
    <div className="employee-container">
      {/* Navbar */}
      <header className="navbar">
        <div className="menu-icon" onClick={() => setSidebarOpen(true)}>
          <img style={{ width: "40px", height: "40px" }} src="https://i.ibb.co/B5x18FFT/list.png" />
        </div>
        <h2 className="page-title">Company List</h2>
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
          <div className="sidebar-icon">
            <img src="https://i.ibb.co/Zz1XnjJh/form.png" alt="Requests" onClick={() => navigate("/adminRequestPage")} />
          </div>
          <div className="sidebar-icon">
            <img src="https://i.ibb.co/Ld5x0f64/add-user.png" alt="Create Employee" onClick={() => navigate("/adminCreateEmployee")} />
          </div>
          <div className="sidebar-icon">
            <img src="https://i.ibb.co/fV42ghXt/enterprise.png" alt="Create Company" onClick={() => navigate("/adminCreateCompany")} />
          </div>
          <div className="sidebar-icon">
            <img src="https://i.ibb.co/bMwGt2L9/contact-list.png" alt="EmployeeList" onClick={() => navigate("/adminEmployeeList")} />
          </div>
          <div className="sidebar-icon">
            <img src="https://i.ibb.co/fznvCdV7/building.png" alt="CompanyList" onClick={() => navigate("/adminCompanyList")} />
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
        </aside>
      )}

      {/* Company List */}
      <main className="employee-list">
        {companies.map((comp, index) => (
          <div key={comp.cmpId} className="employee-card">
            <span className="emp-index">{index + 1}.</span>
            <img src={comp.logo || "https://i.ibb.co/pjzNNwCM/74fabe4d-baf4-48d1-b0f0-d7f7f2b91d03.png"} alt={comp.cmpName} className="emp-avatar" />
            <div className="emp-info">
              <h3>Name: {comp.cmpName}</h3>
              <p>Email: {comp.email}</p>
              <p>Location: {comp.location}</p>
            </div>
            <div className="emp-actions">
              <button className="btn-view" onClick={() => handleView(comp.cmpId)}>View</button>
              <button className="btn-edit" onClick={() => handleEdit(comp.cmpId)}>Edit</button>
              <button className="btn-delete" onClick={() => handleDelete(comp.cmpId)}>Delete</button>
            </div>
          </div>
        ))}
      </main>


      {/* View Modal */}
{isViewOpen && selectedCompany && (
  <div className="modal">
    <div className="modal-content-view">
      <h2>Company Details</h2>

      {/* Company Logo */}
      <div className="company-logo">
        <img
          src={selectedCompany.logo || "https://i.ibb.co/pjzNNwCM/74fabe4d-baf4-48d1-b0f0-d7f7f2b91d03.png"}
          alt={selectedCompany.cmpName}
        />
      </div>

      <p><strong>Name:</strong> {selectedCompany.cmpName}</p>
      <p><strong>Email:</strong> {selectedCompany.email}</p>
      <p><strong>Location:</strong> {selectedCompany.location}</p>
      <p><strong>Website:</strong> {selectedCompany.website}</p>

      <button  onClick={() => setIsViewOpen(false)}>Close</button>
    </div>
  </div>
)}


      {/* ✅ Edit Modal */}
      {isEditOpen && selectedCompany && (
        <div className="modal">
          <div className="modal-content-edit">
            <h2>Edit Company</h2>
            <input type="text" value={selectedCompany.cmpName} onChange={(e) => setSelectedCompany({ ...selectedCompany, cmpName: e.target.value })} placeholder="Name" />
            <input type="text" value={selectedCompany.address} onChange={(e) => setSelectedCompany({ ...selectedCompany, address: e.target.value })} placeholder="Address" />
            <input type="text" value={selectedCompany.contactNo} onChange={(e) => setSelectedCompany({ ...selectedCompany, contactNo: e.target.value })} placeholder="Contact No" />
            <input type="text" value={selectedCompany.email} onChange={(e) => setSelectedCompany({ ...selectedCompany, email: e.target.value })} placeholder="Email" />
            <input type="text" value={selectedCompany.website} onChange={(e) => setSelectedCompany({ ...selectedCompany, website: e.target.value })} placeholder="Website" />
            <input type="text" value={selectedCompany.location} onChange={(e) => setSelectedCompany({ ...selectedCompany, location: e.target.value })} placeholder="Location" />
            <input type="text" value={selectedCompany.logo} onChange={(e) => setSelectedCompany({ ...selectedCompany, logo: e.target.value })} placeholder="Logo URL" />
            
            <button onClick={handleEditSave}>Save</button>
            <button onClick={() => setIsEditOpen(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
