"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {LivingWordmark} from "@/components/LivingWordmark";
import {useEffect,useSyncExternalStore} from "react";
const eventName="portfolio-theme";
function subscribe(fn:()=>void){window.addEventListener(eventName,fn);return ()=>window.removeEventListener(eventName,fn)}
function snapshot(){return document.documentElement.dataset.theme==="dark"?"dark":"light"}
function applyTheme(theme:"light"|"dark"){document.documentElement.dataset.theme=theme;window.dispatchEvent(new Event(eventName))}
const links=[["About","/"],["Projects","/projects"],["Research","/research"],["Writing","/writing"]] as const;
export function EditorialNav(){
 const path=usePathname();
 const theme=useSyncExternalStore(subscribe,snapshot,()=>"light");
 useEffect(()=>{
  const media=window.matchMedia("(prefers-color-scheme: dark)");
  let timer=0;
  function sync(){applyTheme(media.matches?"dark":"light")}
  function cancelIntro(){window.clearTimeout(timer)}
  // Start light, then visibly follow the OS preference after the first paint.
  timer=window.setTimeout(sync,window.matchMedia("(prefers-reduced-motion: reduce)").matches?0:180);
  window.addEventListener("portfolio-theme-manual",cancelIntro);
  media.addEventListener("change",sync);
  return()=>{cancelIntro();media.removeEventListener("change",sync);window.removeEventListener("portfolio-theme-manual",cancelIntro)};
 },[]);
 function toggle(){window.dispatchEvent(new Event("portfolio-theme-manual"));applyTheme(theme==="dark"?"light":"dark")}
 return <><header className={path==="/"?"editorial-header home-header":"editorial-header"}><Link href="/" className="name-wordmark" aria-label="Adithya Upadhyayula"><span aria-hidden="true">ad<span className="flame-i">ı<span className="name-flame"/></span>thya upadhyayula</span></Link><nav aria-label="Primary">{links.map(([name,href])=><Link key={href} href={href} aria-current={(href==="/"?path==="/":path===href||path.startsWith(href+"/"))?"page":undefined}>{name}</Link>)}<button type="button" role="switch" aria-checked={theme==="dark"} className="theme-toggle" onClick={toggle} aria-label="Dark mode"><span className="theme-on" aria-hidden="true"><i/></span><span className="theme-off" aria-hidden="true"><i/></span><span className="theme-thumb" aria-hidden="true"/></button></nav></header><aside className={path==="/"?"living-margin living-margin-home":"living-margin"}><LivingWordmark/></aside></>
}
