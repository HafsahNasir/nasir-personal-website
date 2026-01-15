// src/pages/Ventures.tsx
import SectionTitle from "../components/SectionTitle";

type VentureItem = {
  company: string;
  role: string;
  description: string;
  subtitle?: string;
};

const ventures: VentureItem[] = [
  {
    company: "Novallect Information Technology L.L.C",
    role: "Co-founder and CEO",
    description: "Novallect Information Technology is a Dubai-based enterprise consulting firm specializing in SAP solutions, digital transformation, ERP optimization, and large-scale business process improvement. We draw on more than two decades of hands-on experience with multinational corporations to help organizations upgrade their systems, streamline operations, strengthen governance, and modernize their technology landscape.",
  },
  {
    company: "Anwaar Group",
    role: "Director",
    description: "As Associate Director with Anwaar Group, I advise on enterprise-wide, technology-driven transformation, guiding leadership through strategic planning, operational optimisation, and finance-centric initiatives. My work supports the organisation in building future-ready capabilities and realising measurable business outcomes.",
  },
  {
    company: "Munaafa Investments (Private) Limited",
    role: "Co-founder and Director",
    description: "Munaafa Investments (Private) Limited is Licensed by the Securities and Exchange Commission of Pakistan (SECP) to Act as a Securities Adviser and Futures Adviser. Munaafa Investments is a New-Age Advisory Firm That Provides Best Investment Advisory Service To High-Achieving Professionals In Their Mid-Career.",
  },
  {
    company: "Rizwan & Company Chartered Accountants",
    role: "Executive Director & Head of ERP",
    subtitle: "(Member Firm of Allinial Group)",
    description: "As Executive Director & Head of ERP, I lead SAP-driven transformations across multi-entity groups end-to-end — from blueprinting through post-go-live optimisation. My focus is on harmonising and optimising business processes, delivering scalable ERP rollouts, and developing high-performing teams to drive sustainable digital change.",
  },

];

const Ventures: React.FC = () => {
  return (
    <div className="py-16 animate-fade-in">
      <SectionTitle eyebrow="Current" title="Ventures & Leadership" />
      
      <p className="mt-6 text-slate-300/90 leading-relaxed">
        Currently leading and advising multiple ventures focused on finance transformation, 
        technology innovation, and strategic growth across the GCC region.
      </p>

      <div className="mt-10 space-y-6">
        {ventures.map((venture, idx) => (
          <article
            key={venture.company}
            className="group relative rounded-2xl border border-white/10 bg-slate-800/40 p-6 shadow-xl backdrop-blur-sm hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1 hover:border-emerald-400/30 transition-all duration-300 animate-fade-in-up"
            style={{animationDelay: `${idx * 0.1}s`}}
          >
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="relative">
              {/* Header: Company + Role */}
              <div className="mb-3">
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors duration-200">
                  {venture.company}
                </h3>
                {venture.subtitle && (
                  <p className="text-xs text-slate-400 italic mt-1">
                    {venture.subtitle}
                  </p>
                )}
                <p className="text-sm font-semibold text-emerald-400/90 mt-2">
                  {venture.role}
                </p>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-300 leading-relaxed">
                {venture.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Ventures;