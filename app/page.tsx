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
 <p>My interests lie in biocomputing, particularly how we can understand and engineer the computational properties of living systems. I&apos;m interested in biological AI, programmable biology, and interfaces between biological and artificial intelligence.</p>
 <p>Some other things I&apos;ve done (and am doing):</p>
 <ul className="bio-achievements">
 <li>Received an Honorable Mention at the 2025 USA Biology Olympiad (top 125 nationally).</li>
 <li>Co-developed INSTINCT, a wearable sensory augmentation system, at HackGT.</li>
 <li>Working on EMG signal processing for prosthetic control with Georgia Tech Medical Robotics.</li>
 <li>Georgia Tech iGEM (coming soon!)</li>
 </ul>
 <p>Outside of research, I enjoy filmmaking, Carnatic music, and soccer. I&apos;m always up for discussing new ideas. <a href="mailto:adithya.k.upad@gmail.com">Get in touch!</a></p>
 </div></main>;
}
