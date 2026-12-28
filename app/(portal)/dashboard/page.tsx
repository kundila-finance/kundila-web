import Link from "next/link";
import {HistoryList} from "../../interactive";
import {actions,holdings,money} from "../../data";
import {Section} from "../../ui";

export default function Dashboard(){
 return <Section title="Account overview">
 <p>Simulated data · Verification in review</p>
 <div className="balances">{[["Available funds",money(1250000)],["Unsettled funds",money(85000)]].map(([name,value])=><div key={name}>{name}<h2>{value}</h2></div>)}</div>
 <h3>Quick actions</h3><div className="row">{actions.map(action=><Link className="btn" key={action} href={"/dashboard/"+action.toLowerCase()}>{action}</Link>)}</div>
 <h2>Recent transactions</h2><HistoryList/>
 <h2>Investment records</h2><div className="panel">{holdings.map(item=><div className="record" key={item.name}>{item.name}<span>{item.units} units</span><strong>Cost {money(item.cost)}</strong></div>)}</div>
 </Section>
}
