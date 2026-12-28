import "./globals.css";
import Link from "next/link";
import { Info } from "lucide-react";
import { Navigation } from "./interactive";

export const metadata = { title: "Kundila Finance Services Limited", robots: { index: false } };

export default function Layout({children}: {children: React.ReactNode}) {
 return <html lang="en"><body>
 <div className="notice"><Info size={15}/> Design preview · no real transactions</div>
 <Navigation/>
 <main>{children}</main>
 <footer><div className="wrap"><Link href="/">Kundila Finance Services Limited</Link>
 <Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link><Link href="/dashboard">Customer preview</Link><Link href="/admin">Admin preview</Link></div></footer>
 </body></html>
}
