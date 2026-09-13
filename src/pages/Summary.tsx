// src/pages/Summary.tsx
import SectionTitle from "../components/SectionTitle";

const Summary: React.FC = () => {
  return (
    <div className="py-16 animate-fade-in">
      <SectionTitle eyebrow="Profile" title="Executive Summary" />
      
      <div className="mt-8 space-y-6 text-slate-300/90 leading-relaxed">
        <p>
          Seasoned finance and SAP transformation leader with over 25 years of experience 
          driving ERP-enabled change, strengthening financial controls, and partnering with 
          leadership to deliver sustainable performance improvements.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="rounded-2xl border border-white/10 bg-slate-800/40 p-6 backdrop-blur-sm">
            <h3 className="text-lg font-bold text-emerald-400 mb-3">Core Expertise</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Financial Process Implementation and Continuous Process Improvement</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Financial Reporting & Process Documentation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Full Cycle Project Management</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Cost Reduction / Cost Control</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Revenue Cycle Management</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Business Transformation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Team Building & Leadership</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-800/40 p-6 backdrop-blur-sm">
            <h3 className="text-lg font-bold text-emerald-400 mb-3">Key Achievements</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>25+ years in finance & ERP leadership</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Led multi-country SAP rollouts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Extensive experience across KSA & GCC</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Multi-billion SAR turnover management</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-800/40 p-6 backdrop-blur-sm md:col-span-2">
            <h3 className="text-lg font-bold text-emerald-400 mb-3">Projects</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Multiple Full Cycle SAP ECC 6 Implementations - covering manufacturing, retail, distribution and logistics industries</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Project Management - SAP BPC and PCM Implementation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Project Management - KSA VAT Implementation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Participated in the Corporatization Project of WAPD (Water and Power Development Authority of Pakistan). Had a change to work with SGV professional services firm of Philippines on the WAPDA Project.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>SAP Roll-out project (3 Countries and 12 legal entities)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Finance Process Optimzation and Cost Reduction Project (40% reduction in head count achieved)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">▹</span>
                <span>Participated in KSA VAT E-Invoicing Project</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;