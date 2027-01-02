import type { Metadata } from "next";
import { EditorialNav } from "@/components/EditorialNav";
import "./globals.css";
export const metadata: Metadata = {title:{default:"Adithya Upadhyayula",template:"%s | Adithya Upadhyayula"},description:"Biocomputing. Biomedical engineering at Georgia Tech."};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en" data-theme="light" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"document.documentElement.dataset.theme='light'"}}/></head><body><a className="skip" href="#main">Skip to content</a><div className="stripes" aria-hidden="true"><i/><i/><i/></div><div className="shell"><EditorialNav/><div id="main" tabIndex={-1}>{children}</div></div></body></html>;
}