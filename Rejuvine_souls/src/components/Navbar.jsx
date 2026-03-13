import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import './Navbar.css';
import logo from '../assets/logo.png'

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
            {/* <span className="logotext">Rejuvine</span>
            <span className="logo-highlight"> <br/>Souls</span> */}
            <span className="logo-icon" ><img style={{width:'140px'}}src={logo}/></span>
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
              
    
              
              <li className="nav-item">
                <NavLink 
                  to="/cab-service" 
                  className="nav-link" 
                  onClick={handleNavClick}
                >
                  Bike & Campaigns
                </NavLink>
              </li>
              
                   
              <li className="nav-item">
                <NavLink 
                  to="/flightbooking" 
                  className="nav-link" 
                  onClick={handleNavClick}
                >
                  PassPort & Visa Process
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

