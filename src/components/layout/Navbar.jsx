import { Globe, Menu, Search, Shield } from 'lucide-react';
import { useState } from 'react';
import pnbLogo from '../../assets/pnb.png';
import { login } from '../../config/authConfig';
import '../../style/layout/Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="modern-navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <img src={pnbLogo} alt="PNB Logo" className="modern-nav-logo" />
        </div>
        
        <div className={`navbar-center ${isMobileMenuOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link">Home</a>
          <a href="https://pnb.bank.in/FAQ.html" className="nav-link">FAQ</a>
          <a href="https://pnb.bank.in/contact-us.html" className="nav-link">Contact us</a>
          <a href="https://pnb.bank.in/customers-Feedback.aspx" className="nav-link">Feedback</a>
        </div>

        <div className="navbar-right">
          <button onClick={login} className="modern-btn-login">
            <Shield size={16} />
            <span>Secure Login</span>
          </button>

          <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;