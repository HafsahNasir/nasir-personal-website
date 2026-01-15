// src/components/BackgroundDecor.tsx

const BackgroundDecor: React.FC = () => {
  return (
    <>
      {/* Top-left glow - emerald */}
      <div className="pointer-events-none absolute -top-40 -left-32 h-96 w-96 rounded-full bg-emerald-500/30 blur-3xl opacity-60 animate-float" />
      
      {/* Top-right accent */}
      <div className="pointer-events-none absolute top-20 -right-20 h-72 w-72 rounded-full bg-cyan-500/25 blur-3xl opacity-50 animate-float-delayed" />

      {/* Middle-right glow - cyan */}
      <div className="pointer-events-none absolute top-1/3 -right-32 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl opacity-70 animate-pulse-slow" />

      {/* Bottom-left glow */}
      <div className="pointer-events-none absolute -bottom-48 -left-20 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl opacity-60 animate-float" />
      
      {/* Bottom-center glow - mix */}
      <div className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-gradient-to-r from-emerald-500/15 to-cyan-500/15 blur-3xl opacity-70 animate-pulse-slow" />
      
      {/* Floating orbs */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-48 w-48 rounded-full bg-emerald-300/10 blur-2xl opacity-80 animate-float-slow" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/3 h-56 w-56 rounded-full bg-cyan-300/10 blur-2xl opacity-80 animate-float-delayed" />
    </>
  );
};

export default BackgroundDecor;
