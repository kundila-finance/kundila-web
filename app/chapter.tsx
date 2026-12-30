import Link from "next/link";
import Image from "next/image";
import {ArrowUpRight} from "lucide-react";
import {services} from "./data";

type IntroProps={label:string; title:string; accent:string; copy:string; picture?:string};

export function Chapter({label,title,accent,copy,picture}:IntroProps){
 return <div className="chapter">
  <div className="wrap">
   <div className="kicker">{label}</div>
   <h1>{title} <em>{accent}</em></h1>
   <p>{copy}</p>
  </div>
  {picture&&<div className="widePrint"><Image src={picture} alt="" fill sizes="100vw" unoptimized loading="eager"/></div>}
 </div>;
}

export function ServiceIndex({details=false}:{details?:boolean}){
 return <div className="serviceIndex">
  {services.map(([title,copy],index)=>{
   const body=<>
    <span aria-hidden="true">0{index+1}</span>
    <div><h3>{title}</h3><p>{copy}</p></div>
    {!details&&<ArrowUpRight aria-hidden="true"/>}
   </>;
   return details?<article className="serviceLine" key={title} id={"service-"+index} tabIndex={-1}>{body}</article>:
    <Link key={title} className="serviceLine" href={"/services#service-"+index}>{body}</Link>;
  })}
 </div>;
}

export function NextStep({title,href,action}:{title:string;href:string;action:string}){
 return <section className="nextStep"><div className="wrap">
  <h2>{title}</h2>
  <Link href={href} className="btn">{action} <ArrowUpRight size={18}/></Link>
 </div></section>;
}
