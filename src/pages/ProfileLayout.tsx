import { useState, type ReactNode } from "react";
import { BookOpen, Github, Landmark, Mail, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Portrait from "@/components/Portrait";
import { profile } from "@/lib/profile";
import AcademicSite from "@/components/AcademicSite";

export default function ProfileLayout({ children }: { children: ReactNode }) {
  const [linksOpen, setLinksOpen] = useState(false);
  return <AcademicSite label="Main navigation" navigation={<Navbar />}>
    <div className="academic-layout">
      <aside className="academic-author" aria-label="Author profile">
        <Portrait name={profile.name} className="academic-portrait" />
        <div><h2>{profile.name}</h2>
          <p>Assistant Professor III, Department of Computer Applications, MSU-IIT</p>
        </div>
        <button type="button" className="author-links-toggle" aria-expanded={linksOpen} aria-controls="author-links"
          onClick={() => setLinksOpen(!linksOpen)}>Profile links</button>
        <ul id="author-links" data-open={linksOpen}>
          <li><MapPin /> Iligan City, Philippines</li>
          <li><Mail /><a href={`mailto:${profile.email}`}>Email</a></li>
          <li><BookOpen /><a href={profile.orcid}>ORCID</a></li>
          <li><Landmark /><a href={profile.scopus}>Scopus</a></li>
          <li><Github /><a href={profile.github}>GitHub</a></li>
        </ul>
      </aside>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
    </div>
    <footer className="academic-footer">© {new Date().getFullYear()} {profile.name}</footer>
  </AcademicSite>;
}
