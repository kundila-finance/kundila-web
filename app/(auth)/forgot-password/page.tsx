import Link from "next/link";
export const metadata = {title:"Reset password | Kundila"};

export default function Page(){
 return <section className="panel auth"><small>Customer portal</small><h1>Reset password</h1>
 <p>Design preview only. Fields are disabled. No email will be sent.</p>
 
 <form aria-label="Disabled account preview" method="post">
 <fieldset disabled>
 <label>Email address<input disabled name="email" type="email" autoComplete="username" placeholder="demo@example.invalid"/></label>
 </fieldset>
 </form>
 <Link className="btn" href="/dashboard">Explore demo dashboard →</Link>
 <Link href="/login">Back to login</Link>
 </section>
}
