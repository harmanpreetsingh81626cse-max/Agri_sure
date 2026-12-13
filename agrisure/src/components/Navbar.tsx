import { useState } from "react";
import { useSelector } from "react-redux";
import { Menu, X, Sprout, Search, User } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import type { RootState } from "../store/Store";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="agri-sure">Agri Sure</span>
          <Sprout size={20} />
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/crops" onClick={closeMenu}>Crops</NavLink>
          <NavLink to="/fertilizers" onClick={closeMenu}>Fertilizers</NavLink>
          <NavLink to="/agriProduct" onClick={closeMenu}>AgriProduct</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        </nav>

        <div className="navbar-actions">
          <button className="nav-icon" aria-label="search">
            <Search size={21} />
          </button>

          <Link
            to={user ? "/profile" : "/login"}
            className="login-btn"
            onClick={closeMenu}
          >
            <User size={18} />
          </Link>
        </div>
      </div>
    </>
  );
}

export default Navbar;