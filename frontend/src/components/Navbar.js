import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/features', label: 'Features' },
    { to: '/chat', label: 'Chat' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/30 backdrop-blur-lg shadow-xl rounded-b-2xl px-4 py-3 md:px-10 md:py-4 flex items-center justify-between border-b border-white/20">
      <div className="flex items-center gap-4">
        <span className="text-2xl md:text-3xl font-extrabold text-[#6d28d9] tracking-tight select-none drop-shadow-lg">GuidePro</span>
      </div>
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`relative text-lg font-medium px-2 py-1 rounded transition-colors duration-200
              ${location.pathname === link.to
                ? 'text-white bg-[#6d28d9] shadow-md'
                : 'text-[#6d28d9] hover:text-[#a18cd1] hover:bg-white/20'}
            `}
          >
            {link.label}
            {location.pathname === link.to && (
              <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-[#a18cd1] rounded-full"></span>
            )}
          </Link>
        ))}
        <Link to="/chat">
          <button className="ml-4 bg-gradient-to-r from-[#6d28d9] to-[#a18cd1] text-white font-bold py-2 px-6 rounded-full shadow hover:from-[#a18cd1] hover:to-[#6d28d9] transition-all">Start Your Journey</button>
        </Link>
      </div>
      {/* Mobile Menu Button */}
      <button
        className="md:hidden flex flex-col gap-1 focus:outline-none"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle navigation menu"
      >
        <span className={`block w-7 h-1 rounded bg-[#6d28d9] transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
        <span className={`block w-7 h-1 rounded bg-[#6d28d9] transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
        <span className={`block w-7 h-1 rounded bg-[#6d28d9] transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
      </button>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white/90 backdrop-blur-lg shadow-lg rounded-b-2xl flex flex-col items-center py-6 gap-4 md:hidden animate-fade-in border-b border-white/20">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-lg font-medium px-2 py-1 rounded transition-colors duration-200
                ${location.pathname === link.to
                  ? 'text-white bg-[#6d28d9] shadow-md'
                  : 'text-[#6d28d9] hover:text-[#a18cd1] hover:bg-white/20'}
              `}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/chat" onClick={() => setIsMenuOpen(false)}>
            <button className="mt-2 bg-gradient-to-r from-[#6d28d9] to-[#a18cd1] text-white font-bold py-2 px-6 rounded-full shadow hover:from-[#a18cd1] hover:to-[#6d28d9] transition-all">Start Your Journey</button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar; 