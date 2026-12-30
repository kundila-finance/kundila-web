import {Chapter,NextStep} from "../../chapter";

export const metadata={title:"Contact | Kundila"};

export default function Contact(){
 return <div className="journal">
  <Chapter label="Customer support" title="Contact" accent="us." picture="/office.jpg"
   copy="Office addresses, phone numbers and email contacts are awaiting company approval."/>
  <section className="wrap indexSpread">
   <h2>Offices &amp; support</h2>
   <div>{["Kano office","Lagos office","Customer support"].map((title,i)=>
    <div className="serviceLine" key={title}>
     <span aria-hidden="true">0{i+1}</span>
     <div><h3>{title}</h3><p>{i===2?"Support channels to be confirmed.":"Address and contact details to be confirmed."}</p></div>
    </div>
   )}</div>
  </section>
  <NextStep title="Questions about the preview?" href="/faq" action="Browse FAQs"/>
 </div>
}
