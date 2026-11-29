import { Link, NavLink, Outlet } from "react-router-dom";
import AcademicSite from "./AcademicSite";
import { laboratory } from "@/data/laboratory";

export default function LabLayout() {
  const navigation = <>
    <NavLink className="academic-name" end to="/lab">Edge Intelligence &amp; AIoT</NavLink>
    <NavLink to="/lab/research">Research</NavLink>
    <NavLink to="/lab/people">People</NavLink>
    <NavLink to="/lab/contact">Contact</NavLink>
  </>;
  return <AcademicSite label="Laboratory navigation" navigation={navigation}>
    <a className="skip-link" href="/lab/contact">Go directly to lab contact</a>
    <div className="academic-layout lab-content">
      <main id="main-content" className="academic-reading" tabIndex={-1}><Outlet /></main>
    </div>
    <footer className="academic-footer lab-footer">
      <p>{laboratory.name}</p>
      <Link to="/">Paul Castor’s personal portfolio</Link>
    </footer>
  </AcademicSite>;
}
