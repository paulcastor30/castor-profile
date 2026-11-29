const teachingAreas = [
  "Embedded Systems", "Electronics", "Industrial Electronics", "Feedback Control Systems",
  "Computer Organization & Architecture", "Assembly Programming", "Verilog HDL",
  "Embedded C", "Operating Systems", "Digital Signal Processing (MATLAB & Python)",
  "Real-Time Operating Systems",
];

export default function Teaching() {
  return (
      <div className="max-w-2xl">
        <h3 className="text-xl font-semibold text-foreground mb-3">Teaching & Technical Instruction</h3>
        <p className="text-text-secondary text-sm mb-4 leading-relaxed">
          I teach electronics, computing, and the design of small computer-based systems. Students learn to connect hardware and software through practical projects.
        </p>
        <ul className="degree-list">
          {teachingAreas.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
  );
}
