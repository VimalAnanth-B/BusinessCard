import React, { useState, useEffect, useRef } from "react";
import "./BusinessCard.css";
import QRCode from "react-qr-code";
import html2canvas from "html2canvas";
import axios from "axios";

const BusinessCard = () => {
  const cardContainerRef = useRef(null);
  const cardRef = useRef(null);
  const [employee, setEmployee] = useState(null);
  const [companies, setCompanies] = useState([]);
  const empId = localStorage.getItem("empId");

  const toggleFlip = () => {
    cardRef.current.classList.toggle("flipped");
  };

  // Fetch employee and company data
  useEffect(() => {
    fetchCompanies();
    fetchEmployeeDetails();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/v1/getcomp`);
      setCompanies(response.data);
    } catch (err) {
      console.error("Error fetching companies:", err);
    }
  };

  const fetchEmployeeDetails = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/v1/getemp/${empId}`);
      setEmployee(response.data);
    } catch (err) {
      console.error("Failed to fetch employee", err);
    }
  };

  // Find the employee's company from the list
  const employeeCompany = companies.find(
    (c) => c.cmpId === employee?.company?.cmpId
  );

  const shareCard = (e) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: "Business Card",
        text: "Check out this business card!",
        url: window.location.href,
      });
    } else {
      alert("Sharing not supported on this browser.");
    }
  };

  const downloadCard = (e) => {
    e.stopPropagation();
    const img = cardRef.current.querySelector(".profile");

    // Wait for the image to load
    if (img && !img.complete) {
      img.onload = () => captureCard();
      img.onerror = () => alert("Failed to load profile image");
    } else {
      captureCard();
    }
  };

  const captureCard = () => {
    html2canvas(cardRef.current.querySelector(".front"), { useCORS: true }).then(
      (canvas) => {
        const link = document.createElement("a");
        link.download = "business-card.png";
        link.href = canvas.toDataURL();
        link.click();
      }
    );
  };

  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        background: "linear-gradient(135deg, #003366, #0066cc)",
        fontFamily: "Arial, sans-serif",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <div className="card-container" ref={cardContainerRef} onClick={toggleFlip}>
        <div className="card" ref={cardRef}>
          {/* FRONT */}
          <div className="card-face front">
            <div className="logo">
              <img
                src={employeeCompany?.logo || "default-logo.png"}
                alt={employeeCompany?.cmpName || "Company Logo"}
              />
            </div>

            <img
              src={employee?.profileImage}
              alt="Profile"
              className="profile"
            />

            <div className="details-qr">
              <div className="details">
                <h2>{employeeCompany?.cmpName || "Company Name"}</h2>
                <p className="title">Together we can make I.T.</p>
                <p>
                  <strong>{employee?.empName || "Employee Name"}</strong>
                </p>
                <p>Project Manager</p>
                <p>{employee?.employeeDetails?.address || "N/A"}</p>
                <p>{employee?.employeeDetails?.phoneNo || "N/A"}</p>
                <p>{employee?.employeeDetails?.email || "N/A"}</p>
                <p>{employeeCompany?.website || "www.sysnet.com.sg"}</p>
              </div>

              <div className="qr-section">
                <div className="qr">
                  <QRCode
                    value={window.location.href}
                    size={120}
                    style={{ width: "90px", height: "80px" }}
                  />
                </div>
                <div className="icons">
                  <button onClick={shareCard}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 12v.01M12 4v.01M20 12v.01M12 20v.01M6.34 6.34l.01.01M17.66 6.34l.01.01M17.66 17.66l.01.01M6.34 17.66l.01.01M8 12a4 4 0 018 0 4 4 0 01-8 0z"
                      />
                    </svg>
                  </button>
                  <button onClick={downloadCard}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* BACK */}
          <div className="card-face back">
            <h3 className="card-face-back-h3">Our Associated Companies</h3>
            <ul>
              {companies.map((c) => (
                <li key={c.cmpId}>{c.cmpName}, {c.city}, {c.country}</li>
              ))}
            </ul>

            <h3 className="card-face-back-h3">Cybersecurity Services</h3>
            <ul>
              <li>SOC as a Service</li>
              <li>NOC as a Service</li>
              <li>Managed EDS & NOR</li>
              <li>Cyber Threat Detection & Response</li>
              <li>Virtual CISO, Gap Analysis</li>
              <li>ISO 27001 Consulting</li>
            </ul>

            <h3 className="card-face-back-h3">Infra Services</h3>
            <ul>
              <li>Sun Solaris, Linux & Oracle Support</li>
              <li>Microsoft Server Support</li>
              <li>Server/Data Migration</li>
              <li>Networking & Cloud Solutions</li>
              <li>Surveillance & Access Support</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessCard;
