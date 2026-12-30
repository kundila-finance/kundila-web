import Link from "next/link";
export const metadata = {title:"Log in | Kundila"};

export default function Page(){
 return <section className="panel auth"><small>Customer portal</small><h1>Log in</h1>
 <p>Design preview only. Fields are disabled.</p>
 
 <form aria-label="Disabled account preview" method="post">
 <fieldset disabled>
 <label>Email address<input disabled name="email" type="email" autoComplete="username" placeholder="demo@example.invalid"/></label>
 <label>Password<input disabled type="password" name="password" autoComplete="current-password" placeholder="••••••••"/></label>
 </fieldset>
 </form>
 <Link href="/forgot-password">Forgot password?</Link>
 <Link className="btn" href="/dashboard">Explore demo dashboard →</Link>
 <Link href="/register">Create an account</Link>
 </section>
}
