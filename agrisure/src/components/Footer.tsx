import { Link } from "react-router-dom";
import {
  Sprout,
 
  
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">

          <Link to="/" className="footer-logo">
            <Sprout size={30} />
            <span>
              Agri<span className="footer-highlight">sure</span>
            </span>
          </Link>

          <p>
            Growing Knowledge, Cultivating a Better Future.
            Your trusted platform for agricultural knowledge,
            crop information, soil health and cultivation practices.
          </p>

          {/* <div className="footer-socials">
            <a href="#" aria-label="Facebook">
              <Facebook size={19} />
            </a>

            <a href="#" aria-label="Instagram">
              <Instagram size={19} />
            </a>

            
          </div> */}

        </div>

        {/* Quick Links */}
        <div className="footer-links">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/crops">Explore Crops</Link>
          <Link to="/diseases">Plant Diseases</Link>
          <Link to="/soil-guide">Soil Guide</Link>
          <Link to="/about">About Us</Link>

        </div>

        {/* Resources */}
        <div className="footer-links">

          <h3>Resources</h3>

          <Link to="/fertilizers">Fertilizers</Link>
          <Link to="/pesticides">Pesticides</Link>
          <Link to="/herbicides">Weed Management</Link>
          <Link to="/crop-calendar">Crop Calendar</Link>

        </div>

        {/* Contact */}
        <div className="footer-contact">

          <h3>Contact Us</h3>

          <p>
            <Mail size={18} />
            <span>contact@agrisure.com</span>
          </p>

          <p>
            <Phone size={18} />
            <span>Contact information coming soon</span>
          </p>

          <p>
            <MapPin size={18} />
            <span>India</span>
          </p>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Agrisure.
          All rights reserved.
        </p>

        <p>
          Made with care for agriculture 🌱
        </p>

      </div>

    </footer>
  );
}

export default Footer;