import { Link, NavLink } from "react-router-dom";
import { profile } from "@/lib/profile";
import { sectionTitles, type ProfileSection } from "@/data/profileSections";

const sections: ProfileSection[] = [
  "research", "publications", "professional-activities", "talks", "teachings",
  "software", "guides", "personnel-training", "cv",
];

export default function Navbar({ dark, toggleTheme }: { dark: boolean; toggleTheme: () => void }) {
  return <header className="academic-header">
    <nav aria-label="Main navigation">
      <Link className="academic-name" to="/">{profile.name}</Link>
      {sections.map(slug => <NavLink key={slug} to={`/${slug}`}>{sectionTitles[slug]}</NavLink>)}
      <a href={`${profile.siteUrl}/lab`}>Laboratory</a>
      <button type="button" className="theme-toggle" aria-label="Toggle theme" title="Toggle theme" aria-pressed={dark} onClick={toggleTheme}>
        <span aria-hidden="true" />
      </button>
    </nav>
  </header>;
}
