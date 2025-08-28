import React, { useEffect, useState } from "react";
import "./adminEmployeeList.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function adminEmployeeList() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isProfilebarOpen, setProfilebarOpen] = useState(false);
  const navigate = useNavigate();
  const [employee, setEmployee] = useState([]);  
  const [editEmployee, setEditEmployee] = useState(null);
 const [selectedEmployee, setSelectedEmployee] = useState(null);
  const handleLogout = () => {
    navigate("/");
  };
  const empId = localStorage.getItem("empId");


const employeeList = async () => {
  try {
    console.log("call");
    const response = await axios.get("http://localhost:8080/api/v1/getemp");

    // set state
    setEmployee(response.data);

    // loop through employees and log only name + role
    response.data.forEach(emp => {
      console.log(`Name: ${emp.empName}, Role: ${emp.role?.roleName || emp.loginAs}`);
    });
  } catch (err) {
    console.error("Failed to fetch employees", err);
  }
};

useEffect(() => {
  employeeList();
}, []);


// delete function
const handleDelete = async (empId) => {
  try {
    const confirmDelete = window.confirm("Are you sure you want to delete this employee?");
    if (!confirmDelete) return;

    const response = await axios.delete(`http://localhost:8080/api/v1/delete/${empId}`);
    alert(response.data);

    // refresh list after delete
    setEmployee(employee.filter(emp => emp.empId !== empId));
  } catch (err) {
    console.error("Error deleting employee:", err);
    alert("Failed to delete employee");
  }
};

const handleUpdate = async (e) => {
  e.preventDefault();

  try {
    const payload = {
      empId: editEmployee.empId,   // comes from EmployeeDetails
      dob: editEmployee.employeeDetails?.dob || "",
      address: editEmployee.employeeDetails?.address || "",
      phoneNo: editEmployee.employeeDetails?.phoneNo || "",
      email: editEmployee.employeeDetails?.email || "",
      bloodGroup: editEmployee.employeeDetails?.bloodGroup || "",
      empAchievements: (editEmployee.employeeDetails?.empAchievements || []).map(a => ({
        achId: a.achId || null, 
        achievements: a.achievements,
        achImage: a.achImage || ""
      })),
      employee: {
        empId: editEmployee.empId,
        empName: editEmployee.empName,
        profileImage: editEmployee.profileImage,
        loginAs: editEmployee.loginAs
      }
    };

    console.log("Sending payload:", payload);
    await axios.put("http://localhost:8080/api/v1/update", payload);

    alert("Employee updated successfully");
    employeeList();
    setEditEmployee(null);
  } catch (err) {
    console.error("Error updating employee:", err);
    alert("Failed to update employee");
  }
};




  // Dummy employees (replace with API data later)
  // const employees = [
  //   {
  //     id: 1,
  //     name: "Doss",
  //     role: "Admin",
  //     avatar: "https://i.ibb.co/pjzNNwCM/74fabe4d-baf4-48d1-b0f0-d7f7f2b91d03.png",
  //   },
  //   {
  //     id: 2,
  //     name: "Sarah",
  //     role: "Java Developer",
  //     avatar: "https://i.ibb.co/pjzNNwCM/74fabe4d-baf4-48d1-b0f0-d7f7f2b91d03.png",
  //   },
  //   {
  //     id: 3,
  //     name: "John",
  //     role: "UI/UX Designer",
  //     avatar: "https://i.ibb.co/pjzNNwCM/74fabe4d-baf4-48d1-b0f0-d7f7f2b91d03.png",
  //   },
  // ];

  return (
    <div className="employee-container">
      {/* Navbar */}
      <header className="navbar">
        <div className="menu-icon" onClick={() => setSidebarOpen(true)}>
          <img style={{ width: "40px", height: "40px" }} src="https://i.ibb.co/B5x18FFT/list.png" />
        </div>
        <h2 className="page-title">Employee List</h2>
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
  {employee.length > 0 ? (
    employee.map((emp, index) => (
      <div key={emp.empId} className="employee-card">
        <span className="emp-index">{index + 1}.</span>

        {/* Employee Profile Image */}
        <img
          src={emp.profileImage}
          alt={emp.empName}
          className="emp-avatar"
        />

        {/* Info */}
        <div className="emp-info">
          <h3>Name: {emp.empName}</h3>
          <p>Role: {emp.role?.roleName || emp.loginAs}</p>
        </div>

        {/* Actions */}
        <div className="emp-actions">
            <button
                  className="btn-view"
                  onClick={() => setSelectedEmployee(emp)} // 👈 show container
                >
                  View
                </button>
         <button
  className="btn-edit"
 onClick={() =>
  setEditEmployee({
    ...emp,
    employeeDetails: {
      email: emp.employeeDetails?.email || "",
      phoneNo: emp.employeeDetails?.phoneNo || "",
      dob: emp.employeeDetails?.dob || "",
      bloodGroup: emp.employeeDetails?.bloodGroup || "",
      address: emp.employeeDetails?.address || "",
      empAchievements: emp.employeeDetails?.empAchievements || []
    },
    role: emp.role || { roleName: "" },
    company: emp.company || { cmpId: "", cmpName: "", address: "", contactNo: "", email: "" }
  })
}
>
  Edit
</button>


         <button className="btn-delete" onClick={() => handleDelete(emp.empId)}>
  Delete
</button>

        </div>
      </div>
    ))
  ) : (
    <p>No employees found</p>
  )}
</main>

 {/* 👇 Separate Container (Modal) */}
      {selectedEmployee && (
        <div className="employee-modal">
          <div className="employee-modal-content">
            <button
              className="close-btn"
              onClick={() => setSelectedEmployee(null)}
            >
              ✖
            </button>
            <img
              src={selectedEmployee.profileImage}
              alt={selectedEmployee.empName}
              className="modal-avatar"
            />
            <h2>{selectedEmployee.empName}</h2>
            <p><b>Emp ID:</b> {selectedEmployee.empId}</p>
            <p><b>Role:</b> {selectedEmployee.role?.roleName || selectedEmployee.loginAs}</p>
            <p><b>Email:</b> {selectedEmployee.employeeDetails?.email}</p>
            <p><b>Phone:</b> {selectedEmployee.employeeDetails?.phoneNo}</p>
            <p><b>DOB:</b> {selectedEmployee.employeeDetails?.dob}</p>
            <p><b>Blood Group:</b> {selectedEmployee.employeeDetails?.bloodGroup}</p>
            <p><b>Address:</b> {selectedEmployee.employeeDetails?.address}</p>
            <hr />
            <h3>Company Info</h3>
            <p><b>Company ID:</b> {selectedEmployee.company?.cmpId}</p>
            <p><b>Company Name:</b> {selectedEmployee.company?.cmpName}</p>
          </div>
        </div>
      )}
{/* EDIT MODAL */}
{editEmployee && (
  <div className="employee-modal">
    <div className="employee-modal-content">
      <button className="close-btn" onClick={() => setEditEmployee(null)}>✖</button>
      <h2>Edit Employee</h2>

      <form onSubmit={handleUpdate}>
        {/* Name */}
        <input
          type="text"
          value={editEmployee.empName || ""}
          onChange={(e) => setEditEmployee({ ...editEmployee, empName: e.target.value })}
          placeholder="Employee Name"
          required
        />

        {/* Profile Image */}
        <input
          type="text"
          value={editEmployee.profileImage || ""}
          onChange={(e) => setEditEmployee({ ...editEmployee, profileImage: e.target.value })}
          placeholder="Profile Image URL"
        />

        {/* LoginAs */}
        <input
          type="text"
          value={editEmployee.loginAs || ""}
          onChange={(e) => setEditEmployee({ ...editEmployee, loginAs: e.target.value })}
          placeholder="Login As (Role)"
        />

        {/* Email */}
        <input
          type="email"
          value={editEmployee.employeeDetails?.email || ""}
          onChange={(e) =>
            setEditEmployee({
              ...editEmployee,
              employeeDetails: { ...editEmployee.employeeDetails, email: e.target.value }
            })
          }
          placeholder="Email"
        />

        {/* Phone */}
        <input
          type="text"
          value={editEmployee.employeeDetails?.phoneNo || ""}
          onChange={(e) =>
            setEditEmployee({
              ...editEmployee,
              employeeDetails: { ...editEmployee.employeeDetails, phoneNo: e.target.value }
            })
          }
          placeholder="Phone"
        />

        {/* DOB */}
        <input
          type="date"
          value={editEmployee.employeeDetails?.dob || ""}
          onChange={(e) =>
            setEditEmployee({
              ...editEmployee,
              employeeDetails: { ...editEmployee.employeeDetails, dob: e.target.value }
            })
          }
        />

        {/* Blood Group */}
        <input
          type="text"
          value={editEmployee.employeeDetails?.bloodGroup || ""}
          onChange={(e) =>
            setEditEmployee({
              ...editEmployee,
              employeeDetails: { ...editEmployee.employeeDetails, bloodGroup: e.target.value }
            })
          }
          placeholder="Blood Group"
        />

        {/* Address */}
        <textarea
          value={editEmployee.employeeDetails?.address || ""}
          onChange={(e) =>
            setEditEmployee({
              ...editEmployee,
              employeeDetails: { ...editEmployee.employeeDetails, address: e.target.value }
            })
          }
          placeholder="Address"
        />

        {/* Company Name */}
        <input
          type="text"
          value={editEmployee.company?.cmpName || ""}
          onChange={(e) =>
            setEditEmployee({
              ...editEmployee,
              company: { ...editEmployee.company, cmpName: e.target.value }
            })
          }
          placeholder="Company Name"
        />

        {/* Role Name */}
        <input
          type="text"
          value={editEmployee.role?.roleName || ""}
          onChange={(e) =>
            setEditEmployee({
              ...editEmployee,
              role: { ...editEmployee.role, roleName: e.target.value }
            })
          }
          placeholder="Role Name"
        />

        {/* Achievements */}
        <textarea
  value={editEmployee.employeeDetails.empAchievements.map(a => a.achievements).join(", ")}
  onChange={(e) =>
    setEditEmployee({
      ...editEmployee,
      employeeDetails: {
        ...editEmployee.employeeDetails,
        empAchievements: e.target.value
          .split(",")
          .map((ach, idx) => ({
            achId: editEmployee.employeeDetails.empAchievements.achId,  // keep empId as achId
            achievements: ach.trim(),
            achImage: ""                // you may add upload later
          }))
      }
    })
  }
/>


        <button type="submit" className="btn-save">Save</button>
      </form>
    </div>
  </div>
)}


    </div>
  );
}
