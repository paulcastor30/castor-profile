const degrees = [
  {
    degree: "Master of Science in Computer Applications",
    school: "Mindanao State University – Iligan Institute of Technology",
    date: "March 2023",
    details: [
      "Thesis: Design and Development of an Outdoor Air Quality Monitoring System",
      "ERDT Scholar",
    ],
  },
  {
    degree: "Bachelor of Science in Industrial Automation and Mechatronics",
    school: "Mindanao State University – Iligan Institute of Technology",
    date: "June 2019",
    details: [
      "Thesis: Re-Engineering of Laser Printer Canon LBP2900",
    ],
  },
  {
    degree: "Bachelor of Science in Electronics and Computer Technology",
    school: "Mindanao State University – Iligan Institute of Technology",
    date: "January 2018",
    details: [
      "Major in Embedded Systems",
      "Thesis: Design and Development of an Automated Water Irrigation System on Rice Fields",
    ],
  },
];

export default function Education({ showHeading = true }: { showHeading?: boolean }) {
  return <section id="education">
    {showHeading && <h2>Education</h2>}
    <ul className="degree-list">
      {degrees.map(item => <li key={item.degree}><strong>{item.degree}</strong>, {item.school} ({item.date})<br />{item.details.join(" · ")}</li>)}
    </ul>
  </section>;
}
