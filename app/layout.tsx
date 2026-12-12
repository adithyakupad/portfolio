import type { Metadata } from "next";
import { Gloock, Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import { EditorialNav } from "@/components/EditorialNav";
import "./globals.css";
const gloock = Gloock({subsets:["latin"],weight:"400",variable:"--font-gloock",display:"swap"});
const bodySerif = Source_Serif_4({subsets:["latin"],variable:"--font-body-serif",display:"swap"});
export const metadata: Metadata = {title:{default:"Adithya Upadhyayula",template:"%s | Adithya Upadhyayula"},description:"Biocomputing. Biomedical engineering at Georgia Tech."};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en" className={`${gloock.variable} ${bodySerif.variable}`} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{if(localStorage.getItem('portfolio-theme')==='light')document.documentElement.dataset.theme='light'}catch{}"}}/></head><body><a className="skip" href="#main">Skip to content</a><div className="stripes" aria-hidden="true"><i/><i/><i/></div><div className="shell"><EditorialNav/><div id="main" tabIndex={-1}>{children}</div><footer><Link href="/">Adithya Upadhyayula</Link><a href="mailto:aupadhyayula6@gatech.edu">Contact</a></footer></div></body></html>;
}