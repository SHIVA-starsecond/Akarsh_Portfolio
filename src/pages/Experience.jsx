import React from 'react';

function Experience() {
  const experiences = [
    {
      company: 'COSMIC365',
      role: 'Software Engineering Intern',
      duration: 'Feb 2024 - Aug 2024',
      location: 'Remote',
      bullets: [
        'Full Stack Development: Built scalable software modules using React.js and Node.js, reducing page load times by 30%.',
        'API Architecture: Designed RESTful APIs and optimized middleware logic, improving server response time by 40%.',
        'Database Optimization: Enhanced MySQL query performance through indexing, achieving nearly 2x faster retrieval speed.',
      ]
    },
  ];

  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Page Title & Resume Button */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-20 animate-fade-in-up relative">
          <h1 className="text-4xl lg:text-6xl font-black text-center sm:text-left bg-gradient-to-r from-emerald-400 via-green-300 to-cyan-400 bg-clip-text text-transparent">
            &gt; ./experience.log
            <div className="absolute -bottom-6 left-1/2 sm:left-0 transform -translate-x-1/2 sm:translate-x-0 w-32 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
          </h1>

          <a
            href="https://drive.google.com/file/d/1ZDs1wM9Mhsr5tkrFfcLz4OUFHOGR_XZR/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 sm:mt-0 relative px-7 py-3 font-bold text-emerald-300 rounded-xl bg-black/80 border border-emerald-400/60 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_25px_rgba(0,255,65,0.3)] transition-all duration-300 group overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2 text-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              [ cat resume.pdf ]
            </span>
          </a>
        </div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-emerald-400 before:via-cyan-400 before:to-emerald-500 before:opacity-40">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active animate-fade-in-up" style={{ animationDelay: `${idx * 200}ms` }}>
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-black bg-emerald-400 text-black shadow-[0_0_15px_rgba(0,255,65,0.6)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10 transition-transform duration-300 group-hover:scale-125 group-hover:bg-cyan-400">
                <span className="text-xs font-black">&gt;_</span>
              </div>

              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] relative backdrop-blur-xl bg-black/75 border border-emerald-500/30 rounded-2xl p-6 lg:p-8 overflow-hidden transition-all duration-500 hover:scale-105 hover:border-emerald-400 hover:shadow-[0_0_30px_rgba(0,255,65,0.2)]">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/5 to-transparent animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10">
                  <div className="flex flex-col mb-4">
                    <h3 className="text-2xl font-bold text-emerald-300 group-hover:text-cyan-300 transition-all duration-300">
                      {exp.role}
                    </h3>
                    <div className="text-lg text-emerald-400 font-semibold mt-1 flex items-center justify-between">
                      <span>@ {exp.company}</span>
                      <span className="text-xs text-cyan-300 px-3 py-1 bg-emerald-500/10 rounded-md border border-emerald-500/40">
                        {exp.location}
                      </span>
                    </div>
                    <span className="text-xs text-emerald-200/80 mt-2 bg-emerald-500/10 border border-emerald-500/20 inline-block w-max px-2.5 py-1 rounded">
                      [{exp.duration}]
                    </span>
                  </div>

                  <ul className="space-y-3 mt-6">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start text-emerald-100/80 text-sm md:text-base group/item hover:text-emerald-200 transition-colors duration-300">
                        <span className="mr-3 text-emerald-400 font-bold mt-0.5">$</span>
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
