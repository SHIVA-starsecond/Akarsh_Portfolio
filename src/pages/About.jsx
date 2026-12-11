import React from 'react';

function About() {
  const stats = [
    { number: '10+', label: 'Projects Completed' },
    { number: '9.01', label: 'CGPA (B.Tech CSE)' },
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
      year: 'Verified',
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
    'Build scalable MERN stack applications and responsive React interfaces',
    'Design SQL/NoSQL database schemas and optimize query performance',
    'Architect secure RESTful APIs with JWT auth and real-time WebRTC/Socket.IO',
    'Integrate AWS (S3), Docker, and AI pipelines into production workflows',
  ];

  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Page Title */}
        <h1 className="text-4xl lg:text-6xl font-black text-center bg-gradient-to-r from-emerald-400 via-green-300 to-cyan-400 bg-clip-text text-transparent mb-20 animate-fade-in-up relative">
          &gt; cat ./about_me.md
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
        </h1>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-12 mb-20">
          {/* About Text - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-10">
            {/* Who I Am */}
            <div className="p-7 rounded-xl bg-black/70 border border-emerald-500/30 animate-fade-in-up">
              <h2 className="relative text-2xl font-bold text-emerald-400 mb-4 pl-5">
                01 // WHO_I_AM
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></div>
              </h2>
              <p className="text-base lg:text-lg text-emerald-100/80 leading-relaxed pl-5">
                I&apos;m Akarsh Shukla, a Full Stack Engineer experienced in building scalable MERN stack
                applications and SQL database schemas. I specialize in frontend optimization, RESTful
                API design, and WebRTC real-time communication.
              </p>
            </div>

            {/* My Journey */}
            <div className="p-7 rounded-xl bg-black/70 border border-emerald-500/30 animate-fade-in-up animation-delay-200">
              <h2 className="relative text-2xl font-bold text-emerald-400 mb-4 pl-5">
                02 // MY_JOURNEY
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></div>
              </h2>
              <p className="text-base lg:text-lg text-emerald-100/80 leading-relaxed pl-5">
                While pursuing my B.Tech in Computer Science at VIT Bhopal University, I gained hands-on
                industry experience as a Software Engineering Intern at COSMIC365—optimizing frontend
                load times, API middleware, and MySQL query performance across the full stack.
              </p>
            </div>

            {/* What I Do */}
            <div className="p-7 rounded-xl bg-black/70 border border-emerald-500/30 animate-fade-in-up animation-delay-300">
              <h2 className="relative text-2xl font-bold text-emerald-400 mb-4 pl-5">
                03 // WHAT_I_DO
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></div>
              </h2>
              <ul className="space-y-3 pl-5">
                {whatIDo.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-base lg:text-lg text-emerald-100/80 group/item hover:text-emerald-300 transition-all duration-300 hover:translate-x-2"
                  >
                    <span className="text-emerald-400 font-bold group-hover/item:text-cyan-300">$&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Beyond Code */}
            <div className="p-7 rounded-xl bg-black/70 border border-emerald-500/30 animate-fade-in-up animation-delay-400">
              <h2 className="relative text-2xl font-bold text-emerald-400 mb-4 pl-5">
                04 // BEYOND_CODE
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></div>
              </h2>
              <p className="text-base lg:text-lg text-emerald-100/80 leading-relaxed pl-5">
                I&apos;m passionate about system design, AWS cloud integration, and secure coding practices.
                Outside coursework and development, I explore Generative &amp; Agentic AI workflows and
                continuously sharpen my problem-solving skills.
              </p>
            </div>
          </div>

          {/* Stats Cards - Takes 1 column */}
          <div className="space-y-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="group relative backdrop-blur-xl bg-black/75 border border-emerald-500/40 rounded-xl p-8 text-center transition-all duration-500 hover:scale-105 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(0,255,65,0.25)] animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/15 to-cyan-500/15 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>

                <h3 className="relative text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </h3>
                <p className="relative text-sm lg:text-base font-bold text-emerald-200/80 uppercase tracking-wider group-hover:text-emerald-300 transition-colors duration-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div className="relative backdrop-blur-xl bg-black/75 border border-emerald-500/30 rounded-2xl p-8 lg:p-14 overflow-hidden animate-fade-in-up animation-delay-500">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/5 to-transparent animate-shimmer"></div>

          <h2 className="relative text-3xl lg:text-4xl font-bold text-center bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-12">
            &gt; Education_&_Certifications
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 relative z-10">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="group relative backdrop-blur-lg bg-[#040c08]/90 rounded-xl p-8 border border-emerald-500/30 transition-all duration-500 hover:scale-105 hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(0,255,65,0.2)]"
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 rounded-t-xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                <h3 className="text-xl font-bold text-emerald-300 mb-3 group-hover:text-cyan-300 transition-all duration-300">
                  {edu.degree}
                </h3>
                <p className="text-emerald-100/80 mb-4 text-sm lg:text-base">
                  {edu.field}
                </p>
                <span className="inline-block px-4 py-1.5 bg-emerald-500/15 border border-emerald-400/50 rounded-md text-xs text-emerald-300 font-bold tracking-wider">
                  [{edu.year}]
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
