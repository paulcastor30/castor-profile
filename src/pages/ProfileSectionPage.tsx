import { Link } from "react-router-dom";
import ProfileLayout from "./ProfileLayout";
import Teaching from "@/components/Teaching";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Publications from "@/components/Publications";
import PublicationCitations from "@/components/PublicationCitations";
import AcademicService from "@/components/AcademicService";
import { laboratory, thesisGroups } from "@/data/laboratory";
import { projects } from "@/data/projects";
import { sectionTitles, type ProfileSection } from "@/data/profileSections";
import { profile } from "@/lib/profile";

function SectionContent({ section }: { section: ProfileSection }) {
  switch (section) {
    case "contact-information":
      return <address>
          <h2>{profile.name}</h2>
          <p>Assistant Professor III</p>
          <p>{laboratory.department}<br />{laboratory.college}<br />{laboratory.university}<br />Iligan City, Philippines</p>
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <div className="profile-links"><a href={profile.orcid}>ORCID</a><a href={profile.scopus}>Scopus</a><a href={profile.github}>GitHub</a></div>
      </address>;
    case "research":
      return <>
        <SectionContent section="research-description" />
        <h2>Research interests</h2>
        <SectionContent section="research-interests" />
        <p><Link to="/lab/research">Browse laboratory projects and thesis teams</Link></p>
      </>;
    case "teachings": return <Teaching />;
    case "guides":
      return <>
        <article><h2>Undergraduate and master’s thesis process</h2>
          <p>The Department of Computer Applications maintains a thesis process guide for BSCA and MSCA students. Consult the department website for program guidance.</p>
          <a href="https://msuiit-comapps.vercel.app">Visit the Department of Computer Applications</a>
        </article>
        <article><h2>Indoor air quality monitoring with RT-Thread</h2>
          <p>This project write-up covers using an MQ-135 sensor and a CH32V208 board with RT-Thread for indoor air quality monitoring.</p>
          <a href="https://www.hackster.io/paulrodolfcastor/mq-135-co2-air-quality-using-rt-thread-os-and-ch32v208-r0-3af28e">Read the hardware and firmware guide</a>
        </article>
      </>;
    case "cv":
      return <>
        <p className="profile-links"><a href="/files/Paul-Castor-CV.pdf">Download my CV (PDF)</a>
          <a href={profile.orcid}>ORCID</a><a href={profile.scopus}>Scopus</a></p>
        <Education />
        <Experience />
        <h2>Research interests</h2>
        <SectionContent section="research-interests" />
        <h2>Honors and awards</h2>
        <p>Engineering Research and Development for Technology (ERDT) Scholar, MS in Computer Applications, MSU-IIT.</p>
        <AcademicService />
        <Publications />
      </>;
    case "vita":
      return <>
        <p>I am an Assistant Professor III in Computer Applications at MSU-IIT. I earned my master’s degree in Computer Applications in 2023 with a thesis on outdoor air quality monitoring. I now co-head the Edge Intelligence and AIoT Research Laboratory, where I advise undergraduate and master’s researchers.</p>
        <p><a href="/files/Paul-Castor-CV.pdf">Download my curriculum vitae (PDF)</a></p>
        <p><Link to="/education">Education</Link> · <Link to="/work-experience">Appointments and internship</Link> · <Link to="/publications">Publication record</Link></p>
      </>;
    case "education": return <Education showHeading={false} />;
    case "work-experience": return <Experience />;
    case "professional-activities": return <AcademicService />;
    case "publications": return <PublicationCitations />;
    case "research-interests":
      return <ul className="degree-list">
        <li>Embedded systems, edge computing, and real-time sensing</li>
        <li>Wireless sensor networks for environmental monitoring</li>
        <li>Computer vision for crop health and agricultural monitoring</li>
        <li>Wearable sensing and human-centered assistive technology</li>
      </ul>;
    case "research-description":
      return <>
        <p>I study how small computers can collect measurements and act on them where they are taken. In my campus air quality project, sensor nodes transmit outdoor readings over LoRa to a dashboard. This brings measurements from different locations into one view. <a href="https://doi.org/10.1016/j.procs.2024.03.175">Read the monitoring system paper</a>.</p>
        <p>In agriculture, I advise students who use embedded cameras and machine learning to identify signs of disease. Our <Link to="/lab/research/calamansi-disease">calamansi project</Link> explores detecting citrus greening on a small device.</p>
        <p>In assistive technology, our <Link to="/lab/research/sign-language-headset">wearable headset project</Link> recognizes American Sign Language letters. The pilot study examines feasibility, ease of use, and acceptance.</p>
      </>;
    case "talks":
      return <article><h2>DIY an Indoor Air Quality Monitoring System with RT-Thread</h2>
        <p>I presented an embedded system for monitoring indoor air quality using RT-Thread on a CH32V208 microcontroller.</p>
        <p><a href="https://www.msuiit.edu.ph/offices/acc/assets/downloads/2023-AEFC-Magazine.pdf#page=22">MSU-IIT account of the presentation (p. 22)</a> · <a href="https://www.hackster.io/paulrodolfcastor/mq-135-co2-air-quality-using-rt-thread-os-and-ch32v208-r0-3af28e">Project write-up</a></p>
      </article>;
    case "honors-and-awards":
      return <article><h2>Engineering Research and Development for Technology (ERDT) Scholar</h2>
        <p>Graduate scholarship during my Master of Science in Computer Applications at MSU-IIT. I completed the degree in March 2023.</p>
      </article>;
    case "software":
      return <>{projects.filter(project => project.repository).map(project => <article key={project.title}>
        <h2>{project.title}</h2><p>{project.desc}</p><p>{project.role} · {project.stack.join(", ")}</p>
        <p><a href={project.website}>{project.websiteLabel}</a> · <a href={project.repository}>Source code</a></p>
      </article>)}</>;
    case "personnel-training":
      return <>
        <p>I supervise undergraduate and master’s thesis research in the Department of Computer Applications at MSU-IIT.</p>
        {(["MS", "BS"] as const).map(program => <section key={program}>
          <h2>{program === "MS" ? "Master’s" : "Undergraduate"} thesis supervision</h2>
          <ul className="degree-list">{thesisGroups.filter(group => group.program === program &&
            [group.adviser, group.coAdviser, ...(group.additionalCoAdvisers ?? [])].includes(profile.name)).map(group => <li key={group.slug}>
              <Link to={`/lab/research/${group.slug}`}>{group.shortTitle}</Link><br />
              {group.researchers.join(", ")}<br />
              {group.adviser === profile.name ? "Adviser" : "Co-adviser"} · {group.graduationYear ? `Class of ${group.graduationYear}` : "Current group"}
            </li>)}</ul>
        </section>)}
      </>;
  }
}

export default function ProfileSectionPage({ section }: { section: ProfileSection }) {
  return <ProfileLayout>
    <article className={section === "publications" ? "profile-entry publication-page" : "profile-entry"}>
      <h1>{sectionTitles[section]}</h1>
      <SectionContent section={section} />
    </article>
  </ProfileLayout>;
}
