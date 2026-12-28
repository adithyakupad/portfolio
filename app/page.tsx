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
 <p>Currently, I&apos;m researching coronary plaque radiomics at the <a href="https://sites.gatech.edu/cfm/">Cardiovascular Fluid Mechanics Lab</a> with <a href="https://sites.gatech.edu/cfm/people/">René Mata</a>. I&apos;m also studying how ML models generalize across protein families through <a href="https://github.com/adithyakupad/proteinmod">ProteinMod</a>.</p>
 <p>I&apos;m interested in biological computing, especially engineering cells to perform computation and combining them with electronics to build new types of computers. I&apos;m also interested in how biology can inspire more efficient computing architectures and how these ideas can be applied to neurotechnology.</p>
 <p>I&apos;m part of Georgia Tech iGEM and received an Honorable Mention at the 2025 USA Biology Olympiad (top 125 nationally).</p>
 <p>Outside of research, I enjoy filmmaking, Carnatic music, and soccer. I&apos;m always up for discussing new ideas. <a href="mailto:adithya.k.upad@gmail.com">Get in touch!</a></p>
 </div></main>;
}
