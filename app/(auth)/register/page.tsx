import Link from "next/link";
export const metadata = {title:"Open account | Kundila"};

export default function Page(){
 return <section className="panel auth"><small>Customer portal</small><h1>Open account</h1>
 <p>Design preview only. Fields are disabled.</p>
 <form aria-label="Disabled account preview" method="post">
 <fieldset disabled>
 <label>Full name<input disabled name="name" type="text" autoComplete="name" placeholder="Sample customer"/></label>
 <label>Email address<input disabled name="email" type="email" autoComplete="username" placeholder="demo@example.invalid"/></label>
 <label>Password<input disabled type="password" name="password" autoComplete="new-password" placeholder="••••••••"/></label>
 </fieldset>
 </form>
 <Link className="btn" href="/dashboard">Explore demo dashboard →</Link>
 <Link href="/login">Back to login</Link>
 </section>
}
