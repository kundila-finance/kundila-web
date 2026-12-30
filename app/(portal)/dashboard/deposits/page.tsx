import {Section} from "../../../ui";
import {Simulation} from "../../../interactive";
export const metadata = {title:"Deposits | Kundila"};

export default function Page(){
 return <Section title="Deposits"><p>Simulated account data</p>
 <Simulation title="Deposit request"/>
 </Section>
}
