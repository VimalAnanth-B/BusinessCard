import React, { useEffect, useState } from "react";
import "./adminProfile.css"; 
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function adminProfile() {

  const[isSidebarOpen,setSidebarOpen]=useState(false);
  const[isProfilebarOpen,setProfilebarOpen]=useState(false);
  const[islogout,setlogout]=useState(false);
  const [employee, setEmployee] = useState("");

  const empId = localStorage.getItem("empId");
  const navigate=useNavigate();

  const handleLogout = () => {
    navigate("/");
  }

useEffect(()=>{
Details();
},[]);

const Details = async () => {
  try {
    console.log("Fetching employee with ID:", empId);

    const response = await axios.get(`http://localhost:8080/api/v1/getemp/${empId}`);
    console.log("API Response:", response.data);

    // store directly as object
    setEmployee(response.data);

    console.log(`Name: ${response.data.empName}, Role: ${response.data.role?.roleName || response.data.loginAs}`);
  } catch (err) {
    console.error("Failed to fetch employee", err);
  }
};

console.log("test the value:", employee);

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
          <img src={employee?.profileImage } alt="Profile" className="profile-pic" onClick={()=> setProfilebarOpen(!isProfilebarOpen)}/>
        {
          isProfilebarOpen && (
            <div className="profiledropdown" >
              <p>Welcome {employee?.empName} !</p>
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
<div className="profile-image">
 <img 
      src={employee?.profileImage || "https://i.ibb.co/pjzNNwCM/74fabe4d-baf4-48d1-b0f0-d7f7f2b91d03.png"} 
      alt={employee?.empName || "Employee"} 
      className="main-avatar"
    /> 
</div>
              

 
   
    <div className="profile-info">
      <h2>Name : {employee?.empName}</h2>
      <p><b>Employee ID:</b> {employee?.empId}</p>
      <p><b>Role:</b> {employee?.role?.roleName || employee?.loginAs}</p>

      {/* Extra details */}
      {employee?.employeeDetails ? (
        <>
          <p><b>Email:</b> {employee.employeeDetails.email || "N/A"}</p>
          <p><b>Phone:</b> {employee.employeeDetails.phoneNo || "N/A"}</p>
          <p><b>DOB:</b> {employee.employeeDetails.dob || "N/A"}</p>
          <p><b>Blood Group:</b> {employee.employeeDetails.bloodGroup || "N/A"}</p>
          <p><b>Address:</b> {employee.employeeDetails.address || "N/A"}</p>
        </>
      ) : (
        <p style={{ color: "gray" }}>No additional employee details available</p>
      )}

    
    </div>
  </div>

  {/* Achievements */}
  <div className="achievements">
  {/* Company Info */}
      {employee?.company ? (
        <>
          <hr />
          <h3>Company Info</h3>
          <p><b>Company ID:</b> {employee.company.cmpId}</p>
          <p><b>Company Name:</b> {employee.company.cmpName}</p>
        </>
      ) : (
        <p style={{ color: "gray" }}>No company assigned</p>
      )}

    <h3>Achievements:</h3>
    {employee?.employeeDetails?.empAchievements?.length > 0 ? (
      <ul>
        {employee.employeeDetails.empAchievements.map((ach) => (
          <li key={ach.achId} style={{ marginBottom: "15px" }}>
            {ach.achievements}
          </li>
          
        ))}
        
      </ul>
    ) : (
      <p style={{ color: "gray" }}>No achievements found</p>
    )}
    <br/>
  </div>
</main>


    </div>
  );
}
