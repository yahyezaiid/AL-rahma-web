import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

import logo from '../assets/images/logo.png'


function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="bg-[#13263f] relative z-50">
      {/* NAVBAR TOP */}
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* LOGO */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Logo"
            className="h-10 w-16 bg-white p-1 rounded"
          />
          <h1 className="text-xl font-bold text-white">AL-RAHMA WATER</h1>
        </div>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex gap-8 text-lg">
          <Link to="/" className="text-white hover:text-cyan-400">Home</Link>
          <Link to="/about" className="text-white hover:text-cyan-400">About</Link>
          <Link to="/facilities" className="text-white hover:text-cyan-400">Facilities</Link>
          <Link to="/products" className="text-white hover:text-cyan-400">Products</Link>
          <Link to="/contact" className="text-white hover:text-cyan-400">Contact</Link>
        </nav>

        {/* MENU ICON (MOBILE) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-3xl transition"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* BACKDROP */}
      {menuOpen && (
        <div
          onClick={closeMenu}
          className="fixed inset-0 bg-black/50 md:hidden"
        />
      )}
      {/* MOBILE MENU */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-[#0a3854] z-50 transform transition-transform duration-300 md:hidden
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >

        <div className="flex flex-col items-center gap-6 py-10">

          <Link to="/" onClick={closeMenu} className="text-white">Home</Link>
          <Link to="/about" onClick={closeMenu} className="text-white">About</Link>
          <Link to="/facilities" onClick={closeMenu} className="text-white">Facilities</Link>
          <Link to="/products" onClick={closeMenu} className="text-white">Products</Link>
          <Link to="/contact" onClick={closeMenu} className="text-white">Contact</Link>

        </div>

      </div>

    </header>
  );
}

export default Header;