import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('');
  const [mailtoHref, setMailtoHref] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const encodedSubject = encodeURIComponent(formData.subject.trim());
    const encodedBody = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    const url = `mailto:akarshshukla.0212@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;

    setMailtoHref(url);
    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
    window.location.href = url;
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      content: 'akarshshukla.0212@gmail.com',
      link: 'mailto:akarshshukla.0212@gmail.com',
    },
    {
      icon: '📞',
      title: 'Phone',
      content: '+91 6393214690',
      link: 'tel:+916393214690',
    },
    {
      icon: '📍',
      title: 'Location',
      content: 'Lucknow, Uttar Pradesh\nIndia',
    },
    {
      icon: '⏰',
      title: 'Response Time',
      content: 'I typically reply within 24–48 hours',
    },
  ];

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/SHIVA-starsecond' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/akarsh-shukla-b55918278' },
  ];

  return (
    <section className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Page Title */}
        <h1 className="text-4xl lg:text-6xl font-black text-center bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent mb-6 animate-fade-in-up relative">
          Get In Touch
          <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 w-28 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
        </h1>

        <p className="text-center text-base lg:text-lg text-slate-300 max-w-2xl mx-auto mb-16 leading-relaxed animate-fade-in-up animation-delay-200">
          Have a question or want to work together? Fill out the form below or contact me directly.
        </p>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="relative backdrop-blur-xl bg-[#040c08]/85 rounded-3xl p-8 lg:p-10 border border-emerald-500/30 overflow-hidden animate-fade-in-up animation-delay-300 shadow-[0_0_30px_rgba(16,185,129,0.08)]">
              {/* Status Messages */}
              {status === 'success' && (
                <div className="relative mb-6 p-4 bg-emerald-500/15 border border-emerald-400/50 rounded-2xl text-emerald-200 text-sm font-semibold text-center animate-fade-in-up">
                  ✓ Opening your email app to send your message to akarshshukla.0212@gmail.com.
                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="block mt-2 text-xs underline text-cyan-300 hover:text-white"
                    >
                      Click here if your email app didn’t open automatically
                    </a>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit} className="relative space-y-6">
                <div>
                  <label htmlFor="name" className="block mb-2 text-sm font-semibold text-emerald-300">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full px-5 py-3.5 bg-black/70 border border-emerald-500/35 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-all duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block mb-2 text-sm font-semibold text-emerald-300">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full px-5 py-3.5 bg-black/70 border border-emerald-500/35 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-all duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block mb-2 text-sm font-semibold text-emerald-300">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="What would you like to talk about?"
                    className="w-full px-5 py-3.5 bg-black/70 border border-emerald-500/35 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-all duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block mb-2 text-sm font-semibold text-emerald-300">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Write your message here..."
                    className="w-full px-5 py-3.5 bg-black/70 border border-emerald-500/35 rounded-xl text-white placeholder-slate-500 resize-vertical focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-all duration-300"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-extrabold text-lg rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:shadow-[0_0_30px_rgba(34,211,238,0.55)]"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-6 animate-fade-in-up animation-delay-400">
            {contactInfo.map((info, idx) => (
              <div
                key={idx}
                className="group backdrop-blur-xl bg-[#040c08]/85 rounded-2xl p-6 border border-emerald-500/25 transition-all duration-300 hover:scale-[1.03] hover:border-emerald-400/70 hover:shadow-[0_0_20px_rgba(16,185,129,0.18)]"
              >
                <div className="flex items-start gap-4">
                  <span className="text-2xl">{info.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-emerald-400 font-bold mb-1 group-hover:text-cyan-300 transition-colors">
                      {info.title}
                    </h3>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-slate-300 text-sm hover:text-white transition-colors whitespace-pre-line break-all block"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-slate-300 text-sm group-hover:text-white transition-colors whitespace-pre-line break-all">
                        {info.content}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="backdrop-blur-xl bg-[#040c08]/85 rounded-2xl p-6 border border-emerald-500/25">
              <h3 className="text-emerald-400 font-bold mb-4 flex items-center gap-2">
                <span>🔗</span>
                Social Links
              </h3>
              <ul className="space-y-3">
                {socialLinks.map((social, idx) => (
                  <li key={idx}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-sm text-slate-300 hover:text-cyan-300 transition-all duration-300 hover:translate-x-1.5"
                    >
                      <span className="text-emerald-400 font-bold">→</span>
                      <span>{social.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
