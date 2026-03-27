import React, { useState, useEffect } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // 50px se upar scroll
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav id="navbar" className={scrolled ? "scrolled" : ""}>
      <div className="nav-logo">
        <span className="logo-apex">APEX</span>
        <span className="logo-gym">GYM</span>
      </div>

      {/* Hamburger for mobile */}
      <div
        className="nav-hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Links */}
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#programs" onClick={() => setMenuOpen(false)}>Programs</a>
        <a href="#trainers" onClick={() => setMenuOpen(false)}>Trainers</a>
        <a href="#membership" onClick={() => setMenuOpen(false)}>Membership</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </div>

      <a href="#membership" className="nav-cta">JOIN NOW</a>
    </nav>
  );
}

export default Navbar;