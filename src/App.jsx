import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';
import Login from './components/Login/login';
import AdminProfile from './components/Admin/adminProfile.jsx';
import EmployeeProfile from './components/Employee/employeeProfile';
import EmployeeRequestPage from './components/Employee/employeeRequestPage.jsx';
import AdminRequestPage from './components/Admin/adminRequestPage.jsx';
import AdminEmployeeList from './components/Admin/adminEmployeeList.jsx';
import AdminCompanyList from './components/Admin/adminCompanyList.jsx';
import AdminCreateCompany from './components/Admin/adminCreateCompany.jsx';
import AdminCreateEmployee from './components/Admin/adminCreateEmployee.jsx';
import {BrowserRouter as Router,Routes,Route,Navigate} from "react-router-dom";
import BusinessCard from './components/Admin/BusinessCard.jsx';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(()=> localStorage.getItem("isLoggedIn")==="true");
  const [role,setRole] = useState(()=> localStorage.getItem("role" ) || ""); 

  useEffect( ()=> {
    localStorage.setItem("isLoggedIn",isLoggedIn ? "true" : "false");
    localStorage.setItem("role",role);
    console.log(localStorage.getItem("role"));
  },[isLoggedIn,role]);
  return (
    <>
      <Router>
         <Routes>
         
        {/* Login Page */}
        <Route path="/" element={<Login setIsLoggedIn={setIsLoggedIn} setRole={setRole}/>}/>

        {/* Employee Routes */}
        <Route path="/employee" element={isLoggedIn && role ==="employee" ? <EmployeeProfile/>: <Navigate to="/"/>}/>
        <Route path="/EmployeeRequestPage" element={isLoggedIn && role === "employee" ? <EmployeeRequestPage/>: <Navigate to="/"/>}/>
        {/* Admin Routes */}  
        <Route path="/admin" element={isLoggedIn && role === "admin" ? <AdminProfile /> : <Navigate to="/" />} />
        <Route path="/adminEmployeeList" element={isLoggedIn && role === "admin" ? <AdminEmployeeList /> : <Navigate to="/" />} />
        <Route path="/adminRequestPage" element={isLoggedIn && role === "admin" ? <AdminRequestPage /> : <Navigate to="/" />} /> 
        <Route path="/adminCompanyList" element={isLoggedIn && role === "admin" ? <AdminCompanyList /> : <Navigate to="/" />} /> 
         <Route path="/adminCreateEmployee" element={isLoggedIn && role === "admin" ? <AdminCreateEmployee /> : <Navigate to="/" />} /> 
          <Route path="/adminCreateCompany" element={isLoggedIn && role === "admin" ? <AdminCreateCompany /> : <Navigate to="/" />} />
            <Route path="/businessCard" element={isLoggedIn && role === "admin" || "employee"? <BusinessCard /> : <Navigate to="/" />} />
      </Routes>
      </Router>
    </>
  )
}

export default App;
