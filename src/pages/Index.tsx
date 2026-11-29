import ProfileLayout from "./ProfileLayout";
import { profile } from "@/lib/profile";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import AcademicService from "@/components/AcademicService";
import { publications } from "@/data/research";

export default function Index() {
  const latestPaper = publications[0];
  return <ProfileLayout>
        <section id="about">
          <h1>About me</h1>
          <p>I’m an Assistant Professor III in the <a href="https://msuiit-comapps.vercel.app">Department of Computer Applications</a> at Mindanao State University – Iligan Institute of Technology. I work on embedded systems and the artificial intelligence of things (AIoT).</p>
          <p>My research brings sensors, small computers, and machine learning into the field. Recent projects include monitoring outdoor air quality on campus, detecting disease in crops, and recognizing sign-language letters with a wearable device.</p>
          <p>I co-head the <a href={`${profile.siteUrl}/lab`}>Edge Intelligence and AIoT Research Laboratory</a> with Apple Rose B. Alce. I teach electronics and embedded systems, and advise students as they design and test their own devices.</p>
        </section>
        <section className="academic-news">
          <h2>News</h2>
          <ul>
            <li><time dateTime="2026-07">July 2026</time><strong>Research internship in Taiwan</strong><p>I joined the International Center for AI and Cyber Security Research and Innovations Lab at Asia University for a July–December research internship.</p></li>
            <li><time dateTime="2026">2026</time><strong>Cacao disease detection review</strong><p>Our <a href={latestPaper.url}>scoping review of AI-based detection of cacao black pod rot</a> was published in <i>Procedia Computer Science</i>.</p></li>
          </ul>
        </section>
        <Education />
        <Contact />
        <Projects />
        <div id="background"><Experience /><AcademicService /></div>
  </ProfileLayout>;
}
