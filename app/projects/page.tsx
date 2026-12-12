import type { Metadata } from "next";
import Link from "next/link";
import { EditorialMedia } from "@/components/EditorialMedia";
import { publicProjects } from "@/data/editorial";
export const metadata: Metadata = {title:"Projects"};
export default function Projects(){
 return <main id="projects"><div className="intro"><h1>Projects</h1><p>Things I&apos;ve built and experiments I&apos;ve run.</p></div>
 {publicProjects.map(p=><article key={p.slug} className={p.hideMedia?"entry project-entry project-no-media":"entry project-entry"}>
 <div><h2><Link className="project-title-link" href={"/projects/"+p.slug}><span className="project-title-text">{p.title}</span><svg className="project-title-arrow" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 19 19 5M7 5h12v12"/></svg></Link></h2>
 {p.meta&&<p className="meta">{p.meta}</p>}<p>{p.description}</p>
 <div className="links">{p.github&&<a href={p.github}>GitHub ↗</a>}{p.demo&&<a href={p.demo}>Demo ↗</a>}</div></div>
 {!p.hideMedia&&<EditorialMedia project={p}/>}</article>)}</main>;
}