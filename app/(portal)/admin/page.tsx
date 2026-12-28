import {Section} from "../../ui";
import {HistoryList} from "../../interactive";
import {activity} from "../../data";

export default function Admin(){
 return <Section title="Admin design preview"><p>Synthetic data · Read only</p>
 <div className="panel"><h2>Verification queue</h2>Sample customer 01 · Identity review pending</div>
 <h2>Transaction summary</h2><p>{activity.length} records · {activity.filter(row=>row.status==="Completed").length} completed</p><HistoryList full/></Section>
}
