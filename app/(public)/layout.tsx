import Link from "next/link";
import {services} from "../data";
import {Navigation} from "../navigation";

export default function PublicLayout({children}:{children:React.ReactNode}){
 return <div className="publicShell">
  <Navigation/>
  <main id="content" tabIndex={-1}>{children}</main>
  <footer className="corporate">
   <div className="wrap">
    <div className="directory">
     <div className="identity">
      <Link href="/" className="brand"><i aria-hidden="true"/>Kundila<span>Finance Services Limited</span></Link>
      <p>Stockbroking, portfolio management and financial advisory services for individuals and businesses in Nigeria.</p>
     </div>
     <section>
      <h2><Link href="/services">Services</Link></h2>
      <ul>{services.map(([label],index)=>
       <li key={label}><Link href={"/services#service-"+index}>{label}</Link></li>
      )}</ul>
     </section>
     <section>
      <h2>Company</h2>
      <ul>
       <li><Link href="/about">About Kundila</Link></li>
       <li><Link href="/contact">Contact us</Link></li>
       <li><Link href="/faq">Help &amp; FAQs</Link></li>
      </ul>
     </section>
     <section>
      <h2>Account access</h2>
      <ul>
       <li><Link href="/login">Log in</Link></li>
       <li><Link href="/register">Open account</Link></li>
       <li><Link href="/dashboard">Customer preview</Link></li>
       <li><Link href="/admin">Admin preview</Link></li>
      </ul>
     </section>
    </div>
    <div className="colophon">
     <span>&copy; 2026 Kundila Finance Services Limited</span>
     <Link href="/faq#privacy">Preview privacy</Link>
     <Link href="/faq#terms">Preview terms</Link>
    </div>
   </div>
  </footer>
  </div>;
}
