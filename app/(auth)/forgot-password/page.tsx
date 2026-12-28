import Link from "next/link";
export default function Page(){
 return <section className="panel auth"><small>Customer portal</small><h1>Reset password</h1>
 <p>Design preview only. Fields are disabled. No email will be sent.</p>
 
 <label>Email address<input disabled placeholder="demo@example.invalid"/></label>
 
 
 <Link className="btn" href="/dashboard">Explore demo dashboard →</Link>
 <Link href="/login">Back to login</Link>
 </section>
}
