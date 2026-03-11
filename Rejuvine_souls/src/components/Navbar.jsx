import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import './Navbar.css';
import gif from '../assets/IndiaTour/thumb.gif'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Close mobile menu and scroll to top when location changes
  useEffect(() => {
    setIsOpen(false);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Function to handle navigation with smooth scroll
  const handleNavClick = () => {
    setIsOpen(false);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-container">
          {/* Logo */}
          <Link 
            to="/" 
            className="logo"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span className="logotext">Rejuvine</span>
            <span className="logo-highlight">Souls</span>
            <span className="logo-icon"><img src={gif}/></span>
          </Link>

          {/* Desktop Menu */}
          <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
            <ul className="nav-list">
              <li className="nav-item">
                <NavLink 
                  to="/" 
                  className="nav-link" 
                  onClick={handleNavClick}
                >
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/indian-tour" 
                  className="nav-link" 
                  onClick={handleNavClick}
                >
                  Indian Tour
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/international-tour" 
                  className="nav-link" 
                  onClick={handleNavClick}
                >
                  International Tour
                </NavLink>
              </li>
              
              {/* <li className="nav-item dropdown">
                <span className="nav-link">
                  Tours <FiChevronDown className="dropdown-icon" />
                </span>
                <div className="dropdown-menu">
                  <NavLink 
                    to="/indian-tour" 
                    className="dropdown-item"
                    onClick={handleNavClick}
                  >
                    Indian Tour
                  </NavLink>
                  <NavLink 
                    to="/international-tour" 
                    className="dropdown-item"
                    onClick={handleNavClick}
                  >
                    International Tour
                  </NavLink>
                </div>
              </li> */}
              
              {/* <li className="nav-item dropdown">
                <span className="nav-link">
                  Group Tours <FiChevronDown className="dropdown-icon" />
                </span>
                <div className="dropdown-menu">
                  <NavLink 
                    to="/group-tour-india" 
                    className="dropdown-item"
                    onClick={handleNavClick}
                  >
                    India Group Tour
                  </NavLink>
                  <NavLink 
                    to="/group-tour-international" 
                    className="dropdown-item"
                    onClick={handleNavClick}
                  >
                    International Group Tour
                  </NavLink>
                </div>
              </li> */}
              
              <li className="nav-item">
                <NavLink 
                  to="/cab-service" 
                  className="nav-link" 
                  onClick={handleNavClick}
                >
                  Cab Service
                </NavLink>
              </li>
              
              <li className="nav-item">
                <NavLink 
                  to="/about" 
                  className="nav-link" 
                  onClick={handleNavClick}
                >
                  About
                </NavLink>
              </li>
              
              <li className="nav-item">
                <NavLink 
                  to="/services" 
                  className="nav-link" 
                  onClick={handleNavClick}
                >
                  Services
                </NavLink>
              </li>
              
              <li className="nav-item">
                <NavLink 
                  to="/contact" 
                  className="nav-link" 
                  onClick={handleNavClick}
                >
                  Contact
                </NavLink>
              </li>
              
            </ul>
          </div>

          {/* Mobile Menu Button */}
          <button className="mobile-menu-btn" onClick={toggleMenu}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;