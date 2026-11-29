const teachingAreas = [
  "Embedded Systems", "Electronics", "Industrial Electronics", "Feedback Control Systems",
  "Computer Organization & Architecture", "Assembly Programming", "Verilog HDL",
  "Embedded C", "Operating Systems", "Digital Signal Processing (MATLAB & Python)",
  "Real-Time Operating Systems",
];

export default function Teaching({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <div className="teaching-content">
      <Heading>Teaching &amp; Technical Instruction</Heading>
      <p>
        I teach electronics, computing, and the design of small computer-based systems. Students learn to connect hardware and software through practical projects.
      </p>
      <ul className="degree-list">
        {teachingAreas.map(area => <li key={area}>{area}</li>)}
      </ul>
    </div>
  );
}
