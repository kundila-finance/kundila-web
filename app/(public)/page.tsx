import {Hero} from "../interactive";
import {Cards} from "../ui";
import Link from "next/link";
import {ArrowRight} from "lucide-react";
export default function Home(){
 return <><Hero/><section className="wrap section"><small>Our services</small><div className="heading"><h2>How we can help</h2><Link href="/services">View all services <ArrowRight size={18}/></Link></div><Cards/></section></>
}
