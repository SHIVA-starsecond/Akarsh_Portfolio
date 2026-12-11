import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Experience', path: '/experience' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#030906]/90 backdrop-blur-xl py-4 shadow-[0_4px_30px_rgba(16,185,129,0.12)]'
          : 'bg-[#030906]/75 backdrop-blur-lg py-5'
      }`}
    >
      {/* Subtle Neon Bottom Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="relative group text-2xl lg:text-3xl font-extrabold tracking-tight flex items-center gap-2 transition-all duration-300 hover:scale-105"
          >
            <span className="font-mono text-emerald-400 text-xl lg:text-2xl">&gt;_</span>
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Akarsh Shukla
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                  isActive(link.path)
                    ? 'text-emerald-300 bg-emerald-500/15 border border-emerald-400/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                    : 'text-slate-300 hover:text-emerald-300 hover:bg-emerald-500/10'
                }`}
              >
                <span className="relative z-10">{link.name}</span>
                {isActive(link.path) && (
                  <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-7 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
                )}
              </Link>
            ))}

            {/* Desktop Resume Button */}
            <a
              href="https://drive.google.com/file/d/1ZDs1wM9Mhsr5tkrFfcLz4OUFHOGR_XZR/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 relative px-5 py-2.5 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_28px_rgba(34,211,238,0.6)] flex items-center gap-2 group overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-4 h-4 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                Resume
              </span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden relative p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/40 backdrop-blur-sm transition-all duration-300 hover:border-emerald-400"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`block h-0.5 w-full bg-emerald-400 rounded transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block h-0.5 w-full bg-emerald-400 rounded transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block h-0.5 w-full bg-emerald-400 rounded transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            mobileMenuOpen ? 'max-h-[32rem] opacity-100 mt-5' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="backdrop-blur-xl bg-[#040c08]/95 rounded-2xl border border-emerald-500/30 p-4 space-y-2 shadow-2xl">
            {navLinks.map((link, idx) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-5 py-3.5 rounded-xl font-semibold transition-all duration-300 ${
                  isActive(link.path)
                    ? 'bg-emerald-500/20 text-emerald-300 border-l-4 border-emerald-400'
                    : 'text-slate-300 hover:text-emerald-300 hover:bg-emerald-500/10 hover:translate-x-1'
                }`}
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile Resume Button */}
            <div className="pt-2">
              <a
                href="https://drive.google.com/file/d/1ZDs1wM9Mhsr5tkrFfcLz4OUFHOGR_XZR/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                Download Resume
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
