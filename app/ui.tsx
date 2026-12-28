import Link from "next/link";
import {ArrowUpRight, ChartColumn, BriefcaseBusiness, Landmark, FileChartColumn} from "lucide-react";
import {services} from "./data";

export function Cards(){
 return <div className="grid">{services.map(([title,copy],index)=>{
 const Icon=[ChartColumn,BriefcaseBusiness,Landmark,FileChartColumn][index];
 return <Link className="card" key={title} href={`/services#service-${index}`}>
 <Icon size={30}/><ArrowUpRight/><h3>{title}</h3><p>{copy}</p></Link>
 })}</div>
}
export function Section({title,children}: {title:string;children:React.ReactNode}){
 return <section className="wrap section"><small>Kundila Finance Services Limited</small><h1>{title}</h1>{children}</section>
}
