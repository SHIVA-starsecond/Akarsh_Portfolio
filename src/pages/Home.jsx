import React from 'react';
import { Link } from 'react-router-dom';
import Hero3D from '../components/Hero3D';
import SkillsParticles from '../components/SkillsParticles';

function Home() {
  return (
    <section className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Hero Terminal Content */}
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/40 text-xs font-semibold text-emerald-300 tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>SYSTEM_ONLINE // root@akarsh-shukla:~$ whoami</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-black bg-gradient-to-r from-emerald-400 via-green-300 to-cyan-400 bg-clip-text text-transparent leading-tight animate-gradient">
                Hi, I&apos;m Akarsh
                <span className="inline-block w-3 h-10 lg:h-14 ml-2 align-middle bg-emerald-400 animate-blink" />
              </h1>

              <p className="text-xl lg:text-2xl font-bold text-cyan-300">
                &gt; Full Stack Engineer | MERN &amp; SQL | System Design
              </p>

              <div className="p-5 rounded-xl bg-black/70 border border-emerald-500/30 shadow-[0_0_25px_rgba(0,255,65,0.08)]">
                <p className="text-base lg:text-lg text-emerald-100/85 leading-relaxed">
                  <span className="text-emerald-400 font-bold">$ </span>
                  Experienced in building scalable MERN stack applications, SQL database schemas,
                  RESTful APIs, and WebRTC real-time features with AWS cloud integration.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/projects"
                  className="group relative px-7 py-4 bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-extrabold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(0,255,65,0.4)] hover:shadow-[0_0_32px_rgba(34,211,238,0.6)]"
                >
                  <span className="relative z-10">[ ./view_projects ]</span>
                </Link>

                <Link
                  to="/contact"
                  className="group relative px-7 py-4 bg-black/75 backdrop-blur-sm text-emerald-300 font-bold rounded-xl border border-emerald-500/50 overflow-hidden transition-all duration-300 hover:scale-105 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                >
                  <span className="relative z-10">[ ./get_in_touch ]</span>
                </Link>
              </div>
            </div>

            {/* Hero 3D Cyber Cube */}
            <div className="flex justify-center lg:justify-end animate-fade-in-up animation-delay-300 h-[500px] w-full cursor-pointer">
              <Hero3D />
            </div>
          </div>
        </div>
      </div>

      {/* Featured Projects Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        <div className="relative backdrop-blur-xl bg-black/70 rounded-2xl border border-emerald-500/30 p-8 lg:p-14 overflow-hidden shadow-[0_0_40px_rgba(0,255,65,0.08)]">
          {/* Terminal Window Top Bar */}
          <div className="flex items-center justify-between pb-6 mb-10 border-b border-emerald-500/25">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/90" />
              <span className="ml-3 text-xs text-emerald-400/80 font-semibold">
                ~/featured_projects --exec
              </span>
            </div>
            <span className="text-xs text-cyan-400/80">[3_ACTIVE_MODULES]</span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-black text-center bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-12 relative">
            &gt; Featured_Projects
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            {/* Project Card 1 */}
            <div className="group relative backdrop-blur-lg bg-[#040c08]/90 rounded-xl p-8 border border-emerald-500/25 overflow-hidden transition-all duration-500 hover:scale-105 hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(0,255,65,0.2)] animate-fade-in-up">
              <div className="text-xs text-emerald-400/70 mb-3 font-semibold">[01 // REALTIME_P2P]</div>
              <h3 className="text-2xl font-bold text-emerald-300 mb-4 group-hover:text-cyan-300 transition-colors relative z-10">
                VirtuSync
              </h3>
              <p className="text-emerald-100/75 text-sm mb-6 leading-relaxed relative z-10">
                Real-time WebRTC peer-to-peer video conferencing platform with Socket.IO signaling and JWT security.
              </p>
              <a
                href="https://github.com/SHIVA-starsecond/Virtusync"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-400 text-sm font-bold group-hover:text-cyan-300 transition-colors relative z-10"
              >
                $ git_repo
                <span className="transform group-hover:translate-x-2 transition-transform">-&gt;</span>
              </a>
            </div>

            {/* Project Card 2 */}
            <div className="group relative backdrop-blur-lg bg-[#040c08]/90 rounded-xl p-8 border border-emerald-500/25 overflow-hidden transition-all duration-500 hover:scale-105 hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(0,255,65,0.2)] animate-fade-in-up animation-delay-200">
              <div className="text-xs text-emerald-400/70 mb-3 font-semibold">[02 // AI_PIPELINE]</div>
              <h3 className="text-2xl font-bold text-emerald-300 mb-4 group-hover:text-cyan-300 transition-colors relative z-10">
                Go to Market AI
              </h3>
              <p className="text-emerald-100/75 text-sm mb-6 leading-relaxed relative z-10">
                Autonomous B2B lead discovery and enrichment pipeline powered by Gemini 2.5, Playwright, and SerpApi.
              </p>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-emerald-400 text-sm font-bold group-hover:text-cyan-300 transition-colors relative z-10"
              >
                $ inspect_module
                <span className="transform group-hover:translate-x-2 transition-transform">-&gt;</span>
              </Link>
            </div>

            {/* Project Card 3 */}
            <div className="group relative backdrop-blur-lg bg-[#040c08]/90 rounded-xl p-8 border border-emerald-500/25 overflow-hidden transition-all duration-500 hover:scale-105 hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(0,255,65,0.2)] animate-fade-in-up animation-delay-400">
              <div className="text-xs text-emerald-400/70 mb-3 font-semibold">[03 // LEDGER_API]</div>
              <h3 className="text-2xl font-bold text-emerald-300 mb-4 group-hover:text-cyan-300 transition-colors relative z-10">
                Backend Ledger API
              </h3>
              <p className="text-emerald-100/75 text-sm mb-6 leading-relaxed relative z-10">
                Modular Node.js &amp; Express RESTful API with JWT blacklisting, transactions, and Nodemailer alerts.
              </p>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-emerald-400 text-sm font-bold group-hover:text-cyan-300 transition-colors relative z-10"
              >
                $ inspect_module
                <span className="transform group-hover:translate-x-2 transition-transform">-&gt;</span>
              </Link>
            </div>
          </div>

          <div className="text-center mt-12 relative z-10">
            <Link
              to="/projects"
              className="inline-block px-8 py-4 bg-emerald-500/10 backdrop-blur-sm text-emerald-300 font-bold rounded-xl border border-emerald-400/60 transition-all duration-300 hover:scale-105 hover:bg-emerald-500/20 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_25px_rgba(0,255,65,0.25)]"
            >
              [ ls -la ./all_projects ]
            </Link>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        <h2 className="text-3xl lg:text-5xl font-black text-center bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-16 relative">
          &gt; Tech_Stack_Matrix
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
        </h2>
        <SkillsParticles />
      </div>
    </section>
  );
}

export default Home;
