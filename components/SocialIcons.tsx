import {socialLinks} from "@/lib/site";
const order=["GitHub","LinkedIn","X","Email"];
function Icon({name}:{name:string}){
  return <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
  {name==="GitHub"?<path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.08c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.94.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.55 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.69.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.31-2.64 5.26-5.15 5.54.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/>:name==="LinkedIn"?<><rect x="1" y="1" width="22" height="22" rx="2"/><path fill="var(--bg)" d="M5 9h3v11H5zm1.5-5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM10 9h3v1.5c.7-1.2 1.8-1.8 3.2-1.8 3.1 0 4.3 1.8 4.3 4.7V20h-3v-6c0-1.7-.5-2.5-1.9-2.5S13 12.5 13 14v6h-3z"/></>:name==="X"?<path d="M18.8 2h3.1l-6.8 7.8L23 22h-6.2l-4.9-7.4L5.4 22H2.3l8.1-9.2L1 2h6.4l4.4 6.7L18.8 2ZM17.9 20h1.7L6.5 4H4.7Z"/>:<><rect x="1" y="4" width="22" height="16" rx="2"/><path d="m3 7 9 6 9-6" fill="none" stroke="var(--bg)" strokeWidth="1.8" strokeLinejoin="round"/></>}
  </svg>;
}
export function SocialIcons(){return <div className="socials">{order.map(name=>{const link=socialLinks.find(l=>l.label===name);return link?<a key={name} href={link.href} aria-label={name} title={name}><Icon name={name}/></a>:null})}</div>}
