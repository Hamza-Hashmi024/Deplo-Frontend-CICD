import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ContactForm from "./ContactForm";
import GetContact from "./GetContact";

const App = () => {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        {/* Simple Navbar */}
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/" style={{ marginRight: "15px" }}>
            Home
          </Link>
          <Link to="/contact" style={{ marginRight: "15px" }}>
            Contact Form
          </Link>
          <Link to="/contacts">All Contacts</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route
            path="/"
            element={
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "80vh",
                  fontSize: "2rem",
                  fontWeight: "bold",
                  color: "#333",
                }}
              >
                Welcome to DevOps Test App 
              </div>
            }
          />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="/contacts" element={<GetContact />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
