import {Section} from "../../ui";

export default function Page(){
 return <Section title="Frequently asked questions"><p>Provisional answers for the account preview</p>{[["How do I explore an account?","Choose Open account and follow the demo link. All fields are disabled."],["Can I transfer money?","Deposits and withdrawals use a fixed sample amount. No money moves."],["Where can I see my records?","Open the dashboard for investment records or search Transactions by activity and status."],["Do I need identity documents?","The preview shows sample verification steps only."]].map(([q,a])=><details className="panel" key={q}><summary>{q}</summary><p>{a}</p></details>)}</Section>
}
