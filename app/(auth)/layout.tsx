import Link from "next/link";
import {ArrowUpLeft} from "lucide-react";

export default function AuthLayout({children}:{children:React.ReactNode}){
 return <div className="access">
  <header className="wrap">
   <Link href="/" className="brand"><i aria-hidden="true"/>Kundila<span>Finance Services Limited</span></Link>
   <Link href="/"><ArrowUpLeft size={16}/> Home</Link>
  </header>
  <main id="content" tabIndex={-1}><div className="authBody">
   {children}
   <div className="authLinks" role="group" aria-label="Help and legal information">
    <Link href="/faq">Help</Link>
    <Link href="/faq#privacy">Privacy</Link>
    <Link href="/faq#terms">Preview terms</Link>
   </div>
  </div></main>
 </div>;
}
