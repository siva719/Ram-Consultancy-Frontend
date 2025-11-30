import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Publication from "./Pages/Publication";
import ReviewsPage from "./Pages/ReviewsPage";
import WriteReview from "./Pages/WriteReview";
import Contact from "./Pages/Contact";
import Admin from "./Pages/Admin";
import AdminLogin from "./Components/AdminComponents/AdminLogin";
import FooterPage from "./Pages/FooterPage";
import TermsPage from "./Pages/TermsPage";
import axios from "axios";

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  // CHECK SESSION FROM BACKEND
  useEffect(() => {
    axios.get("http://localhost:7199/api/admin/check", { withCredentials: true })
      .then(() => setIsAdmin(true))
      .catch(() => setIsAdmin(false));
  }, []);

  return (
    <BrowserRouter>
      <Navbar isAdmin={isAdmin} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aboutus" element={<About />} />
        <Route path="/publications" element={<Publication />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/write-a-review" element={<WriteReview />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<TermsPage />} />

        {/* Admin Login Page */}
        <Route path="/admin-login"
          element={<AdminLogin setIsAdmin={setIsAdmin} />} />

        {/* Protected Route */}
        <Route path="/admin"
          element={isAdmin ? <Admin setIsAdmin={setIsAdmin} /> : <Navigate to="/admin-login" />} />
      </Routes>

      <FooterPage />
    </BrowserRouter>
  );
}

export default App;
