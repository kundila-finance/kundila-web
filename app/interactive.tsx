"use client";
import Link from "next/link";
import {useRef,useState} from "react";
import {usePathname} from "next/navigation";
import {Menu,X,ArrowRight,ArrowLeft,ArrowUpRight,LayoutDashboard,Wallet,ArrowUpFromLine,History,UserCheck} from "lucide-react";
import {actions,activity,money} from "./data";

export function Navigation(){
 const path=usePathname();
 const [open,setOpen]=useState(false);
 const portal=path.startsWith("/dashboard");
 const links=portal?["Overview",...actions]:["Home","About","Services","FAQ","Contact"];
 const toggle=useRef<HTMLButtonElement>(null);
 return <header className={portal?"portal":""}
 onBlur={event=>{
  if(!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
 }}
 onKeyDown={event=>{
  if(open && event.key==="Escape"){
   setOpen(false);
   toggle.current?.focus();
  }
 }}>
 <div className="wrap bar">
 <Link className="brand" href="/" onClick={()=>setOpen(false)}>Kundila<span>Finance Services Limited</span></Link>
 <button ref={toggle} className="toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 <nav className={open?"open":""} onClick={()=>setOpen(false)}>
 {links.map((label,i)=>{
 const url=(portal?"/dashboard":"")+(i?"/"+label.toLowerCase():portal?"":"/");
 const Icon=[LayoutDashboard,Wallet,ArrowUpFromLine,History,UserCheck][i];
 return <Link key={label} href={url} aria-current={path===url?"page":undefined}>{portal&&<Icon size={18}/>}{label}</Link>
 })}
 {portal?<Link href="/">Exit preview</Link>:<><Link className="login" href="/login">Log in</Link><Link className="btn" href="/register">Open account <ArrowUpRight size={18}/></Link></>}
 </nav></div></header>
}

const slides=[
 ["architecture","Investment services","Invest with","clarity.","Explore stockbroking, portfolio management and financial advisory services for individuals and organisations in Nigeria.","Explore services","/services"],
 ["office","Our company","Meet","Kundila.","Learn about our work in Nigeria’s capital market and the clients we serve.","About us","/about"],
 ["city","Customer portal","Your account,","in view.","Preview balances, investment records and recent activity with simulated data.","View dashboard","/dashboard"]
];
export function Hero(){
 const [index,setIndex]=useState(0);
 const [photo,label,start,end,copy,cta,url]=slides[index];
 return <section className="hero" style={{backgroundImage:`url(/${photo}.jpg)`}}>
 <div className="wrap stage"><div aria-live="polite"><small>{label}</small>
 <h1>{start}<br/><em>{end}</em></h1><p>{copy}</p>
 <div className="row"><Link className="btn" href={url}>{cta}<ArrowRight size={19}/></Link>
 <Link className="btn ghost" href={index===2?"/contact":"/dashboard"}>{index===2?"Contact us":"Preview dashboard"}<ArrowUpRight size={18}/></Link></div></div>
 <div className="controls"><b>0{index+1}</b><div className="track"><div style={{width:(index+1)*100/3+"%"}}/></div>03
 {[-1,1].map(step=><button key={step} aria-label={step===1?"Next slide":"Previous slide"} onClick={()=>setIndex((index+step+3)%3)}>{step===1?<ArrowRight/>:<ArrowLeft/>}</button>)}</div>
 </div></section>
}

export function HistoryList({full=false}){
 const [query,setQuery]=useState("");
 const [status,setStatus]=useState("All");
 const rows=activity.slice(0,full?activity.length:3).filter(item=>item.description.toLowerCase().includes(query.toLowerCase())&&(status==="All"||item.status===status));
 return <div className="panel">{full&&<div className="row"><input aria-label="Search activity" type="search" placeholder="Search activity" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Filter status" value={status} onChange={e=>setStatus(e.target.value)}>{["All","Completed","Pending","In review"].map(s=><option key={s}>{s}</option>)}</select></div>}
 {rows.map(item=><div className="record" key={item.date}><div>{item.description}<p>{item.date}</p></div><strong>{money(item.amount)}</strong><span data-state={item.status}>{item.status}</span></div>)}
 {!rows.length&&<p>No matching activity</p>}</div>
}

export function Simulation({title}:{title:string}){
 const [review,setReview]=useState(false);
 return <div className="panel"><small>Simulation only</small><h2>{title}</h2>
 <p>{review?"Review complete. No funds moved or account changes made.":"Sample amount · ₦25,000"}</p>
 <button className="btn" onClick={()=>setReview(!review)}>{review?"Start again":"Review sample request"}</button></div>
}
