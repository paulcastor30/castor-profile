export const sectionTitles = {
  research: "Research",
  teachings: "Teachings",
  guides: "Guides",
  cv: "CV",
  "contact-information": "Contact Information",
  vita: "Vita",
  education: "Education",
  "work-experience": "Work Experience",
  "research-interests": "Research Interests",
  "research-description": "Research Description",
  "professional-activities": "Professional Activities",
  talks: "Talks",
  "honors-and-awards": "Honors and Awards",
  publications: "Publications",
  software: "Software",
  "personnel-training": "Personnel Training",
} as const;

export type ProfileSection = keyof typeof sectionTitles;
