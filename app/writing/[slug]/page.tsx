import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {posts} from "@/data/writing";
import { ResearchVideo } from "@/components/ResearchVideo";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return posts.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;return {title:posts.find(p=>p.slug===slug)?.title??"Writing"}}
function Paragraph({text}:{text:string}){const parts=text.split(/(Aadhav Thaniga|ProteinMod)/g);return <p>{parts.map((part,i)=>part==="Aadhav Thaniga"?<a key={i} href="https://x.com/AadhavThaniga">{part}</a>:part==="ProteinMod"?<Link key={i} href="/projects/proteinmod">{part}</Link>:part)}</p>}
export default async function WritingArticle({params}:Props){const {slug}=await params;const i=posts.findIndex(p=>p.slug===slug);if(i<0)notFound();const p=posts[i];return <main className="article writing-article"><Link className="back" href="/writing">← Writing</Link><h1>{p.title}</h1><p className="meta">{p.category}{p.date?" · "+p.date:""}</p><Paragraph text={p.intro}/>{p.sections.map((s,j)=><div key={j}>{s.paragraphs.map((t,k)=><Paragraph key={k} text={t}/>)}{s.bullets&&<ul>{s.bullets.map(t=><li key={t}>{t}</li>)}</ul>}</div>)}{p.video&&<ResearchVideo video={p.video}/>}<p className="writing-origin">Originally published on X. {p.source&&<><a href={p.source}>Original post</a> · </>}<a href="https://x.com/AdithyaUpad">My profile on X</a></p><section className="more-writing"><h2>More writing</h2>{i>0&&<p>Newer: <Link href={"/writing/"+posts[i-1].slug}>{posts[i-1].title}</Link></p>}{i+1<posts.length&&<p>Older: <Link href={"/writing/"+posts[i+1].slug}>{posts[i+1].title}</Link></p>}</section></main>}
