import ProfileLayout from "./ProfileLayout";
import { Link } from "react-router-dom";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import AcademicService from "@/components/AcademicService";
import { publications } from "@/data/research";
import { thesisGroups } from "@/data/laboratory";

const releaseDate = "2026-11-20";
const releasedPapers = publications.filter(paper => paper.publishedOn === releaseDate);
const paperTopics = new Map([
  ["https://doi.org/10.1109/icoco71370.2026.11792648", "Energy monitoring"],
  ["https://doi.org/10.1016/j.procs.2026.10.495", "Bell-pepper disease"],
  ["https://doi.org/10.1016/j.procs.2026.10.492", "Rice tungro"],
]);
const avianTech = thesisGroups.find(group => group.slug === "avian-diversity")?.outputs
  .find(paper => paper.publishedOn === releaseDate && paper.title.startsWith("AvianTech:"));

export default function Index() {
  const cacaoPaper = publications.find(paper => paper.url === "https://doi.org/10.1016/j.procs.2026.07.102");
  return <ProfileLayout>
        <section id="about">
          <h1>About me</h1>
          <p>I’m an Assistant Professor III in the <a href="https://msuiit-comapps.vercel.app">Department of Computer Applications</a> at Mindanao State University – Iligan Institute of Technology. I work on embedded systems and the artificial intelligence of things (AIoT).</p>
          <p>My research brings sensors, small computers, and machine learning into the field. Recent projects include monitoring outdoor air quality on campus, detecting disease in crops, and recognizing sign-language letters with a wearable device.</p>
          <p>I co-head the <Link to="/lab">Edge Intelligence and AIoT Research Laboratory</Link> with Apple Rose B. Alce. I teach electronics and embedded systems, and advise students as they design and test their own devices.</p>
        </section>
        <section className="academic-news">
          <h2>News</h2>
          <ul className="news-entries" role="list">
            <li>
              <div className="news-entry-heading">
                <time dateTime={releaseDate}>Nov 20, 2026</time>
                <h3>Three co-authored papers published</h3>
              </div>
              <ul className="news-paper-links">
                {releasedPapers.map(paper => {
                  const topic = paper.url && paperTopics.get(paper.url);
                  return <li key={paper.title}>
                    {topic && <><strong>{topic}</strong>{" — "}</>}
                    {paper.url ? <a href={paper.url}>{paper.title}</a> : paper.title}
                  </li>;
                })}
              </ul>
              {avianTech && <p>The lab also published {avianTech.url ? <a href={avianTech.url}>AvianTech</a> : "AvianTech"}, a study on visual and acoustic monitoring of bird diversity.</p>}
            </li>
            <li>
              <div className="news-entry-heading">
                <time dateTime="2026-07">July 2026</time>
                <h3>Research internship in Taiwan</h3>
              </div>
              <p>I joined the International Center for AI and Cyber Security Research and Innovations Lab at Asia University for a July–December research internship.</p>
            </li>
            <li>
              <div className="news-entry-heading">
                <time dateTime="2026">2026</time>
                <h3>Cacao disease detection review</h3>
              </div>
              <p>Our <a href={cacaoPaper?.url}>scoping review of AI-based detection of cacao black pod rot</a> was published in <i>Procedia Computer Science</i>.</p>
            </li>
          </ul>
        </section>
        <Education />
        <Contact />
        <Projects />
        <div id="background"><Experience /><AcademicService /></div>
  </ProfileLayout>;
}
