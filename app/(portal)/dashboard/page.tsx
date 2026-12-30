import Link from "next/link";
import {ArrowDownLeft,ArrowUpRight,History,UserCheck,ArrowRight} from "lucide-react";
import {HistoryList} from "../../interactive";
import {actions,holdings,money,available,unsettled} from "../../data";
import {Section} from "../../ui";

export const metadata = {title:"Account overview | Kundila"};

export default function Dashboard(){
 return <Section title="Account overview">
  <p className="accountState">Simulated data · <Link href="/dashboard/verification">Verification in review</Link></p>
  <div className="balances">
   <div>Available funds<strong>{money(available)}</strong></div>
   <div>Unsettled funds<strong>{money(unsettled)}</strong><span>Awaiting settlement</span></div>
  </div>
  <h2 className="actionsTitle">Quick actions</h2>
  <div className="row">{actions.map((action,index)=>{
   const Icon=[ArrowDownLeft,ArrowUpRight,History,UserCheck][index];
   return <Link className="btn" key={action} href={"/dashboard/"+action.toLowerCase()}><Icon size={18}/>{action}</Link>
  })}</div>
  <div className="heading"><h2>Recent transactions</h2><Link href="/dashboard/transactions">View all <ArrowRight size={16}/></Link></div>
  <HistoryList/>
  <h2>Investment records</h2>
  <div className="panel investments" role="list" aria-label="Recorded investments">{holdings.map(item=><div className="record" role="listitem" key={item.name}><div>{item.name}</div><span>{item.units.toLocaleString("en-NG")} units</span><strong><span className="basis">Recorded cost</span>{money(item.cost)}</strong></div>)}</div>
 </Section>
}
