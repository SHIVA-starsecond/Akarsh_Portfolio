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
      icon: '>',
      title: 'EMAIL',
      content: 'akarshshukla.0212@gmail.com',
      link: 'mailto:akarshshukla.0212@gmail.com',
    },
    {
      icon: '>',
      title: 'PHONE',
      content: '+91 6393214690',
      link: 'tel:+916393214690',
    },
    {
      icon: '>',
      title: 'LOCATION',
      content: 'Lucknow, Uttar Pradesh\nIndia',
    },
    {
      icon: '>',
      title: 'LATENCY / RESPONSE',
      content: 'Typically responds within 24-48 hours',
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
        <h1 className="text-4xl lg:text-6xl font-black text-center bg-gradient-to-r from-emerald-400 via-green-300 to-cyan-400 bg-clip-text text-transparent mb-6 animate-fade-in-up relative">
          &gt; ./send_message.sh
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
        </h1>

        <p className="text-center text-base lg:text-lg text-emerald-100/75 max-w-2xl mx-auto mb-16 leading-relaxed animate-fade-in-up animation-delay-200">
          // Open a direct communication channel. Execute the payload below or connect directly.
        </p>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Terminal Form */}
          <div className="lg:col-span-2">
            <div className="relative backdrop-blur-xl bg-black/80 rounded-2xl p-8 lg:p-10 border border-emerald-500/35 overflow-hidden animate-fade-in-up animation-delay-300 shadow-[0_0_30px_rgba(0,255,65,0.08)]">
              {/* Terminal Bar */}
              <div className="flex items-center gap-2 pb-4 mb-6 border-b border-emerald-500/20">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/90" />
                <span className="ml-3 text-xs text-emerald-400/80">ssh akarsh@contact-node</span>
              </div>

              {/* Status Messages */}
              {status === 'success' && (
                <div className="relative mb-6 p-4 bg-emerald-500/15 border border-emerald-400/60 rounded-xl text-emerald-300 text-sm font-semibold text-center animate-fade-in-up">
                  [OK] Opening your email app to send your message to akarshshukla.0212@gmail.com.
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
                {/* Name Field */}
                <div className="group">
                  <label htmlFor="name" className="block mb-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    $ input --name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-5 py-3.5 bg-[#030a06] border border-emerald-500/35 rounded-xl text-emerald-100 placeholder-emerald-700 focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_15px_rgba(0,255,65,0.2)] transition-all duration-300"
                  />
                </div>

                {/* Email Field */}
                <div className="group">
                  <label htmlFor="email" className="block mb-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    $ input --email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    className="w-full px-5 py-3.5 bg-[#030a06] border border-emerald-500/35 rounded-xl text-emerald-100 placeholder-emerald-700 focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_15px_rgba(0,255,65,0.2)] transition-all duration-300"
                  />
                </div>

                {/* Subject Field */}
                <div className="group">
                  <label htmlFor="subject" className="block mb-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    $ input --subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="What's this about?"
                    className="w-full px-5 py-3.5 bg-[#030a06] border border-emerald-500/35 rounded-xl text-emerald-100 placeholder-emerald-700 focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_15px_rgba(0,255,65,0.2)] transition-all duration-300"
                  />
                </div>

                {/* Message Field */}
                <div className="group">
                  <label htmlFor="message" className="block mb-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    $ input --payload
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Write your message..."
                    className="w-full px-5 py-3.5 bg-[#030a06] border border-emerald-500/35 rounded-xl text-emerald-100 placeholder-emerald-700 resize-vertical focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_15px_rgba(0,255,65,0.2)] transition-all duration-300"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="group relative w-full px-8 py-4 bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-extrabold text-base rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] shadow-[0_0_20px_rgba(0,255,65,0.35)] hover:shadow-[0_0_30px_rgba(34,211,238,0.55)]"
                >
                  <span className="relative z-10">[ EXECUTE: SEND_MESSAGE ]</span>
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-6 animate-fade-in-up animation-delay-400">
            {contactInfo.map((info, idx) => (
              <div
                key={idx}
                className="group backdrop-blur-xl bg-black/75 rounded-xl p-6 border border-emerald-500/30 transition-all duration-300 hover:scale-105 hover:border-emerald-400 hover:shadow-[0_0_20px_rgba(0,255,65,0.2)]"
              >
                <div className="flex items-start gap-3">
                  <span className="text-emerald-400 font-black text-lg">{info.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-emerald-400 text-xs font-bold mb-1.5 tracking-wider group-hover:text-cyan-300 transition-colors">
                      // {info.title}
                    </h3>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-emerald-100/85 text-sm hover:text-emerald-300 transition-colors whitespace-pre-line break-all block"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-emerald-100/85 text-sm group-hover:text-emerald-300 transition-colors whitespace-pre-line break-all">
                        {info.content}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="backdrop-blur-xl bg-black/75 rounded-xl p-6 border border-emerald-500/30">
              <h3 className="text-emerald-400 text-xs font-bold mb-4 tracking-wider">
                // SOCIAL_NODES
              </h3>
              <ul className="space-y-3">
                {socialLinks.map((social, idx) => (
                  <li key={idx}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link flex items-center gap-3 text-sm text-emerald-100/80 hover:text-cyan-300 transition-all duration-300 hover:translate-x-2"
                    >
                      <span className="text-emerald-400 font-bold">$</span>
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
