import React, { useState, useEffect } from "react";
import "./adminCreateEmployee.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AdminCreateEmployee() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isProfilebarOpen, setProfilebarOpen] = useState(false);
  const navigate = useNavigate();
  const empId = localStorage.getItem("empId");
  // 🔽 Company list
const [companies, setCompanies] = useState([]);
const [roles,setRoles]=useState([]);

  // ✅ Fetch companies from backend
  useEffect(() => {
    axios.get("http://localhost:8080/company/getAllCompanies") // adjust API if needed
      .then((res) => setCompanies(res.data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(()=>{
    axios.get("http://localhost:8080/api/v1/getroles")
      .then((res)=>{
        console.log("Fetched Roles",res.data);
        setRoles(res.data);
  })
      .catch((err)=> console.error("Error fetching roles:",err));
  },[]);

  const [employee, setEmployee] = useState({
    empId:"",
    empName: "",
    profileImage: "",
    loginAs: "",
    employeeDetails: {
      email: "",
      phoneNo: "",
      dob: "",
      bloodGroup: "",
      address: "",
      empAchievements: []
    },
    role: "" ,
    company: { cmpName: "" }
  });
  // fetch company list
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/v1/getcomp");
        setCompanies(res.data);
      } catch (err) {
        console.error("Error fetching companies:", err);
      }
    };
    fetchCompanies();
  }, []);

  // 🔽 Form state
  const [formData, setFormData] = useState({
    empId: "",
    empName: "",
    loginAs: "",
    dob: "",
    bloodGroup: "",
    address: "",
    company: { cmpId: "", cmpName: "" },
  });

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // handle company dropdown select
  const handleCompanySelect = (e) => {
    const cmpId = e.target.value;
    const cmp = companies.find((c) => c.cmpId === cmpId);
    setFormData({
      ...formData,
      company: cmp ? { cmpId: cmp.cmpId, cmpName: cmp.cmpName } : { cmpId: "", cmpName: "" },
    });
  };

  // handle roles dropdown select
  const handleRoleSelect = (e) => {
    const roleId = e.target.value;
    const role = role.find((r) => r.role === role);
    setFormData({
      ...formData,
      role: role ? { cmpId: cmp.cmpId, cmpName: cmp.cmpName } : { cmpId: "", cmpName: "" },
    });
  };

  // submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Creating Employee:", employee);

      await axios.post("http://localhost:8080/api/v1/addemp", employee);
      alert("Employee created successfully");
      console.log(employee.empName,employee.employeeDetails,employee.company);
      navigate("/adminEmployeeList");
    } catch (err) {
      console.error("Error creating employee:", err);
      alert("Failed to create employee");
    }
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="admin-container">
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

      {/* Sidebar (collapsed) */}
      {!isSidebarOpen ? (
        <aside className="sidebar">
          <div className="sidebar-icon">
            <img
              src="https://i.ibb.co/Zz1XnjJh/form.png"
              alt="Requests"
              onClick={() => navigate("/adminRequestPage")}
            />
          </div>
          <div className="sidebar-icon">
            <img
              src="https://i.ibb.co/Ld5x0f64/add-user.png"
              alt="Create Employee"
              onClick={() => navigate("/adminCreateEmployee")}
            />
          </div>
          <div className="sidebar-icon">
            <img
              src="https://i.ibb.co/fV42ghXt/enterprise.png"
              alt="Create Company"
              onClick={() => navigate("/adminCreateCompany")}
            />
          </div>
          <div className="sidebar-icon">
            <img
              src="https://i.ibb.co/bMwGt2L9/contact-list.png"
              alt="EmployeeList"
              onClick={() => navigate("/adminEmployeeList")}
            />
          </div>
          <div className="sidebar-icon">
            <img
              src="https://i.ibb.co/fznvCdV7/building.png"
              alt="CompanyList"
              onClick={() => navigate("/adminCompanyList")}
            />
          </div>
          <div className="sidebar-icon">
            <img src="https://i.ibb.co/gFbZwQfC/setting.png" alt="Settings" />
          </div>
          <div className="sidebar-icon">
            <img
              src="https://i.ibb.co/vf2vXKb/notification-1.png"
              alt="Notifications"
            />
          </div>
           <div className="sidebar-icon" style={{marginTop:'80px'}}>
          <img src="https://i.ibb.co/vFwcXTz/share-1.png" alt="share" onClick={()=> navigate("/businessCard", { state: { empId } })}/>
        </div>
        </aside>
      ) : (
        <aside className={`sidebar-drawer ${isSidebarOpen ? "open" : ""}`}>
          <button className="close-btn" onClick={() => setSidebarOpen(false)}>
            ✖
          </button>
          <div className="sidebar-item">
            <img
              src="https://i.ibb.co/RtbZH8R/dashboard.png"
              alt="Dashboard"
              onClick={() => navigate("/employee")}
            />
            <span onClick={() => navigate("/employee")}>Dashboard</span>
          </div>
          <div className="sidebar-item">
            <img
              src="https://i.ibb.co/Zz1XnjJh/form.png"
              alt="Requests"
              onClick={() => navigate("/EmployeeRequestPage")}
            />
            <span onClick={() => navigate("/EmployeeRequestPage")}>
              Requests
            </span>
          </div>
          <div className="sidebar-item">
            <img
              src="https://i.ibb.co/JjJRFhGq/settings.png"
              alt="Customization"
            />
            <span>Customization</span>
          </div>
          <div className="sidebar-item">
            <img
              src="https://i.ibb.co/gFbZwQfC/setting.png"
              alt="Settings"
            />
            <span>Settings</span>
          </div>
          <div className="sidebar-item">
            <img
              src="https://i.ibb.co/vf2vXKb/notification-1.png"
              alt="Notifications"
            />
            <span>Notifications</span>
          </div>
          
        </aside>
      )}

       {/* Create Employee Form */}
       <main className="profile-section">
      <h2>Create Employee</h2>
      <form className="form-container" onSubmit={handleSubmit}>
        {/* Name */}
         <input
          type="text"
          value={employee.empId}
          onChange={(e) => setEmployee({ ...employee, empId: e.target.value })}
          placeholder="Employee ID"
          required
        />
        <input
          type="text"
          value={employee.empName}
          onChange={(e) => setEmployee({ ...employee, empName: e.target.value })}
          placeholder="Employee Name"
          required
        />

        {/* Profile Image */}
        <input
          type="text"
          value={employee.profileImage}
          onChange={(e) =>
            setEmployee({ ...employee, profileImage: e.target.value })
          }
          placeholder="Profile Image URL"
        />

        {/* LoginAs */}
        <input
          type="text"
          value={employee.loginAs}
          onChange={(e) => setEmployee({ ...employee, loginAs: e.target.value })}
          placeholder="Login As (Role)"
        />

        {/* Email */}
        <input
          type="email"
          value={employee.employeeDetails.email}
          onChange={(e) =>
            setEmployee({
              ...employee,
              employeeDetails: {
                ...employee.employeeDetails,
                email: e.target.value,
              },
            })
          }
          placeholder="Email"
        />

        {/* Phone */}
        <input
          type="text"
          value={employee.employeeDetails.phoneNo}
          onChange={(e) =>
            setEmployee({
              ...employee,
              employeeDetails: {
                ...employee.employeeDetails,
                phoneNo: e.target.value,
              },
            })
          }
          placeholder="Phone"
        />

        {/* DOB */}
        <input
          type="date"
          value={employee.employeeDetails.dob}
          onChange={(e) =>
            setEmployee({
              ...employee,
              employeeDetails: {
                ...employee.employeeDetails,
                dob: e.target.value,
              },
            })
          }
        />

        {/* Blood Group */}
        <input
          type="text"
          value={employee.employeeDetails.bloodGroup}
          onChange={(e) =>
            setEmployee({
              ...employee,
              employeeDetails: {
                ...employee.employeeDetails,
                bloodGroup: e.target.value,
              },
            })
          }
          placeholder="Blood Group"
        />

        {/* Address */}
        <textarea
          value={employee.employeeDetails.address}
          onChange={(e) =>
            setEmployee({
              ...employee,
              employeeDetails: {
                ...employee.employeeDetails,
                address: e.target.value,
              },
            })
          }
          placeholder="Address"
        />

        {/* ✅ Company Dropdown */}
        <select
          value={employee.company.cmpId}
          onChange={(e) => {
            const selectedCompany = companies.find(
              (c) => c.cmpId === e.target.value
            );
            setEmployee({
              ...employee,
              company: {
                cmpId: selectedCompany.cmpId,
                cmpName: selectedCompany.cmpName,
              },
            });
          }}
          required
        >
          <option value="">-- Select Company --</option>
          {companies.map((comp) => (
            <option key={comp.cmpId} value={comp.cmpId}>
              {comp.cmpName}
            </option>
          ))}
        </select>

         
        {/* Role Name */}
         <select value={employee.role?.roleId || ""}
         onChange={(e)=> 
         {
            const selectedRole = roles.find(r => r.roleId === Number(e.target.value));
          setEmployee({
            ...employee,
            role:selectedRole,
          });
         }}required >
          <option value="">-- Select Role --</option>
          {
            roles.map((r)=>(
              <option key={r.roleId} value={r.roleId}>
                {r.roleName}
              </option>
            ))
          }
          </select>

        {/* Achievements */}
        <textarea
          value={employee.employeeDetails.empAchievements
            .map((a) => a.achievements)
            .join(", ")}
          onChange={(e) =>
            setEmployee({
              ...employee,
              employeeDetails: {
                ...employee.employeeDetails,
                empAchievements: e.target.value
                  .split(",")
                  .map((ach, idx) => ({
                    achId: idx + 1,
                    achievements: ach.trim(),
                    achImage: "",
                  })),
              },
            })
          }
          placeholder="Achievements (comma separated)"
        />

        <button type="submit">Save Employee</button>
      </form>
    </main>
    </div>
  );
}
