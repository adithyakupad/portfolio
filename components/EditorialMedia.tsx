import Image from "next/image";
import {existsSync} from "node:fs";
import {join} from "node:path";
import type {EditorialProject} from "@/data/editorial";

export function EditorialMedia({project}:{project:EditorialProject}){
 const media=project.media;
 if(media?.kind==="youtube")return <iframe className="project-youtube" src={media.src} title={media.alt} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>;
 if(!media||!existsSync(join(process.cwd(),"public",media.src.replace(/^\//,""))))return <div className="media-placeholder" aria-label={"Media pending for "+project.title}><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="1"/><circle cx="8" cy="8" r="1.5"/><path d="m3 18 5-5 4 4 4-6 5 7"/></svg><span>Media coming soon</span></div>;
 if(media.kind==="video")return <video className="project-video" controls muted autoPlay loop playsInline preload="metadata" aria-label={media.alt}><source src={media.src} type="video/mp4"/>Your browser does not support video playback.</video>;
 return <Image src={media.src} alt={media.alt} width={600} height={400}/>;
}
