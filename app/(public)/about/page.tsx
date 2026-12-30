import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {Chapter,NextStep} from "../../chapter";
import {ServicePortrait} from "../../portrait";

export const metadata={title:"About Kundila | Kundila Finance Services Limited"};

export default function About(){
 return <div className="journal">
  <Chapter label="About us" title="About" accent="Kundila."
   copy="Kundila Finance Services Limited works with individual and corporate clients in Nigeria."/>
  <section className="wrap aboutSpread">
   <div className="portrait"><ServicePortrait/></div>
   <div>
    <div className="kicker">Our work</div>
    <h2>Individuals <em>and businesses.</em></h2>
    <p>Our work spans stockbroking, portfolio management and financial advisory services.</p>
    <Link className="underline" href="/services">Explore our services <ArrowUpRight size={17}/></Link>
   </div>
  </section>
  <NextStep title="Have a question?" href="/contact" action="Contact us"/>
 </div>
}
