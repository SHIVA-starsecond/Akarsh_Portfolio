import React from 'react';

function About() {
  const stats = [
    { number: '10+', label: 'Projects Completed' },
    { number: '9.01', label: 'B.Tech CGPA' },
    { number: '15+', label: 'Technologies' },
    { number: '100%', label: 'Dedicated' },
  ];

  const education = [
    {
      degree: 'B.Tech in Computer Science Engineering',
      field: 'VIT Bhopal University — CGPA: 9.01',
      year: 'Aug 2023 – May 2027',
    },
    {
      degree: 'Certifications & Achievements',
      field: 'Cognizant (React, GenAI, Agentic AI) & NPTEL (Business Analytics)',
      year: 'Completed',
    },
    {
      degree: 'Class XII (Senior Secondary)',
      field: 'Central Academy / CBSE — 92.6%',
      year: '2021 – 2022',
    },
    {
      degree: 'Class X (Secondary)',
      field: 'Central Academy / CBSE — 96.5%',
      year: '2019 – 2020',
    },
  ];

  const whatIDo = [
    'Build clean, fast, and responsive websites using React and Tailwind CSS',
    'Design organized databases and speed up how data is saved and loaded',
    'Create secure backend servers, login systems, and live video chat features',
    'Connect cloud tools like AWS and AI models into everyday web applications',
  ];

  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Page Title */}
        <h1 className="text-4xl lg:text-6xl font-black text-center bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent mb-16 animate-fade-in-up relative">
          About Me
          <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 w-28 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
        </h1>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-10 mb-20">
          {/* About Text - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-8">
            <div className="p-7 rounded-2xl bg-[#040c08]/80 backdrop-blur-xl border border-emerald-500/25 animate-fade-in-up">
              <h2 className="relative text-2xl font-bold text-emerald-400 mb-3 pl-4">
                Who I Am
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></div>
              </h2>
              <p className="text-base lg:text-lg text-slate-300 leading-relaxed pl-4">
                I&apos;m Akarsh Shukla, a Full Stack Engineer who loves building complete web
                applications from start to finish. I focus on making websites fast, easy to use,
                and secure behind the scenes.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#040c08]/80 backdrop-blur-xl border border-emerald-500/25 animate-fade-in-up animation-delay-200">
              <h2 className="relative text-2xl font-bold text-emerald-400 mb-3 pl-4">
                My Journey
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></div>
              </h2>
              <p className="text-base lg:text-lg text-slate-300 leading-relaxed pl-4">
                While studying Computer Science at VIT Bhopal University, I worked as a Software
                Engineering Intern at COSMIC365—where I helped make web pages load faster, improved
                server response times, and sped up database searches.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#040c08]/80 backdrop-blur-xl border border-emerald-500/25 animate-fade-in-up animation-delay-300">
              <h2 className="relative text-2xl font-bold text-emerald-400 mb-4 pl-4">
                What I Do
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></div>
              </h2>
              <ul className="space-y-3 pl-4">
                {whatIDo.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-base lg:text-lg text-slate-300 group/item hover:text-emerald-200 transition-all duration-300"
                  >
                    <span className="text-emerald-400 font-bold">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-2xl bg-[#040c08]/80 backdrop-blur-xl border border-emerald-500/25 animate-fade-in-up animation-delay-400">
              <h2 className="relative text-2xl font-bold text-emerald-400 mb-3 pl-4">
                Beyond Code
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></div>
              </h2>
              <p className="text-base lg:text-lg text-slate-300 leading-relaxed pl-4">
                Outside of regular coding, I enjoy learning how large systems are designed, working
                with cloud tools like AWS, and experimenting with new AI tools to automate everyday tasks.
              </p>
            </div>
          </div>

          {/* Stats Cards - Takes 1 column */}
          <div className="space-y-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="group relative backdrop-blur-xl bg-[#040c08]/85 border border-emerald-500/35 rounded-2xl p-8 text-center transition-all duration-500 hover:scale-105 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(16,185,129,0.22)] animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <h3 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2 group-hover:scale-105 transition-transform duration-300">
                  {stat.number}
                </h3>
                <p className="text-base font-semibold text-slate-300 group-hover:text-emerald-200 transition-colors duration-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div className="relative backdrop-blur-xl bg-[#040c08]/80 border border-emerald-500/25 rounded-3xl p-8 lg:p-14 overflow-hidden animate-fade-in-up animation-delay-500">
          <h2 className="text-3xl lg:text-4xl font-bold text-center bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-12">
            Education &amp; Certifications
          </h2>

          <div className="grid md:grid-cols-2 gap-8 relative z-10">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="group relative backdrop-blur-lg bg-black/60 rounded-2xl p-8 border border-emerald-500/25 transition-all duration-500 hover:scale-[1.03] hover:border-emerald-400/70 hover:shadow-[0_0_25px_rgba(16,185,129,0.2)]"
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-300">
                  {edu.degree}
                </h3>
                <p className="text-slate-300 mb-4 text-base">
                  {edu.field}
                </p>
                <span className="inline-block px-4 py-1.5 bg-emerald-500/15 border border-emerald-400/40 rounded-lg text-sm text-emerald-300 font-semibold">
                  {edu.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
