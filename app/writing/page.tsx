import type {Metadata} from "next";
import Link from "next/link";
import {posts} from "@/data/writing";
export const metadata:Metadata={title:"Writing"};
export default function Writing(){return <main><div className="intro"><h1>Writing</h1><p>Notes on papers, experiments, and ideas in biocomputing.</p></div><div className="writing-index">{posts.map(p=><article className="entry text-only" key={p.slug}><div><h2><Link className="project-title-link" href={"/writing/"+p.slug}><span className="project-title-text">{p.title}</span><svg className="project-title-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 19 19 5M7 5h12v12"/></svg></Link></h2><p className="meta">{p.category}{p.date?" · "+p.date:""}</p></div></article>)}</div></main>}
