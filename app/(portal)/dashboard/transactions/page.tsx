import {Section} from "../../../ui";
import {HistoryList} from "../../../interactive";
export const metadata = {title:"Transactions | Kundila"};

export default function Page(){
 return <Section title="Transactions"><p>Simulated account data</p>
 <HistoryList full/>
 </Section>
}
