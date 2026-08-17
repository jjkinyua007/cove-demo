import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    {
      name: "Shop",
      path: "/shop",
    },
    {
      name: "Collections",
      path: "/collections",
    },
    {
      name: "Lookbook",
      path: "/lookbook",
    },
    {
      name: "About",
      path: "/about",
    },
  ];

  const isActive = (path) => location.pathname === path;

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className="navbar">
        {/* LOGO */}
        <Link
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
        >
          COVE
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="navbar-links">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={isActive(link.path) ? "active" : ""}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="navbar-actions">
          <button
            className="bag-button"
            aria-label="Shopping bag"
          >
            <ShoppingBag
              size={20}
              strokeWidth={1.8}
            />

            <span>0</span>
          </button>

          <button
            className={`menu-button ${
              menuOpen ? "open" : ""
            }`}
            aria-label={
              menuOpen
                ? "Close menu"
                : "Open menu"
            }
            aria-expanded={menuOpen}
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
          >
            {menuOpen ? (
              <X
                size={23}
                strokeWidth={1.8}
              />
            ) : (
              <Menu
                size={23}
                strokeWidth={1.8}
              />
            )}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`mobile-menu ${
          menuOpen ? "mobile-menu-open" : ""
        }`}
      >
        <div className="mobile-menu-inner">

          <div className="mobile-menu-top">
            <span>COVE / NAVIGATION</span>
            <span>026</span>
          </div>

          <nav className="mobile-nav-links">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={
                  isActive(link.path)
                    ? "mobile-active"
                    : ""
                }
              >
                <span className="mobile-link-number">
                  0{index + 1}
                </span>

                <span className="mobile-link-name">
                  {link.name}
                </span>

                <ArrowUpRight
                  size={22}
                  strokeWidth={1.5}
                />
              </Link>
            ))}
          </nav>

          <div className="mobile-menu-bottom">
            <p>
              STREETWEAR / 026
            </p>

            <p>
              FIND YOUR SPACE.
            </p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Navbar;