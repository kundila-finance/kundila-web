import {ServicePortrait} from "../portrait";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {Hero} from "../hero";
import {AccountSample} from "../interactive";
import {services} from "../data";

export default function Home(){
 return <div className="edition">
  <Hero/>
  <section className="story wrap" id="kundila" tabIndex={-1} aria-labelledby="about-heading">
   <div className="kicker">About Kundila</div>
   <div className="reveal">
    <h2 id="about-heading">For individuals <em>and businesses</em> in Nigeria.</h2>
    <div className="storyTail">
     <p>Kundila Finance Services Limited works with individual and corporate clients across stockbroking, portfolio management and financial advisory services.</p>
     <Link className="underline" href="/about">About us <ArrowUpRight size={18}/></Link>
    </div>
   </div>
  </section>
  <section className="offerings wrap" id="services">
   <div className="portrait">
    <ServicePortrait/>
   </div>
   <div>
    <div className="kicker">Investment services</div>
    <h2>Our <em>services.</em></h2>
    {services.map(([title,copy],index)=><Link key={title} className="serviceLine" href={"/services#service-"+index}>
     <span>0{index+1}</span>
     <div><h3>{title}</h3><p>{copy}</p></div>
     <ArrowUpRight/>
    </Link>)}
    <Link className="underline" href="/services">All services <ArrowUpRight size={18}/></Link>
   </div>
  </section>
  <section className="experience">
   <div className="wrap">
    <div className="reveal">
     <div className="kicker">Customer portal</div>
     <h2>Your account,<br/><em>in detail.</em></h2>
     <p>Review available funds, check transaction statuses and explore sample investment records in the customer preview.</p>
     <Link className="btn" href="/dashboard">Preview dashboard <ArrowUpRight size={19}/></Link>
    </div>
    <AccountSample/>
   </div>
  </section>
  <section className="closing">
   <div className="wrap">
    <h2>Have a <em>question?</em></h2>
    <div className="row">
     <Link className="btn" href="/contact">Contact us <ArrowUpRight size={18}/></Link>
     <Link className="underline" href="/faq">Browse FAQs</Link>
    </div>
   </div>
  </section>
 </div>
}
