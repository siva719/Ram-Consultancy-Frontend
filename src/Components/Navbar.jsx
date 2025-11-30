import React, { useState } from "react";
import Logo from "./Logo";
import Navlinks from "./Navlinks";
import "./Css/Navbar.css";

const Navbar = ({ isAdmin }) => {
  const [open, setOpen] = useState(false);

  const handleCloseMenu = () => {
    setOpen(false);
  };

  return (
    <nav className="navbar">
      <Logo />

      {/* HAMBURGER BUTTON */}
      <div className="hamburger" onClick={() => setOpen(!open)}>
        <div></div>
        <div></div>
        <div></div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <ul className="mobile-menu">
          <Navlinks isMobile={true} closeMenu={handleCloseMenu} isAdmin={isAdmin} />
        </ul>
      )}

      {/* DESKTOP MENU */}
      <ul className="nav-links">
        <Navlinks isAdmin={isAdmin} />
      </ul>
    </nav>
  );
};

export default Navbar;
