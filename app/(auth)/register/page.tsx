import Link from "next/link";
export default function Page(){
 return <section className="panel auth"><small>Customer portal</small><h1>Open account</h1>
 <p>Design preview only. Fields are disabled.</p>
 <label>Full name<input disabled placeholder="Sample customer"/></label>
 <label>Email address<input disabled placeholder="demo@example.invalid"/></label>
 <label>Password<input disabled placeholder="••••••••"/></label>
 
 <Link className="btn" href="/dashboard">Explore demo dashboard →</Link>
 <Link href="/login">Back to login</Link>
 </section>
}
