// src/components/ExperienceSection.tsx
import { experienceData } from "../data/experience";

const ExperienceSection: React.FC = () => {
  return (
    <div className="mt-8 space-y-6">
      {experienceData.map((item, idx) => (
        <article
          key={`${item.company}-${item.period}`}
          className="group relative rounded-2xl border border-white/10 bg-slate-800/40 p-6 shadow-xl backdrop-blur-sm hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1 hover:border-emerald-400/30 transition-all duration-300 animate-fade-in-up"
          style={{animationDelay: `${idx * 0.1}s`}}
        >
          {/* Subtle gradient overlay on hover */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <div className="relative">
            {/* Role + company */}
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
              <h3 className="text-lg font-bold text-slate-100 group-hover:text-emerald-400 transition-colors duration-200">
                {item.role}
              </h3>
              <p className="text-sm font-semibold text-emerald-400/80 group-hover:text-emerald-400 transition-colors duration-200">
                {item.company}
              </p>
            </div>

            {/* Period + location */}
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-400 flex items-center gap-2">
              <span className="inline-block w-1 h-1 rounded-full bg-emerald-400"></span>
              {item.period}
              {item.location ? (
                <>
                  <span className="text-slate-600">·</span>
                  <span>{item.location}</span>
                </>
              ) : null}
            </p>

            {/* Bullets */}
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300 leading-relaxed">
              {item.bullets.map((bullet, index) => (
                <li key={index} className="flex items-start gap-3 group-hover:translate-x-1 transition-transform duration-200" style={{transitionDelay: `${index * 0.05}s`}}>
                  <span className="text-emerald-400 mt-1 text-xs">▹</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ExperienceSection;
