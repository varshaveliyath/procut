import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import "../App.css";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-left">
        <a href="/" className="logo-link">
          <img src={logo} alt="Procut Hair Salon Logo" className="logo" />
        </a>
      </div>

      {/* Desktop Links */}
      <ul className="navbar-links">
        <li><a href="#about">About Us</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#team">Our Team</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      {/* Mobile Menu Button */}
      <div className="mobile-menu-btn" onClick={toggleMenu}>
        <Menu size={28} />
      </div>

      {/* Side Drawer */}
      <div className={`side-drawer ${isOpen ? "open" : ""}`}>
        {/* Close Icon inside drawer */}
        <div className="drawer-close-btn" onClick={toggleMenu}>
          <X size={28} />
        </div>

        <ul>
          <li><a href="#about" onClick={toggleMenu}>About Us</a></li>
          <li><a href="#services" onClick={toggleMenu}>Services</a></li>
          <li><a href="#team" onClick={toggleMenu}>Our Team</a></li>
          <li><a href="#contact" onClick={toggleMenu}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
