// src/pages/Experience.tsx
import SectionTitle from "../components/SectionTitle";
import ExperienceSection from "../components/ExperienceSection";

const Experience: React.FC = () => {
  return (
    <div className="py-16 animate-fade-in">
      <SectionTitle eyebrow="Career" title="Professional Experience" />
      <ExperienceSection />
    </div>
  );
};

export default Experience;