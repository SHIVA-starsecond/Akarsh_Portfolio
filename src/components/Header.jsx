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
    { name: './home', path: '/' },
    { name: './about', path: '/about' },
    { name: './experience', path: '/experience' },
    { name: './projects', path: '/projects' },
    { name: './contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/95 backdrop-blur-xl py-4 shadow-[0_0_25px_rgba(0,255,65,0.12)]'
          : 'bg-black/85 backdrop-blur-lg py-6'
      }`}
    >
      {/* Terminal Accent Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-80"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Terminal Logo */}
          <Link
            to="/"
            className="relative group text-xl lg:text-2xl font-extrabold tracking-tight text-emerald-400 transition-all duration-300 hover:text-cyan-300 flex items-center gap-2"
          >
            <span className="text-emerald-500/70">&gt;_</span>
            <span className="bg-gradient-to-r from-emerald-400 via-green-300 to-cyan-400 bg-clip-text text-transparent">
              akarsh_shukla
            </span>
            <span className="inline-block w-2.5 h-5 bg-emerald-400 animate-blink" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 border ${
                  isActive(link.path)
                    ? 'text-emerald-300 bg-emerald-500/15 border-emerald-400/70 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
                    : 'text-emerald-100/70 border-transparent hover:text-emerald-300 hover:bg-emerald-500/10 hover:border-emerald-500/30'
                }`}
              >
                <span className="relative z-10">{link.name}</span>
              </Link>
            ))}

            {/* Desktop Resume Button */}
            <a
              href="https://drive.google.com/file/d/1ZDs1wM9Mhsr5tkrFfcLz4OUFHOGR_XZR/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 relative px-4 py-2 rounded-lg text-sm font-bold text-black bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 transition-all duration-300 shadow-[0_0_18px_rgba(0,255,65,0.45)] hover:shadow-[0_0_28px_rgba(34,211,238,0.65)] flex items-center gap-2 group overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-4 h-4 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                resume.pdf
              </span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden relative p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/50 backdrop-blur-sm transition-all duration-300 hover:border-emerald-400 hover:shadow-[0_0_15px_rgba(16,185,129,0.4)]"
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
            mobileMenuOpen ? 'max-h-[32rem] opacity-100 mt-6' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="backdrop-blur-xl bg-black/95 rounded-xl border border-emerald-500/40 p-4 space-y-2 shadow-[0_0_25px_rgba(0,255,65,0.15)]">
            {navLinks.map((link, idx) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-5 py-3.5 rounded-lg font-semibold transition-all duration-300 transform ${
                  isActive(link.path)
                    ? 'bg-emerald-500/20 text-emerald-300 border-l-4 border-emerald-400'
                    : 'text-emerald-100/75 hover:text-emerald-300 hover:bg-emerald-500/10 hover:translate-x-2 hover:border-l-4 hover:border-cyan-400'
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
                className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-lg font-bold text-black bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 transition-all duration-300 shadow-[0_0_15px_rgba(0,255,65,0.4)]"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                cat resume.pdf
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
