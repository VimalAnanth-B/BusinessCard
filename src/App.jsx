import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';
import Login from './components/Login/login';
import AdminProfile from './components/Admin/adminProfile';
import {BrowserRouter as Router,Routes,Route,Navigate} from "react-router-dom";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login setIsLoggedIn={setIsLoggedIn}/>}/>
          <Route path="/admin" element={isLoggedIn ? <AdminProfile/>: <Navigate to="/"/>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
