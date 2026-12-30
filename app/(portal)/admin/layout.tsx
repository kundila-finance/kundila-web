import Link from "next/link";
import {ArrowUpRight,ShieldCheck} from "lucide-react";

export default function AdminLayout({children}:{children:React.ReactNode}){
 return <div className="adminShell">
  <header className="workspace">
   <div className="wrap">
    <Link href="/admin" aria-current="page"><ShieldCheck size={21}/> Kundila · Admin preview</Link>
    <Link href="/">Exit preview <ArrowUpRight size={17}/></Link>
   </div>
  </header>
  <main id="content" className="adminView" tabIndex={-1}>{children}</main>
 </div>;
}
