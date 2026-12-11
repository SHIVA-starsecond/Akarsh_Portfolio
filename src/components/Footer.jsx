import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Contact Info',
      items: [
        { text: 'Email: akarshshukla.0212@gmail.com', icon: '📧' },
        { text: 'Phone: +91 6393214690', icon: '📞' },
        { text: 'Location: Lucknow, Uttar Pradesh, India', icon: '📍' },
      ],
    },
    {
      title: 'Social Links',
      items: [
        { text: 'GitHub', href: 'https://github.com/SHIVA-starsecond', icon: '🔗' },
        { text: 'LinkedIn', href: 'https://www.linkedin.com/in/akarsh-shukla-b55918278', icon: '🔗' },
      ],
    },
    {
      title: 'Quick Links',
      items: [
        { text: 'Home', path: '/' },
        { text: 'About', path: '/about' },
        { text: 'Experience', path: '/experience' },
        { text: 'Projects', path: '/projects' },
        { text: 'Contact', path: '/contact' },
      ],
    },
  ];

  return (
    <footer className="relative mt-28 bg-[#030906]/95 backdrop-blur-xl border-t border-emerald-500/30 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      {/* Top Gradient Accent */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-500 opacity-75"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16 mb-12">
          {footerSections.map((section, idx) => (
            <div
              key={idx}
              className="group space-y-5 animate-fade-in-up"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <h3 className="relative text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent pb-2">
                {section.title}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full group-hover:w-16 transition-all duration-500"></div>
              </h3>

              <ul className="space-y-3">
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-3 group/item">
                    {item.icon && (
                      <span className="text-base transform group-hover/item:scale-110 transition-transform duration-300">
                        {item.icon}
                      </span>
                    )}

                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative text-slate-300 hover:text-emerald-300 transition-all duration-300 group-hover/item:translate-x-1.5 inline-block"
                      >
                        {item.text}
                      </a>
                    ) : item.path ? (
                      <Link
                        to={item.path}
                        className="relative text-slate-300 hover:text-emerald-300 transition-all duration-300 group-hover/item:translate-x-1.5 inline-block"
                      >
                        {item.text}
                      </Link>
                    ) : (
                      <span className="text-slate-300 group-hover/item:text-white transition-colors duration-300 break-all">
                        {item.text}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="relative pt-8 border-t border-emerald-500/20 text-center">
          <p className="text-slate-400 font-medium text-sm">
            © {currentYear} Akarsh Shukla. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
