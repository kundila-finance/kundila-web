"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import {Menu,X,ArrowUpRight,ChevronDown,LayoutDashboard,Wallet,ArrowUpFromLine,History,UserCheck,ArrowRight} from "lucide-react";
import {actions,services} from "./data";

const groups = [
 {name:"Services", links:services.map(([label,copy],index)=>({
  label,copy,url:"/services#service-"+index
 })),more:"All services",url:"/services"},
 {name:"Company", links:[
  {label:"About Kundila",copy:"Our work with individual and corporate clients in Nigeria.",url:"/about"},
  {label:"FAQ",copy:"Answers about the account preview and verification.",url:"/faq"},
  {label:"Contact",copy:"Office information and customer support.",url:"/contact"}
 ],more:"About Kundila",url:"/about"}
];

export function Navigation({portal=false}:{portal?:boolean}){
 const path=usePathname();
 const [open,setOpen]=useState(false);
 const [group,setGroup]=useState("");
 const header=useRef<HTMLElement>(null);
 const toggle=useRef<HTMLButtonElement>(null);
 const triggers=useRef<Record<string,HTMLButtonElement|null>>({});

 function close(){
  setGroup("");
  setOpen(false);
 }

 useEffect(()=>{
  if(!open && !group) return;
  function outside(event:PointerEvent){
   if(event.target instanceof Node && !header.current?.contains(event.target)) close();
  }
  document.addEventListener("pointerdown",outside);
  return ()=>document.removeEventListener("pointerdown",outside);
 },[open,group]);

 return <header ref={header} className={portal?"portal":"mast"+(path==="/"?" immersive":"")}
  onClick={event=>{if((event.target as Element).closest("a"))close()}}
  onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))close()}}
  onKeyDown={event=>{
   if(event.key==="ArrowDown" && event.target instanceof HTMLButtonElement && event.target.closest(".disclosure")){
    event.preventDefault();
    const button=event.target;
    setGroup(button.getAttribute("aria-controls")||"");
    requestAnimationFrame(()=>button.nextElementSibling?.querySelector("a")?.focus());
    return;
   }
   if(event.key!=="Escape")return;
   if(open || group){
    const target=open?toggle.current:triggers.current[group];
    close();
    target?.focus();
   }
  }}>
  <div className="wrap bar">
   <Link className="brand" href="/"><i aria-hidden="true"/>Kundila<span>Finance Services Limited</span></Link>
   <button ref={toggle} className="toggle" aria-controls="primary" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open}
    onClick={()=>{setGroup("");setOpen(!open)}}>{open?<X/>:<Menu/>}</button>
   {portal?<nav id="primary" aria-label="Customer" className={open?"open":""}>
    {["Overview",...actions].map((label,i)=>{
     const url="/dashboard"+(i?"/"+label.toLowerCase():"");
     const Icon=[LayoutDashboard,Wallet,ArrowUpFromLine,History,UserCheck][i];
     return <Link key={label} href={url} aria-current={path===url?"page":undefined}><Icon size={18}/>{label}</Link>
    })}
    <Link href="/">Exit preview <ArrowUpRight size={17}/></Link>
   </nav>:<nav id="primary" aria-label="Main navigation" className={open?"open":""}>
    {groups.map(({name,links,url,more})=>{
     const visible=group===name;
     const current=links.some(link=>link.url.split("#")[0]===path);
     return <div key={name} className="disclosure" onBlur={event=>{
      if(!event.currentTarget.contains(event.relatedTarget)&&visible)setGroup("");
     }}>
      <button ref={node=>{triggers.current[name]=node}} data-active={current||undefined} aria-controls={name} aria-expanded={visible}
       onClick={()=>setGroup(visible?"":name)}>{name}<ChevronDown size={16}/></button>
      <div className="mega" id={name} inert={!visible}>
       <div className="megaBody">
        <div className="links">
         {links.map(item=><Link key={item.label} href={item.url} aria-current={item.url===path?"page":undefined}>
          <b>{item.label} <ArrowUpRight size={17}/></b><span>{item.copy}</span>
         </Link>)}
         <Link className="allLink" href={url}>{more} <ArrowRight size={17}/></Link>
        </div>
        <Link className={"feature "+name} href="/dashboard"><span>Customer portal</span>Preview your account <ArrowUpRight/></Link>
       </div>
      </div>
     </div>
    })}
    <Link href="/dashboard">Customer preview <ArrowUpRight size={16}/></Link>
    <Link className="login" href="/login" aria-current={path==="/login"?"page":undefined}>Log in</Link>
    <Link className="btn" href="/register" aria-current={path==="/register"?"page":undefined}>Open account <ArrowUpRight size={18}/></Link>
   </nav>}
  </div>
 </header>
}
