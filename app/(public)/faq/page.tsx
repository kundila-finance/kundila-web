import {Chapter,NextStep} from "../../chapter";

export const metadata={title:"Frequently asked questions | Kundila"};

const questions=[
 ["How do I explore an account?","Choose Open account and follow the demo link. All fields are disabled."],
 ["Can I transfer money?","Deposits and withdrawals use a fixed sample amount. No money moves."],
 ["Where can I see my records?","Open the dashboard for investment records or search Transactions by activity and status."],
 ["Do I need identity documents?","The preview shows sample verification steps only. No documents are required."]
];

export default function FAQ(){
 return <div className="journal">
  <Chapter label="Preview help" title="Frequently asked" accent="questions."
   copy="A guide to the simulated customer account."/>
  <section className="wrap indexSpread">
   <h2>Using the preview</h2>
   <div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>
  <section className="wrap indexSpread">
   <h2>Preview information</h2>
   <div>
    <article id="privacy" tabIndex={-1}>
     <h3>Privacy in this preview</h3>
     <p>Login and registration fields are disabled. Use only sample data. The preview remembers the selected demo view and transaction status in the page address. Search text stays on this screen.</p>
    </article>
    <article id="terms" tabIndex={-1}>
     <h3>Preview terms</h3>
     <p>This design preview uses fictional records. It cannot open an account, move funds or verify an identity. Company terms and the full privacy policy await approval.</p>
    </article>
   </div>
  </section>
  <NextStep title="Have another question?" href="/contact" action="Contact us"/>
 </div>
}
