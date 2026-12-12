import Image from "next/image";
import Link from "next/link";
import {existsSync} from "node:fs";
import {join} from "node:path";
import {SocialIcons} from "@/components/SocialIcons";
export default function Home(){
 const hasPortrait=existsSync(join(process.cwd(),"public/images/portrait.webp"));
 return <main className="about" id="about">{hasPortrait?<Image className="portrait" src="/images/portrait.webp" alt="Adithya Upadhyayula" width={240} height={320} priority/>:<div className="portrait portrait-placeholder" aria-hidden="true">Portrait</div>}
 <div className="bio"><h1>Adithya Upadhyayula</h1><p className="tagline">Biocomputing.</p><SocialIcons/>
 <p>I&apos;m a first-year biomedical engineering student at Georgia Tech. My main interest is biocomputing: understanding how living systems process information, using computation to model them, and engineering biology itself to perform useful computation.</p>
 <p>I&apos;m particularly interested in what biological systems can teach us about intelligence, what machine learning can reveal about biology, and how we can build reliable interfaces between biological and artificial systems. These questions shape my interests in biological AI, synthetic biology, and neural interfaces.</p>
 <p>Currently, I&apos;m investigating generalization and identifiability in biological AI through <Link href="/projects/proteinmod">ProteinMod</Link>. I&apos;m also an undergraduate researcher at Georgia Tech&apos;s <a href="https://sites.gatech.edu/cfm/">Cardiovascular Fluid Mechanics Lab</a>, working under <a href="https://sites.gatech.edu/cfm/people/">René Mata</a> on coronary plaque radiomics.</p>
 <p>I was recently selected to join Georgia Tech&apos;s 2027 iGEM team, and I work on signal processing for prosthetic control with Project LIMBO.</p>
 <p>Previously, I received an Honorable Mention in the 2025 USA Biology Olympiad (top 125 nationally).</p>
 <p>Outside of research, I enjoy filmmaking, Carnatic music, and soccer.</p></div></main>;
}