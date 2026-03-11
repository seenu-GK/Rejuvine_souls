import React from 'react';
import { FiHeart } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-minimal">
      <div className="footer-container">
        {/* First Container: Contact Info */}
        <div className="footer-contact-container">
          <div className="footer-contact-info">
            <p className="footer-address">
              Taj complex, Dharapadavedu, katpadi, Vellore, Tamil Nadu 632007 | 
              Phone: 9345721012 | 
              Email: rejuvinesouls@gmail.com
            </p>
          </div>
        </div>

        {/* Second Container: Copyright */}
        <div className="footer-copyright-container">
          <div className="footer-copyright-content">
            <p className="footer-copyright-text">
              Copyright © {currentYear} Rejuvine Souls. Made with <FiHeart className="footer-heart" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;