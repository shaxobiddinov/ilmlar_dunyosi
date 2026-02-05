import { useState, useEffect } from "react";
import NavigationApi from "./Navigation.js";
import "./Navigation.scss";

function Navigation({ sectionRefs }) {
  const [navActive, setNavActive] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuOpen && !event.target.closest('.navigation')) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [menuOpen]);

  const handleClick = (navText) => {
    setNavActive(navText.id);
    setMenuOpen(false);

    const ref = sectionRefs[navText.id];
    if (ref?.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleMenu = () => {
    setMenuOpen(prev => !prev);
  };

  return (
    <nav className="navigation">
      {/* Logo or Brand (optional) */}
      <div className="navigation__brand">
        <span>Ilmlar Dunyosi </span>
      </div>

      {/* Burger Menu Button */}
      <button
        className={`navigation__burger ${menuOpen ? "navigation__burger--active" : ""}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Navigation Menu */}
      {NavigationApi.map(nav => (
        <div 
          className={`navigation__menu ${menuOpen ? "navigation__menu--open" : ""}`} 
          key={nav.id}
        >
          <ul className="navigation__list">
            {nav.NavText.map(navText => (
              <li
                key={navText.id}
                className={`navigation__item ${navActive === navText.id ? "navigation__item--active" : ""}`}
                onClick={() => handleClick(navText)}
              >
                {navText.text}
              </li>
            ))}
          </ul>
          
          <a href="tel:+998501703077" className="navigation__phone">
            📞 +998 50 170 30 77
          </a>
          <a href="tel:+998501705677" className="navigation__phone">
            📞 +998 50 170 56 77
          </a>
        </div>
      ))}

      {/* Overlay for mobile */}
      {menuOpen && <div className="navigation__overlay" onClick={() => setMenuOpen(false)} />}
    </nav>
  );
}

export default Navigation;