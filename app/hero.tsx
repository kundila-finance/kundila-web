import Link from "next/link";
import Image from "next/image";
import {ArrowDown,ArrowUpRight} from "lucide-react";

export function Hero(){
 return <section className="opening" id="top">
  <Image className="lagoon" src="/lagos.webp" alt="" fill sizes="100vw" preload unoptimized/>
  <div className="wrap lead">
   <h1>Invest with<br/><em>clarity.</em></h1>
   <p>Stockbroking, portfolio management and financial advisory services for individuals and businesses in Nigeria.</p>
   <div className="row">
    <Link className="btn" href="/register">Open account <ArrowUpRight size={19}/></Link>
    <Link className="underline" href="/services">Explore services</Link>
   </div>
  </div>
  <div className="wrap horizon">
   <a href="#kundila" aria-label="Scroll to explore Kundila"><ArrowDown size={17}/> Scroll to explore</a>
  </div>
 </section>
}
