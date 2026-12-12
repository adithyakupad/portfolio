import type { Metadata } from "next";

export const metadata: Metadata = { title: "Research" };

export default function Research() {
  return (
    <main id="research">
      <h1>Research</h1>
      <article className="entry text-only">
        <div>
          <h2>Radiomic phenotyping of coronary atherosclerosis</h2>
          <p className="meta"><a href="https://sites.gatech.edu/cfm/">Cardiovascular Fluid Mechanics Laboratory</a>, Georgia Tech · <a href="https://sites.gatech.edu/cfm/people/">René Mata</a></p>
          <p>Investigating the reliability and biological relevance of quantitative imaging features extracted from coronary CT angiography.</p>
        </div>
      </article>
    </main>
  );
}
