import Image from "next/image";
import {existsSync} from "node:fs";
import {join} from "node:path";
import {PokeSwitch} from "@/components/PokeSwitch";
import {SocialIcons} from "@/components/SocialIcons";
export default function Home(){
 const hasPortrait=existsSync(join(process.cwd(),"public/images/portrait-dec2026.webp"));
 return <main className="about" id="about"><div className="portrait-column">{hasPortrait?<Image className="portrait" src="/images/portrait-dec2026.webp" alt="Adithya Upadhyayula" width={240} height={320} priority unoptimized/>:<div className="portrait portrait-placeholder" aria-hidden="true">Portrait</div>}<PokeSwitch/></div>
 <div className="bio"><h1>hey, i&apos;m adithya.</h1><SocialIcons/>
 <p>I&apos;m a first-year biomedical engineering student at Georgia Tech.</p>
 <p>Currently, I&apos;m researching coronary plaque radiomics at the <a href="https://sites.gatech.edu/cfm/">Cardiovascular Fluid Mechanics Lab</a> under <a href="https://sites.gatech.edu/cfm/people/">René Mata</a>.</p>
 <p>Most of my initial research in ML came from wanting to understand the brain and develop better neuroprosthetics. Combined with my longstanding interest in synthetic biology, this has led me toward biological computing.</p>
 <p>I&apos;m particularly interested in engineering living cells to perform computation and exploring how they could be integrated with electronics to develop more efficient computing architectures. I&apos;m also interested in bio-inspired computing and how advances in these areas could be applied to neurotechnology and human augmentation.</p>
 <p>Through <a href="https://github.com/adithyakupad/proteinmod">ProteinMod</a>, I&apos;m currently exploring how ML models generalize across protein families.</p>
 <p>Some other things I&apos;ve done (and am doing):</p>
 <ul className="bio-achievements">
 <li>Received an Honorable Mention at the 2025 USA Biology Olympiad (top 125 nationally).</li>
 <li>Georgia Tech iGEM (coming soon!)</li>
 </ul>
 <p>Outside of research, I enjoy filmmaking, Carnatic music, and soccer. I&apos;m always up for discussing new ideas. <a href="mailto:adithya.k.upad@gmail.com">Get in touch!</a></p>
 </div></main>;
}
