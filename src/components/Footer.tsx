import React, { useState } from 'react';
import { Link } from 'react-scroll';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter!');
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-col">
            <h3>Office Contact</h3>
            <div className="footer-info">
              <p>
                <i className="fas fa-map-marker-alt"></i> Gandakipur, Gopiakuda, Kujanga,
                Jagatsinghpur
              </p>
              <p>
                <i className="fas fa-phone"></i> +91-9337670266
              </p>
              <p>
                <i className="fas fa-envelope"></i> info@sahooengineering.com
              </p>
            </div>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>
          <div className="footer-col">
            <h3>Services Areas</h3>
            <ul>
              <li>
                <Link to="services" smooth={true} duration={500} offset={-80}>
                  Scaffolding Services
                </Link>
              </li>
              <li>
                <Link to="services" smooth={true} duration={500} offset={-80}>
                  Mechanical Services
                </Link>
              </li>
              <li>
                <Link to="services" smooth={true} duration={500} offset={-80}>
                  Waterproofing Services
                </Link>
              </li>
              <li>
                <Link to="services" smooth={true} duration={500} offset={-80}>
                  Access Staircases
                </Link>
              </li>
              <li>
                <Link to="services" smooth={true} duration={500} offset={-80}>
                  Event Scaffolding
                </Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Useful Pages</h3>
            <ul>
              <li>
                <Link to="about" smooth={true} duration={500} offset={-80}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="services" smooth={true} duration={500} offset={-80}>
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="team" smooth={true} duration={500} offset={-80}>
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="clients" smooth={true} duration={500} offset={-80}>
                  Our Clients
                </Link>
              </li>
              <li>
                <Link to="contact" smooth={true} duration={500} offset={-80}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Newsletter</h3>
            <p>
              Sign up to be the first to know about new projects, promotions, and industry
              news.
            </p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Sahoo Engineering. All Rights Reserved.</p>
          <div className="footer-links">
            <a href="/terms">Terms of use</a>
            <a href="/privacy">Privacy policy</a>
            <a href="/cookies">Cookies</a>
            <a href="/help">Help</a>
            <a href="/faq">FAQ</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
