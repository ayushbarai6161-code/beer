"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Toggle scrolled class when scrollY exceeds 80% of window height
      setIsScrolled(window.scrollY > window.innerHeight * 0.8);
    };

    window.addEventListener("scroll", handleScroll);
    // Initial call in case page starts scrolled
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={`nav ${isScrolled ? "scrolled" : ""}`}>
      <a className="nav__logo" href="/">
        Carlsberg
      </a>

      <ul className="nav__links">
        <li>
          <a href="#beer">Beer</a>
        </li>
        <li>
          <a href="#story">Story</a>
        </li>
        <li>
          <a href="#world">World</a>
        </li>
      </ul>

      <div className="nav__right">
        <a className="nav__cta" href="#explore">
          Explore
        </a>

        <button
          className={`nav__burger ${isMenuOpen ? "open" : ""}`}
          onClick={toggleMenu}
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* mobile drawer */}
      <div
        className={`nav__drawer ${isMenuOpen ? "open" : ""}`}
        aria-hidden={!isMenuOpen}
      >
        <ul>
          <li>
            <a href="#beer" onClick={closeMenu}>
              Beer
            </a>
          </li>
          <li>
            <a href="#story" onClick={closeMenu}>
              Story
            </a>
          </li>
          <li>
            <a href="#world" onClick={closeMenu}>
              World
            </a>
          </li>
          <li>
            <a href="#explore" onClick={closeMenu}>
              Explore
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
