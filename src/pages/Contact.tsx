// src/pages/Contact.tsx
import SectionTitle from "../components/SectionTitle";

const Contact: React.FC = () => {
  return (
    <div className="py-16 animate-fade-in">
      <SectionTitle eyebrow="Reach Out" title="Contact" />
      
      <div className="mt-8 max-w-2xl">
        <p className="text-slate-300/90 leading-relaxed mb-8">
          Based in Saudi Arabia. Available for interim CFO mandates, 
          SAP finance transformations, and advisory roles.
        </p>

        <div className="grid gap-6">
          <div className="rounded-2xl border border-white/10 bg-slate-800/40 p-6 backdrop-blur-sm hover:border-emerald-400/30 transition-colors duration-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">Location</h3>
                <p className="text-slate-200 mt-1">Saudi Arabia</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-800/40 p-6 backdrop-blur-sm hover:border-emerald-400/30 transition-colors duration-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">Services</h3>
                <p className="text-slate-200 mt-1">Interim CFO · SAP Transformations · Advisory</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-800/40 p-6 backdrop-blur-sm hover:border-emerald-400/30 transition-colors duration-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">Email</h3>
                <p className="text-slate-200 mt-1">nasir3009@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-800/40 p-6 backdrop-blur-sm hover:border-emerald-400/30 transition-colors duration-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">Phone</h3>
                <p className="text-slate-200 mt-1">+966 54 250 7334</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;