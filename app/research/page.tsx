import type { Metadata } from "next";
import Link from "next/link";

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
      <article className="entry text-only">
        <div>
          <h2>Divergent Local Surface Pocket Remodeling and Global Stability Changes in ALS-Linked SOD1 Mutations</h2>
          <p><strong>Adithya Karthik Upadhyayula</strong>, Anil Kumar Kalvala, David Paul</p>
          <p className="meta">Unpublished manuscript · 2026</p>
          <p>Using fpocket and FoldX, we compared mutation-proximal surface pocket geometry with predicted global stability across three ALS-linked SOD1 variants. G93A exhibited the largest pocket collapse (approximately 46%), whereas H46R showed the greatest predicted destabilization despite minimal pocket volume loss. The exploratory findings suggest that local surface geometry provides complementary information to global stability estimates.</p>
          <div className="links"><Link href="/projects/sod1">Project details ↗</Link><a href="https://github.com/adithyakupad/SOD1-localvglobal-scripts">Code ↗</a></div>
        </div>
      </article>
    </main>
  );
}
