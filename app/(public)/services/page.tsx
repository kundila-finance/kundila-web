import {Chapter,NextStep,ServiceIndex} from "../../chapter";

export const metadata={title:"Services | Kundila"};

export default function Services(){
 return <div className="journal">
  <Chapter label="Investment services" title="Our" accent="services." picture="/architecture.jpg"
   copy="Explore stockbroking, portfolio management, financial advisory and research for individuals and businesses."/>
  <section className="wrap indexSpread">
   <h2>Investment services</h2>
   <ServiceIndex details/>
  </section>
  <NextStep title="Explore sample investment records." href="/dashboard" action="Preview dashboard"/>
 </div>
}
