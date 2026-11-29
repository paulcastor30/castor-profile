import { publicationDate } from "@/lib/publicationDate";
import { conferencePapers, publications, type ResearchPaper } from "@/data/research";

function CitationList({ title, papers }: { title: string; papers: ResearchPaper[] }) {
  return <section>
    <h2>{title}</h2>
    <ol>
      {papers.map(paper => {
        const [venue, ...details] = paper.venue.split(/(?=,| \(pp\.)/);
        const venueName = venue.replace(/^In /, "").replace(/\.$/, "");
        return <li key={paper.title}>
          {paper.authors}{" “"}
          {paper.url ? <a href={paper.url}>{paper.title}</a> : paper.title}
          {"”, "}{venue.startsWith("In ") && "in "}<cite>{venueName}</cite>
          {details.join("").replace(/\.$/, "")}
          {paper.status === "Published" && `, ${publicationDate(paper)}`}.
          {paper.status === "Accepted" && " Accepted."}
        </li>;
      })}
    </ol>
  </section>;
}

export default function PublicationCitations() {
  return <div className="publication-citations">
    <CitationList title="Published papers" papers={publications} />
    <CitationList title="Conference papers" papers={conferencePapers} />
  </div>;
}
