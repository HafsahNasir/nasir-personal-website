// src/components/Hero.tsx

const Hero: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10 animate-fade-in">
      {/* Text column */}
      <div className="flex-1">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400 animate-slide-in-left">
          Finance & SAP Transformation Leader
        </p>

        <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-slate-50 via-emerald-100 to-cyan-100 bg-clip-text text-transparent animate-slide-in-left" style={{animationDelay: '0.1s'}}>
          Nasir Rashid
        </h1>

        <p className="mt-4 text-lg text-slate-300/90 max-w-xl leading-relaxed animate-slide-in-left" style={{animationDelay: '0.2s'}}>
          Interim / Fractional CFO and SAP Program Director with two decades of
          experience leading ERP-enabled finance transformations, strengthening
          governance, and driving performance in complex organisations.
        </p>

        {/* CTA buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-4 animate-slide-in-left" style={{animationDelay: '0.3s'}}>
          {/* Download CV */}
          <a
            href="/Nasir-Rashid-Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105 transition-all duration-200"
          >
            <svg className="w-4 h-4 mr-2 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download CV
          </a>

          {/* Scroll to contact section */}
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold border-2 border-emerald-400/50 text-slate-200 hover:border-emerald-400 hover:bg-emerald-400/10 hover:scale-105 transition-all duration-200 backdrop-blur"
          >
            Contact
          </a>
        </div>
      </div>

      {/* Optional right column – glassmorphism highlight card */}
      <div className="md:w-72 animate-slide-in-right">
        <div className="group rounded-3xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 p-6 shadow-xl backdrop-blur-sm hover:shadow-emerald-500/20 hover:border-emerald-400/50 transition-all duration-300 hover:scale-105">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
              Snapshot
            </p>
          </div>
          <ul className="space-y-3 text-sm text-slate-200">
            <li className="flex items-start gap-2 group-hover:translate-x-1 transition-transform duration-200">
              <span className="text-emerald-400 mt-0.5">▹</span>
              <span>25+ years in finance & ERP</span>
            </li>
            <li className="flex items-start gap-2 group-hover:translate-x-1 transition-transform duration-200" style={{transitionDelay: '0.05s'}}>
              <span className="text-emerald-400 mt-0.5">▹</span>
              <span>Led multi-country SAP rollouts</span>
            </li>
            <li className="flex items-start gap-2 group-hover:translate-x-1 transition-transform duration-200" style={{transitionDelay: '0.1s'}}>
              <span className="text-emerald-400 mt-0.5">▹</span>
              <span>Experience across KSA & GCC</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Hero;
