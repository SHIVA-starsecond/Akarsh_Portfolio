import React from 'react';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'VirtuSync',
      description: 'Real-time WebRTC peer-to-peer video conferencing platform with a custom Socket.IO signaling server for concurrent multi-user meeting rooms and JWT-based authentication.',
      impact: 'Achieved sub-200ms latency for video transmission across distributed networks with secure session management.',
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'Socket.IO', 'WebRTC', 'JWT'],
      link: '',
      github: 'https://github.com/SHIVA-starsecond/Virtusync',
      code: 'MOD_01 // WEBRTC',
    },
    {
      id: 2,
      title: 'Go to Market AI',
      description: 'Autonomous AI-driven lead discovery and enrichment platform using Google Gemini 2.5, headless Playwright & Cheerio scraping, and SerpApi OSINT LinkedIn data mining with Zod validation.',
      impact: 'Autonomously targets, evaluates, and scores B2B companies by strategic fit, estimated revenue, and live tech stack.',
      technologies: ['JavaScript', 'Gemini 2.5', 'Playwright', 'Cheerio', 'SerpApi', 'Zod'],
      link: '',
      github: '',
      code: 'MOD_02 // AGENT_AI',
    },
    {
      id: 3,
      title: 'Backend Ledger API',
      description: 'Scalable modular RESTful API built with separated routes, controllers, and services, featuring JWT auth, token blacklisting, transaction endpoints, and Nodemailer alerts.',
      impact: 'Delivered real-time automated transaction email notifications and comprehensive API health check routes.',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Nodemailer'],
      link: '',
      github: '',
      code: 'MOD_03 // FINTECH_API',
    },
  ];

  return (
    <section className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Page Title */}
        <h1 className="text-4xl lg:text-6xl font-black text-center bg-gradient-to-r from-emerald-400 via-green-300 to-cyan-400 bg-clip-text text-transparent mb-6 animate-fade-in-up relative">
          &gt; ls ./projects
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-40 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
        </h1>

        <p className="text-center text-base lg:text-lg text-emerald-100/75 max-w-3xl mx-auto mb-20 leading-relaxed animate-fade-in-up animation-delay-200">
          // Deployed &amp; engineered full-stack modules demonstrating scalable backends, real-time systems, and AI automation.
        </p>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="group relative backdrop-blur-xl bg-black/75 rounded-2xl p-8 border border-emerald-500/30 overflow-hidden transition-all duration-500 hover:scale-105 hover:border-emerald-400 hover:shadow-[0_0_30px_rgba(0,255,65,0.22)] animate-fade-in-up flex flex-col"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Top Module Header */}
              <div className="flex items-center justify-between text-xs text-emerald-400/80 mb-5 pb-3 border-b border-emerald-500/20">
                <span className="font-bold">{project.code}</span>
                <span className="text-cyan-400">[ACTIVE]</span>
              </div>

              {/* Project Title */}
              <h3 className="relative text-2xl font-bold text-emerald-300 mb-4 group-hover:text-cyan-300 transition-all duration-300">
                {project.title}
              </h3>

              {/* Project Description */}
              <p className="relative text-emerald-100/75 text-sm mb-5 leading-relaxed group-hover:text-emerald-100 transition-colors duration-300">
                {project.description}
              </p>

              {/* Project Impact */}
              {project.impact && (
                <div className="relative mb-6 p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 group-hover:border-cyan-400/50 transition-colors duration-300">
                  <p className="text-xs font-medium text-emerald-300">
                    <span className="text-cyan-300 font-bold mr-1.5">[IMPACT]</span>
                    {project.impact}
                  </p>
                </div>
              )}

              {/* Technologies */}
              <div className="relative flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech, techIdx) => (
                  <span
                    key={techIdx}
                    className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/35 rounded text-xs font-semibold text-emerald-300 group-hover:border-emerald-400/70 transition-all duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="flex gap-6 mt-auto pt-2">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative inline-flex items-center gap-2 text-emerald-400 text-sm font-bold group-hover:text-cyan-300 transition-colors duration-300"
                  >
                    <span>$ live_demo</span>
                    <span className="transform group-hover:translate-x-2 transition-transform duration-300">-&gt;</span>
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative inline-flex items-center gap-2 text-emerald-400 text-sm font-bold group-hover:text-cyan-300 transition-colors duration-300"
                  >
                    <span>$ github_repo</span>
                    <span className="transform group-hover:translate-x-2 transition-transform duration-300">-&gt;</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
