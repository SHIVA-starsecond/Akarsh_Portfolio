import React from 'react';
import { Link } from 'react-router-dom';
import Hero3D from '../components/Hero3D';
import SkillsParticles from '../components/SkillsParticles';

function Home() {
  return (
    <section className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Hero Content */}
            <div className="space-y-7 animate-fade-in-up">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/35 text-xs font-mono font-semibold text-emerald-300 tracking-wide">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Available for Software Engineering Roles</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-black bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent leading-tight animate-gradient">
                Hi, I&apos;m Akarsh
              </h1>

              <p className="text-xl lg:text-2xl font-bold text-cyan-300">
                Full Stack Engineer | MERN &amp; SQL Developer
              </p>

              <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
                I build fast, secure, and user-friendly websites and apps—from clean React
                screens to reliable backend servers, databases, and live video tools.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/projects"
                  className="px-8 py-4 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-extrabold rounded-2xl transition-all duration-300 hover:scale-105 shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:shadow-[0_0_35px_rgba(34,211,238,0.6)]"
                >
                  View My Work
                </Link>

                <Link
                  to="/contact"
                  className="px-8 py-4 bg-[#040c08]/80 backdrop-blur-sm text-emerald-300 font-bold rounded-2xl border border-emerald-500/45 transition-all duration-300 hover:scale-105 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(16,185,129,0.25)]"
                >
                  Get In Touch
                </Link>
              </div>
            </div>

            {/* Hero 3D Cyber Cube */}
            <div className="flex justify-center lg:justify-end animate-fade-in-up animation-delay-300 h-[480px] w-full cursor-pointer">
              <Hero3D />
            </div>
          </div>
        </div>
      </div>

      {/* Featured Projects Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="relative backdrop-blur-xl bg-[#040c08]/75 rounded-3xl border border-emerald-500/25 p-8 lg:p-14 overflow-hidden shadow-[0_0_40px_rgba(16,185,129,0.08)]">
          <h2 className="text-3xl lg:text-5xl font-black text-center bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Featured Projects
          </h2>
          <p className="text-center text-slate-400 max-w-2xl mx-auto mb-12">
            A quick look at the main applications and backend systems I have built.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            {/* Project Card 1 */}
            <div className="group relative backdrop-blur-lg bg-black/60 rounded-2xl p-8 border border-emerald-500/25 transition-all duration-500 hover:scale-[1.03] hover:border-emerald-400/70 hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] animate-fade-in-up flex flex-col">
              <div className="text-4xl mb-4">📹</div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
                VirtuSync
              </h3>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed flex-1">
                A live video calling app where multiple people can join secure rooms and talk in real time with minimal lag.
              </p>
              <a
                href="https://github.com/SHIVA-starsecond/Virtusync"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-400 font-semibold group-hover:text-cyan-300 transition-colors"
              >
                View on GitHub
                <span className="transform group-hover:translate-x-1.5 transition-transform">→</span>
              </a>
            </div>

            {/* Project Card 2 */}
            <div className="group relative backdrop-blur-lg bg-black/60 rounded-2xl p-8 border border-emerald-500/25 transition-all duration-500 hover:scale-[1.03] hover:border-emerald-400/70 hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] animate-fade-in-up animation-delay-200 flex flex-col">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
                Go to Market AI
              </h3>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed flex-1">
                An AI helper that automatically finds companies online, checks what tools they use, and organizes business contact info.
              </p>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-emerald-400 font-semibold group-hover:text-cyan-300 transition-colors"
              >
                Learn More
                <span className="transform group-hover:translate-x-1.5 transition-transform">→</span>
              </Link>
            </div>

            {/* Project Card 3 */}
            <div className="group relative backdrop-blur-lg bg-black/60 rounded-2xl p-8 border border-emerald-500/25 transition-all duration-500 hover:scale-[1.03] hover:border-emerald-400/70 hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] animate-fade-in-up animation-delay-400 flex flex-col">
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
                Backend Ledger API
              </h3>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed flex-1">
                A secure backend service that handles user login, tracks money transactions, and sends instant email updates.
              </p>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-emerald-400 font-semibold group-hover:text-cyan-300 transition-colors"
              >
                Learn More
                <span className="transform group-hover:translate-x-1.5 transition-transform">→</span>
              </Link>
            </div>
          </div>

          <div className="text-center mt-12 relative z-10">
            <Link
              to="/projects"
              className="inline-block px-8 py-4 bg-emerald-500/10 text-emerald-300 font-bold rounded-2xl border border-emerald-400/50 transition-all duration-300 hover:scale-105 hover:bg-emerald-500/20 hover:border-cyan-400 hover:text-cyan-300"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <h2 className="text-3xl lg:text-5xl font-black text-center bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-4">
          Skills &amp; Technologies
        </h2>
        <p className="text-center text-slate-400 max-w-xl mx-auto mb-10">
          Drag to rotate and explore the languages, frameworks, and tools I work with.
        </p>
        <SkillsParticles />
      </div>
    </section>
  );
}

export default Home;
