import type {Metadata} from "next";
import Link from "next/link";
import {posts} from "@/data/writing";
export const metadata:Metadata={title:"Writing"};
export default function Writing(){
 return <main className="writing-page"><div className="intro"><h1>Writing</h1><p>Notes on papers, experiments, and ideas in biocomputing.</p></div>
 <div className="writing-index">{posts.map(p=><article className="writing-row" key={p.slug}>
  <Link href={"/writing/"+p.slug} className="writing-row-link">
   <div><h2>{p.title}</h2><span className="writing-category">{p.category}</span></div>
   {p.date&&<span className="writing-date">{p.date}</span>}
  </Link>
 </article>)}</div></main>;
}
