// src/components/SectionTitle.tsx

type SectionTitleProps = {
  eyebrow?: string; // small label above the title
  title: string;
};

const SectionTitle: React.FC<SectionTitleProps> = ({ eyebrow, title }) => {
  return (
    <div>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400 animate-pulse">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;
