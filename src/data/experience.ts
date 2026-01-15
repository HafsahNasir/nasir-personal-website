// src/data/experience.ts

export type ExperienceItem = {
  role: string;
  company: string;
  location?: string;
  period: string;
  bullets: string[];
};

export const experienceData: ExperienceItem[] = [
  {
    role: "Senior Vice President – Finance",
    company: "Binzagr Company",
    location: "Jeddah, KSA",
    period: "2019 – Present",
    bullets: [
      "Lead finance function for a large regional group with multi-billion SAR turnover.",
      "Partner with CEO and Board on strategy, capital allocation, and performance management.",
      "Sponsor SAP S/4HANA and finance transformation initiatives to strengthen governance and controls.",
    ],
  },
  {
    role: "Senior Financial & Systems Controller",
    company: "Binzagr Company",
    location: "Jeddah, KSA",
    period: "2011 – 2019",
    bullets: [
      "Owned finance systems, reporting, and process optimisation across business units.",
      "Led major ERP upgrades and integration of new business lines into group reporting.",
      "Implemented governance frameworks, policies, and internal control improvements.",
    ],
  },
  {
    role: "SAP Finance Team Lead / Earlier Roles",
    company: "Various Roles",
    period: "2000 – 2011",
    bullets: [
      "Led SAP finance stream and core FI/CO implementations in multi-entity environments.",
      "Delivered end-to-end ERP rollouts and stabilisation across multiple geographies.",
      "Provided finance business partnering, budgeting, and performance analysis support.",
    ],
  },
];
