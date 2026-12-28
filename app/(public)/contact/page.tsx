import Link from "next/link";
import {Section} from "../../ui";


export default function Page(){
 return <Section title="Contact us"><p>Contact details await company approval.</p>{["Kano office","Lagos office","Customer support"].map(name=><article className="panel" key={name}><h3>{name}</h3><p>Address, phone and email to be confirmed</p></article>)}<Link href="/faq">Browse common questions →</Link></Section>
}
