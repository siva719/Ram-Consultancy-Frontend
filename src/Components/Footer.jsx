import React from "react";
import { Link } from "react-router-dom";
import "./Css/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">

        {/* Brand */}
        <div className="footer-section brand">
          <h2>Ram Consultancy</h2>
          <p>Empowering researchers and guiding your academic success with trust and excellence.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/aboutus">About</Link></li>
            <li><Link to="/publications">Publications</Link></li>
            <li><Link to="/reviews">Reviews</Link></li>
            <li><Link to="/write-a-review">Write a Review</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Developer */}
        <div className="footer-section contact">
          <h3>Developed By</h3>
          <p className="dev-name">Sivan.@</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Ram Consultancy — All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
