import Teaching from "./Teaching";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";

const positions = [
  { title: "Assistant Professor III", org: "Mindanao State University – Iligan Institute of Technology", period: "May 2024 – Present" },
  { title: "Instructor III", org: "Mindanao State University – Iligan Institute of Technology", period: "February 2024 – April 2024" },
  { title: "Assistant Lecturer", org: "Mindanao State University – Iligan Institute of Technology", period: "January 2022 – January 2024" },
];

export default function Experience() {
  return (
    <SectionWrapper id="experience" alt>
      <SectionHeading title="Experience" />
      <ul className="degree-list">
        {positions.map(position => <li key={position.title}><strong>{position.title}</strong>, {position.org} ({position.period})</li>)}
      </ul>

      <article className="internship-record">
        <h3>Research internship</h3>
        <p>International Center for AI and Cyber Security Research and Innovations Lab</p>
        <p>Asia University · Taichung City, Taiwan</p>
        <p>July – December 2026</p>
      </article>
      <Teaching />
    </SectionWrapper>
  );
}
