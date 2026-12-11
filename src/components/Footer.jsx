import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: '// CONTACT_INFO',
      items: [
        { text: 'email: akarshshukla.0212@gmail.com', icon: '>' },
        { text: 'phone: +91 6393214690', icon: '>' },
        { text: 'loc: Lucknow, Uttar Pradesh, India', icon: '>' },
      ],
    },
    {
      title: '// SOCIAL_NODES',
      items: [
        { text: 'GitHub', href: 'https://github.com/SHIVA-starsecond', icon: '$' },
        { text: 'LinkedIn', href: 'https://www.linkedin.com/in/akarsh-shukla-b55918278', icon: '$' },
      ],
    },
    {
      title: '// QUICK_ROUTES',
      items: [
        { text: './home', path: '/' },
        { text: './about', path: '/about' },
        { text: './projects', path: '/projects' },
        { text: './contact', path: '/contact' },
      ],
    },
  ];

  return (
    <footer className="relative mt-32 bg-black/95 backdrop-blur-xl border-t border-emerald-500/40 overflow-hidden">
      {/* Cyber Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      {/* Animated Top Border */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-500 opacity-80"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        {/* Footer Content Grid */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16 mb-12">
          {footerSections.map((section, idx) => (
            <div
              key={idx}
              className="group space-y-6 animate-fade-in-up"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <h3 className="relative text-lg font-bold text-emerald-400 pb-3 tracking-wider">
                {section.title}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full group-hover:w-20 transition-all duration-500"></div>
              </h3>

              <ul className="space-y-3 text-sm">
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-3 group/item">
                    {item.icon && (
                      <span className="text-emerald-400 font-bold group-hover/item:text-cyan-300 transition-colors">
                        {item.icon}
                      </span>
                    )}

                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative text-emerald-100/80 hover:text-emerald-300 transition-all duration-300 group-hover/item:translate-x-2 inline-block"
                      >
                        {item.text}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 group-hover/item:w-full transition-all duration-300"></span>
                      </a>
                    ) : item.path ? (
                      <Link
                        to={item.path}
                        className="relative text-emerald-100/80 hover:text-emerald-300 transition-all duration-300 group-hover/item:translate-x-2 inline-block"
                      >
                        {item.text}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 group-hover/item:w-full transition-all duration-300"></span>
                      </Link>
                    ) : (
                      <span className="text-emerald-100/80 group-hover/item:text-emerald-300 transition-colors duration-300 break-all">
                        {item.text}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bottom */}
        <div className="relative pt-8 border-t border-emerald-500/20">
          <div className="text-center">
            <p className="text-emerald-400/70 text-sm font-semibold transition-all duration-300 hover:text-emerald-300 inline-block">
              © {currentYear} Akarsh Shukla // [STATUS: ALL_SYSTEMS_OPERATIONAL]
            </p>
          </div>
        </div>
      </div>

      {/* Shimmer Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/5 to-transparent -translate-x-full animate-shimmer pointer-events-none"></div>
    </footer>
  );
}

export default Footer;
