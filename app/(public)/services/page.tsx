import {Section} from "../../ui";
import Link from "next/link";
import {services} from "../../data";
export default function Page(){
 return <Section title="Our services">{services.map(([name,copy],i)=><article className="panel" id={"service-"+i} key={name}><h2>{name}</h2><p>{copy}</p></article>)}<h2>Customer account services</h2><p>Explore simulated deposits and withdrawals, check activity and review investment records.</p><Link className="btn" href="/dashboard">Preview dashboard</Link></Section>
}
