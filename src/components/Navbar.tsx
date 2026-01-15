// src/components/Navbar.tsx
import { Link, useLocation } from "react-router-dom";

const Navbar: React.FC = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-20 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-xl shadow-lg mb-6">
      <nav className="flex items-center justify-between py-4 px-6">
        {/* Left: name / logo */}
        <Link 
          to="/" 
          className="font-bold tracking-tight text-lg bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200"
        >
          Nasir Rashid
        </Link>

        {/* Right: section links */}
        <div className="flex items-center gap-6 text-sm text-slate-300">
          <Link 
            to="/" 
            className={`hover:text-emerald-400 transition-colors duration-200 relative group ${
              isActive('/') ? 'text-emerald-400' : ''
            }`}
          >
            Home
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-emerald-400 transition-all duration-200 ${
              isActive('/') ? 'w-full' : 'w-0 group-hover:w-full'
            }`}></span>
          </Link>
          <Link 
            to="/summary" 
            className={`hover:text-emerald-400 transition-colors duration-200 relative group ${
              isActive('/summary') ? 'text-emerald-400' : ''
            }`}
          >
            Summary
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-emerald-400 transition-all duration-200 ${
              isActive('/summary') ? 'w-full' : 'w-0 group-hover:w-full'
            }`}></span>
          </Link>
          <Link 
            to="/experience" 
            className={`hover:text-emerald-400 transition-colors duration-200 relative group ${
              isActive('/experience') ? 'text-emerald-400' : ''
            }`}
          >
            Experience
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-emerald-400 transition-all duration-200 ${
              isActive('/experience') ? 'w-full' : 'w-0 group-hover:w-full'
            }`}></span>
          </Link>
          <Link 
            to="/ventures" 
            className={`hover:text-emerald-400 transition-colors duration-200 relative group ${
              isActive('/ventures') ? 'text-emerald-400' : ''
            }`}
          >
            Ventures
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-emerald-400 transition-all duration-200 ${
              isActive('/ventures') ? 'w-full' : 'w-0 group-hover:w-full'
            }`}></span>
          </Link>
          <Link 
            to="/contact" 
            className={`hover:text-emerald-400 transition-colors duration-200 relative group ${
              isActive('/contact') ? 'text-emerald-400' : ''
            }`}
          >
            Contact
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-emerald-400 transition-all duration-200 ${
              isActive('/contact') ? 'w-full' : 'w-0 group-hover:w-full'
            }`}></span>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
