"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useSyncExternalStore} from "react";
const eventName="portfolio-theme";
function subscribe(fn:()=>void){window.addEventListener(eventName,fn);return ()=>window.removeEventListener(eventName,fn)}
function snapshot(){return document.documentElement.dataset.theme==="light"?"light":"dark"}
const links=[["About","/"],["Projects","/projects"],["Research","/research"],["Writing","/writing"]] as const;
export function EditorialNav(){const path=usePathname();const theme=useSyncExternalStore(subscribe,snapshot,()=>"dark");function toggle(){const next=theme==="dark"?"light":"dark";document.documentElement.dataset.theme=next;try{localStorage.setItem("portfolio-theme",next)}catch{}window.dispatchEvent(new Event(eventName))}return <header><Link className="wordmark" href="/">Adithya Upadhyayula</Link><nav aria-label="Primary">{links.map(([name,href])=><Link key={href} href={href} aria-current={(href==="/"?path==="/":path===href||path.startsWith(href+"/"))?"page":undefined}>{name}</Link>)}<button type="button" className="theme-toggle" onClick={toggle} aria-label={theme==="dark"?"Switch to light mode":"Switch to dark mode"}><span aria-hidden="true">{theme==="dark"?"☀":"☾"}</span></button></nav></header>}