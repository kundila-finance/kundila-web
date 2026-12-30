import {Section,Checks} from "../../ui";
import {HistoryList} from "../../interactive";
import {activity} from "../../data";

export const metadata = {title:"Admin design preview | Kundila"};

export default function Admin(){
 return <Section title="Admin design preview">
  <p>Synthetic data · Read only</p>
  <div className="metrics">
   {["All records","Completed","Pending","In review"].map((label,i)=>
    <div key={label}>{label}<strong>{i?activity.filter(row=>row.status===label).length:activity.length}</strong></div>)}
  </div>
  <Checks admin/>
  <h2>Transaction summary</h2><HistoryList full/>
 </Section>
}
