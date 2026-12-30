import {Section} from "../../../ui";
import {Simulation} from "../../../interactive";
export const metadata = {title:"Withdrawals | Kundila"};

export default function Page(){
 return <Section title="Withdrawals"><p>Simulated account data</p>
 <Simulation title="Withdrawal request"/>
 </Section>
}
