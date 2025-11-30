import React from "react";
import { Link } from "react-router-dom";

const Navlinks = ({ isMobile, closeMenu, isAdmin }) => {
  const handleClick = () => {
    if (isMobile && closeMenu) closeMenu();
  };

  return (
    <>
      <li onClick={handleClick}>
        <Link to="/">Home</Link>
      </li>
      <li onClick={handleClick}>
        <Link to="/aboutus">About Us</Link>
      </li>
      <li onClick={handleClick}>
        <Link to="/write-a-review">Write A Review</Link>
      </li>
      <li onClick={handleClick}>
        <Link to="/reviews">ClientReviews</Link>
      </li>
      <li onClick={handleClick}>
        <Link to="/publications">Publications</Link>
      </li>
      <li onClick={handleClick}>
        <Link to="/terms">Terms & Conditions</Link>
      </li>
      <li className="contact-btn" onClick={handleClick}>
        <Link to="/contact">Contact</Link>
      </li>

      {/* Admin Panel Link — only visible if logged in */}
      {isAdmin && (
        <li onClick={handleClick} className="admin-link">
          <Link to="/admin">Admin Panel</Link>
        </li>
      )}
    </>
  );
};

export default Navlinks;
