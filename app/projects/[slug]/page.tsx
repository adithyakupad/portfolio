import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { publicProjects } from "@/data/editorial";
import { caseStudies } from "@/data/caseStudies";
import { EditorialMedia } from "@/components/EditorialMedia";
import { ResearchVideo } from "@/components/ResearchVideo";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return publicProjects.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const p=publicProjects.find(p=>p.slug===slug);return {title:p?.title??"Project",description:p?.description}}
export default async function Project({params}:Props){
 const {slug}=await params;
 if(slug==="cardiovascular-research")permanentRedirect("/research");
 const p=publicProjects.find(x=>x.slug===slug);
 if(!p)notFound();
 const study=caseStudies[slug];
 return <main className="article project-case-study">
 <Link className="back" href="/projects">← Projects</Link>
 <h1>{p.title}</h1>
 {study&&<p className="meta">{study.context}</p>}
 <p className="case-lead">{study?.summary??p.description}</p>
 <div className="links">{p.github&&<a href={p.github}>GitHub ↗</a>}{p.demo&&<a href={p.demo}>Demo ↗</a>}</div>
 {!p.hideMedia&&p.media&&<div className="detail-media-inline"><EditorialMedia project={p}/></div>}
 {study?.sections.map(s=><section key={s.heading}><h2>{s.heading}</h2>{s.paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}{s.metrics&&<dl className="case-metrics">{s.metrics.map(m=><div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}</dl>}{s.video&&<ResearchVideo video={s.video}/>}</section>)}
 {study?.sources&&study.sources.length>0&&<section><h2>Technical references</h2><ul className="case-references">{study.sources.map(s=><li key={s.href}><a href={s.href}>{s.label} ↗</a></li>)}</ul></section>}
 </main>;
}