import { Link, NavLink } from "react-router-dom";
import { profile } from "@/lib/profile";
import { sectionTitles, type ProfileSection } from "@/data/profileSections";

const sections: ProfileSection[] = [
  "research", "publications", "professional-activities", "talks", "teachings",
  "software", "guides", "personnel-training", "cv",
];

export default function Navbar() {
  return <>
      <NavLink className="academic-name" to="/" end>{profile.name}</NavLink>
      {sections.map(slug => <NavLink key={slug} to={`/${slug}`}>{sectionTitles[slug]}</NavLink>)}
      <Link to="/lab">Laboratory</Link>
  </>;
}
