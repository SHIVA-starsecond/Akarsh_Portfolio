import React from 'react';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'VirtuSync',
      category: 'Real-Time Video App',
      description: 'A live video calling platform where people can join private meeting rooms, chat, and stream video directly with smooth performance.',
      impact: 'Delivers fast peer-to-peer video with under 200ms delay and secure user login.',
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'Socket.IO', 'WebRTC', 'JWT'],
      link: '',
      github: 'https://github.com/SHIVA-starsecond/Virtusync',
      icon: '📹',
    },
    {
      id: 2,
      title: 'Go to Market AI',
      category: 'AI Automation Tool',
      description: 'An intelligent AI system that searches the web for companies, checks their websites and tech stack, and gathers verified business contact details automatically.',
      impact: 'Uses Google Gemini 2.5 to score and rank potential business leads automatically.',
      technologies: ['JavaScript', 'Gemini 2.5', 'Playwright', 'Cheerio', 'SerpApi', 'Zod'],
      link: '',
      github: '',
      icon: '🤖',
    },
    {
      id: 3,
      title: 'Backend Ledger API',
      category: 'Secure Backend API',
      description: 'A structured backend service with user authentication, secure logout protection, transaction tracking, and automatic email alerts.',
      impact: 'Sends instant email updates on every transaction and monitors server health automatically.',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Nodemailer'],
      link: '',
      github: '',
      icon: '💳',
    },
  ];

  return (
    <section className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Page Title */}
        <h1 className="text-4xl lg:text-6xl font-black text-center bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent mb-6 animate-fade-in-up relative">
          My Projects
          <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
        </h1>

        <p className="text-center text-base lg:text-lg text-slate-300 max-w-2xl mx-auto mb-16 leading-relaxed animate-fade-in-up animation-delay-200">
          Here are the projects I&apos;ve built—from real-time video meetings to AI-powered tools and secure backend APIs.
        </p>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="group relative backdrop-blur-xl bg-[#040c08]/85 rounded-3xl p-8 border border-emerald-500/25 overflow-hidden transition-all duration-500 hover:scale-[1.03] hover:border-emerald-400/70 hover:shadow-[0_0_35px_rgba(16,185,129,0.22)] animate-fade-in-up flex flex-col"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Icon & Category */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-4xl transform group-hover:scale-110 transition-transform duration-300">
                  {project.icon}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-xs font-semibold text-emerald-300">
                  {project.category}
                </span>
              </div>

              {/* Project Title */}
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors duration-300">
                {project.title}
              </h3>

              {/* Project Description */}
              <p className="text-slate-300 text-sm mb-5 leading-relaxed flex-1">
                {project.description}
              </p>

              {/* Project Impact */}
              {project.impact && (
                <div className="mb-6 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                  <p className="text-xs font-medium text-emerald-200 leading-relaxed">
                    <span className="text-cyan-300 font-bold mr-1">Highlight:</span>
                    {project.impact}
                  </p>
                </div>
              )}

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech, techIdx) => (
                  <span
                    key={techIdx}
                    className="px-3 py-1 bg-black/60 border border-emerald-500/35 rounded-full text-xs font-mono font-semibold text-emerald-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="flex gap-6 pt-2">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-emerald-400 font-bold hover:text-cyan-300 transition-colors duration-300"
                  >
                    <span>View Live Site</span>
                    <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">→</span>
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-emerald-400 font-bold hover:text-cyan-300 transition-colors duration-300"
                  >
                    <span>View on GitHub</span>
                    <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">→</span>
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
