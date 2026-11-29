import { Link } from "react-router-dom";
import ProfileLayout from "./ProfileLayout";
import Teaching from "@/components/Teaching";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Publications from "@/components/Publications";
import PublicationCitations from "@/components/PublicationCitations";
import AcademicService from "@/components/AcademicService";
import { laboratory, thesisGroups } from "@/data/laboratory";
import { compareMemberships } from "@/data/people";
import { projects } from "@/data/projects";
import { courses, studentProjectGroups } from "@/data/studentProjects";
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
        <h2>Research Interests</h2>
        <ul className="degree-list">
          <li>Edge Computing</li>
          <li>Artificial Intelligence</li>
          <li>Internet of Things</li>
          <li>Mechatronics</li>
          <li>Networked Sensing Systems</li>
        </ul>
        <h2>Research Description</h2>
        <SectionContent section="research-description" />
        <p><Link to="/lab/research">Browse laboratory projects and thesis teams</Link></p>
      </>;
    case "teachings": return <Teaching headingLevel="h2" />;
    case "guides":
      return <>
        <section id="guides-and-resources" aria-labelledby="guides-and-resources-title">
          <h2 id="guides-and-resources-title">Guides and Resources</h2>
          <div className="grid gap-6">
            <article>
              <h3 className="mb-2">Undergraduate and master’s thesis process</h3>
              <p>The Department of Computer Applications maintains this guide for BSCA and MSCA students.</p>
              <a href="https://msuiit-comapps.vercel.app">Visit the Department of Computer Applications</a>
            </article>
            <article>
              <h3 className="mb-2">Indoor air quality monitoring with RT-Thread</h3>
              <p>In my project write-up, I explain how I used an MQ-135 sensor and a CH32V208 board with RT-Thread for indoor air quality monitoring.</p>
              <a href="https://www.hackster.io/paulrodolfcastor/mq-135-co2-air-quality-using-rt-thread-os-and-ch32v208-r0-3af28e">Read the hardware and firmware guide</a>
            </article>
          </div>
        </section>
        <section id="student-project-contributions" aria-labelledby="student-projects-title">
          <h2 id="student-projects-title">Student Project Contributions</h2>
          <p>BS in Computer Applications students at MSU-IIT produced these projects. I worked with them as a faculty collaborator and contributor. The projects are grouped by reporting year.</p>
          {studentProjectGroups.map(({ reportingYear, projects: studentProjects }) => (
            <section key={reportingYear} aria-labelledby={`student-projects-${reportingYear}`}>
              <h3 id={`student-projects-${reportingYear}`}>{reportingYear}</h3>
              <ul className="degree-list mt-3 mb-6">
                {studentProjects.map(project => (
                  <li key={project.url}>
                    <a href={project.url}>{project.title}</a>
                    {project.students && <span className="block">{project.students.join(" and ")}</span>}
                    {project.course && <span className="block">{courses[project.course]}</span>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </section>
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
        <p>My research lies at the intersection of <strong>edge computing, artificial intelligence, and networked embedded systems</strong>, with an emphasis on resource-efficient edge intelligence. My long-term research goal is to enable intelligent computing systems to sense, process, learn, communicate, and respond to their physical environments despite limitations in computational resources, memory, energy, and network connectivity.</p>
        <p>My earlier research focused on the design, development, and evaluation of embedded and networked sensing systems. In particular, I developed a <a href="https://doi.org/10.1016/j.procs.2024.03.175">low-cost outdoor air quality monitoring system</a> integrating multi-sensor data acquisition, low-power embedded platforms, and long-range wireless communication. Building upon this work, my research collaborations have explored wireless communication performance, distributed environmental sensing, and IoT-enabled monitoring systems for real-world environments.</p>
        <p>My current research extends these systems toward the <strong>Artificial Intelligence of Things (AIoT)</strong> by bringing artificial intelligence closer to the sources of data. Together with my research collaborators and students, I investigate the integration of machine learning, computer vision, and embedded computing for intelligent sensing and decision-making. Our research encompasses <Link to="/lab/research/rice-tungro">agricultural disease</Link> and <Link to="/lab/research/bell-pepper-aphid-damage">pest detection</Link>, environmental monitoring, industrial condition monitoring, and <Link to="/lab/research/sign-language-headset">assistive technologies</Link>. These applications serve as experimental platforms for investigating the practical challenges of intelligent computing under resource constraints.</p>
        <p>My ongoing and future research aims to investigate resource-aware inference, adaptive machine learning, efficient hardware-software integration, and distributed intelligence across embedded devices and edge computing platforms. I am particularly interested in understanding the trade-offs among computational performance, energy consumption, communication reliability, and learning effectiveness in resource-constrained environments.</p>
        <p>Ultimately, I seek to contribute to the development of <strong>efficient, adaptive, and reliable intelligent computing systems</strong> through algorithm design, system implementation, and experimental evaluation, bridging advances in computing research with the needs of real-world applications.</p>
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
    case "personnel-training": {
      const supervisedGroups = thesisGroups.filter(group =>
        [group.adviser, group.coAdviser, ...(group.additionalCoAdvisers ?? [])].includes(profile.name)
      );
      return <>
        <p>I supervise undergraduate and master’s thesis research in the Department of Computer Applications at MSU-IIT.</p>
        {(["MS", "BS"] as const).map(program => {
          const programGroups = supervisedGroups.filter(group => group.program === program)
            .sort((first, second) => compareMemberships(first, second) || first.shortTitle.localeCompare(second.shortTitle));
          const cohorts = [...new Set(programGroups.map(group => group.graduationYear))];

          return <section key={program}>
            <h2>{program === "MS" ? "Master’s" : "Undergraduate"} thesis supervision</h2>
            {cohorts.map(year => <section key={year ?? "current"} className="mb-6">
              <h3 className="mb-3">{year === null ? "Current groups" : `Graduates · Class of ${year}`}</h3>
              <ul className="degree-list">
                {programGroups.filter(group => group.graduationYear === year).map(group => (
                  <li key={group.slug}>
                    <Link to={`/lab/research/${group.slug}`}>{group.shortTitle}</Link><br />
                    {group.researchers.join(", ")}<br />
                    {group.adviser === profile.name ? "Adviser" : "Co-adviser"}
                  </li>
                ))}
              </ul>
            </section>)}
          </section>;
        })}
      </>;
    }
  }
}

export default function ProfileSectionPage({ section }: { section: ProfileSection }) {
  return <ProfileLayout>
    <article className="profile-entry academic-reading">
      <h1>{sectionTitles[section]}</h1>
      <SectionContent section={section} />
    </article>
  </ProfileLayout>;
}
