import styled from "styled-components";

const Section = styled.section`
  article {
    max-width: 112rem;
    margin: 2rem auto 0;
    padding: clamp(1.8rem, 3vw, 3.6rem);
    background: var(--card-surface);
    border: 1px solid var(--border);
    border-radius: 1.5rem;
  }
  h2 { font-size: clamp(2.8rem, 3.35vw, 4.2rem); }
  h3 { font-size: clamp(2rem, 2.5vw, 3rem); line-height: 1.2; }
  dl {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem;
    margin: 2rem 0 0;
  }
  dl > div { border-top: 1px solid var(--border); padding-top: 1.2rem; }
  dt { color: var(--green); font-weight: 700; }
  dd { margin: .6rem 0 0; color: var(--text-secondary); line-height: 1.65; }
  @media (max-width: 700px) { dl { grid-template-columns: 1fr; } }
`;

const studies = [{
  title: "Bringing spreadsheet records and Monday.com attachments into HubSpot",
  problem: "At Hubxpert, I needed to move spreadsheet records into HubSpot and connect each record to its Monday.com attachments. The files had to stay private, and the source fields had to match the right HubSpot properties.",
  solution: "I built a migration tool that maps and validates the fields and lets me run a dry run before importing. During the import, it uploads the files privately and links them to their corresponding HubSpot records.",
}];

export function CaseStudies() {
  return (
    <Section id="case-studies" aria-labelledby="case-studies-title">
      <h2 id="case-studies-title">Case Studies</h2>
      {studies.map(({ title, problem, solution }) => (
        <article key={title}>
          <h3>{title}</h3>
          <dl>
            <div><dt>The problem</dt><dd>{problem}</dd></div>
            <div><dt>How I solved it</dt><dd>{solution}</dd></div>
          </dl>
        </article>
      ))}
    </Section>
  );
}
