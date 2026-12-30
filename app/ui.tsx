import Link from "next/link";
import {ArrowUpRight, ChartColumn, BriefcaseBusiness, Landmark, FileChartColumn, CircleCheck, Clock3, CircleDashed} from "lucide-react";
import {services} from "./data";

export function Cards(){
 return <div className="grid">{services.map(([title,copy],index)=>{
  const Icon=[ChartColumn,BriefcaseBusiness,Landmark,FileChartColumn][index];
  return <Link className="card" key={title} href={"/services#service-"+index}>
   <span className="symbol"><Icon size={24}/></span><ArrowUpRight size={20}/>
   <h3>{title}</h3><p>{copy}</p>
  </Link>
 })}</div>
}

export function Section({title,children}: {title:string;children:React.ReactNode}){
 return <section className="wrap section"><small>Kundila Finance Services Limited</small><h1>{title}</h1>{children}</section>
}

export function Checks({admin=false}:{admin?:boolean}){
 const steps=admin?[[ "Sample customer 01","Pending"]]:[
  ["Account profile","Complete"],["Identity check","In review"],["Bank account check","Pending"]
 ];
 return <div className="panel checks">
  <h2>{admin?"Verification queue":"Verification progress"}</h2>
  {steps.map(([name,status])=>{
   const Icon=status==="Complete"?CircleCheck:status==="Pending"?CircleDashed:Clock3;
   return <div className="check" key={name}><Icon size={20}/><div>{name}{admin&&<p>Identity review</p>}</div>
    <span data-state={status==="Complete"?"Completed":status}>{status}</span></div>
  })}
 </div>
}
