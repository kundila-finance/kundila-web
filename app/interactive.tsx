"use client";
import {Suspense,useState} from "react";
import {ArrowDownLeft,ArrowUpRight} from "lucide-react";
import {activity,money,available,unsettled,holdings} from "./data";
import {useSearchParams} from "next/navigation";
import Link from "next/link";

const examples=[
 {label:"Balances",rows:[["Available funds",money(available)],["Unsettled funds",money(unsettled)]]},
 {label:"Activity",rows:activity.slice(0,3).map(item=>[item.description,money(item.amount)])},
 {label:"Holdings",rows:holdings.map(item=>[item.name,"Cost "+money(item.cost)])}
];

export function AccountSample(){
 return <Suspense fallback={<PendingRows/>}><DemoViews/></Suspense>;
}

function DemoViews(){
 const active=useSearchParams().get("view");
 const selected=Math.max(0,examples.findIndex(item=>item.label===active));
 return <div className="ledger">
  <div className="ledgerHead">Account overview <span>Demo data</span></div>
  <div className="switcher" role="group" aria-label="Preview account information">
   {examples.map(({label},index)=><button key={label} aria-pressed={index===selected} onClick={()=>changePreference("view",index?label:"")}>{label}</button>)}
  </div>
  <dl aria-live="polite">{examples[selected].rows.map(([title,amount])=>
   <div key={title}><dt>{title}</dt><dd>{amount}</dd></div>
  )}</dl>
  <Link href="/dashboard/transactions">View transactions <ArrowUpRight size={17}/></Link>
 </div>
}


const states=["All","Completed","Pending","In review"];

function changePreference(key:string,value:string){
 const url=new URL(window.location.href);
 if(value) url.searchParams.set(key,value);
 else url.searchParams.delete(key);
 window.history.replaceState(null,"",url);
}

function PendingRows(){
 return <div className="panel skeleton" aria-busy="true" role="status">
  <span>Loading preview…</span><div aria-hidden="true"/><div aria-hidden="true"/><div aria-hidden="true"/>
 </div>;
}

export function HistoryList({full=false}:{full?:boolean}){
 return full?<Suspense fallback={<PendingRows/>}><FilteredHistory/></Suspense>:<Records rows={activity.slice(0,3)}/>;
}

function FilteredHistory(){
 const [query,setQuery]=useState("");
 const requested=useSearchParams().get("status");
 const status=states.find(state=>state===requested)??"All";
 const rows=activity.filter(item=>item.description.toLowerCase().includes(query.trim().toLowerCase())&&(status==="All"||item.status===status));
 function clear(){
  setQuery("");
  changePreference("status","");
 }
 return <div className="activity">
  <div className="row">
   <input aria-label="Search activity" type="search" autoComplete="off" placeholder="Search activity" value={query} onChange={e=>setQuery(e.target.value)}/>
   <select aria-label="Filter status" value={status} onChange={e=>changePreference("status",e.target.value==="All"?"":e.target.value)}>
    {states.map(state=><option key={state}>{state}</option>)}
   </select>
   <button className="clear" onClick={clear}>Clear filters</button>
  </div>
  <p role="status" className="matches">{rows.length?rows.length+(rows.length===1?" matching transaction":" matching transactions"):"No results. Try a different activity or clear the filters."}</p>
  {rows.length>0&&<Records rows={rows}/>}
 </div>
}

function Records({rows}:{rows:typeof activity}){
 return <div className="panel entries" role="list" aria-label="Sample transactions">
 {rows.map(item=><div className="record" role="listitem" key={item.date}><div><span className="activityIcon">{item.amount<0?<ArrowUpRight size={17}/>:<ArrowDownLeft size={17}/>}</span>{item.description}<p><time>{item.date}</time></p></div><strong>{money(item.amount)}</strong><span data-state={item.status}>{item.status}</span></div>)}
 </div>
}

export function Simulation({title}:{title:string}){
 const [review,setReview]=useState(false);
 return <div className="panel request"><span className="symbol">{title.includes("Withdrawal")?<ArrowUpRight/>:<ArrowDownLeft/>}</span><small>Simulation only</small><h2>{title}</h2>
 <p role="status">{review?"Sample request only. No funds moved and no account changes were made.":"Sample amount · ₦25,000"}</p>
 <button className="btn" onClick={()=>setReview(!review)}>{review?"Start again":"Review sample request"}</button></div>
}
