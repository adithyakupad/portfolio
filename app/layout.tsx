import type { Metadata } from "next";
import { Gloock, EB_Garamond } from "next/font/google";
import { EditorialNav } from "@/components/EditorialNav";
import { BioStencil } from "@/components/BioStencil";
import "./globals.css";
const gloock = Gloock({subsets:["latin"],weight:"400",variable:"--font-gloock",display:"swap"});
const bodySerif = EB_Garamond({subsets:["latin"],variable:"--font-body-serif",display:"swap"});
export const metadata: Metadata = {title:{default:"Adithya Upadhyayula",template:"%s | Adithya Upadhyayula"},description:"Biocomputing. Biomedical engineering at Georgia Tech."};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en" className={`${gloock.variable} ${bodySerif.variable}`} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{if(localStorage.getItem('portfolio-theme')==='light')document.documentElement.dataset.theme='light'}catch{}"}}/></head><body><BioStencil/><a className="skip" href="#main">Skip to content</a><div className="stripes" aria-hidden="true"><i/><i/><i/></div><div className="shell"><EditorialNav/><div id="main" tabIndex={-1}>{children}</div></div></body></html>;
}