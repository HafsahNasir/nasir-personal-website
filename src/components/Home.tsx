// src/components/Home.tsx

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
      {/* Profile picture */}
      <div className="w-48 h-48 rounded-full border-4 border-emerald-400/30 shadow-2xl shadow-emerald-500/20 mb-8 overflow-hidden backdrop-blur-sm animate-slide-in-left">
        <img 
          src="/main_profile_pic.png" 
          alt="Nasir Rashid" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Name */}
      <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-slate-50 via-emerald-100 to-cyan-100 bg-clip-text text-transparent mb-6 animate-slide-in-left" style={{animationDelay: '0.1s'}}>
        Nasir Rashid
      </h1>

      {/* Overview paragraph */}
      <p className="text-xl text-slate-300/90 max-w-2xl text-center leading-relaxed animate-slide-in-left" style={{animationDelay: '0.2s'}}>
        Finance & SAP transformation leader with over 20 years of experience driving ERP-enabled change, 
        strengthening financial controls, and partnering with leadership to deliver sustainable performance 
        improvements across complex organizations in the GCC region.
      </p>

      {/* CTA */}
      <div className="mt-10 flex items-center gap-4 animate-slide-in-left" style={{animationDelay: '0.3s'}}>
        <a
          href="/Nasir-Rashid-Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-semibold bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105 transition-all duration-200"
        >
          <svg className="w-5 h-5 mr-2 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download CV
        </a>

        {/* LinkedIn Button */}
        <a
          href="https://www.linkedin.com/in/nasirrashid/"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center justify-center rounded-full p-4 border-2 border-emerald-400/50 text-slate-200 hover:border-emerald-400 hover:bg-emerald-400/10 hover:scale-110 transition-all duration-200 backdrop-blur shadow-lg shadow-emerald-500/20"
          title="Connect on LinkedIn"
        >
          <svg className="w-6 h-6 text-emerald-400 group-hover:text-emerald-300 transition-colors duration-200" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Home;