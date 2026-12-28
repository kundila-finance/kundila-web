import Link from "next/link";
export default function Page(){
 return <section className="panel auth"><small>Customer portal</small><h1>Log in</h1>
 <p>Design preview only. Fields are disabled.</p>
 
 <label>Email address<input disabled placeholder="demo@example.invalid"/></label>
 <label>Password<input disabled placeholder="••••••••"/></label>
 <Link href="/forgot-password">Forgot password?</Link>
 <Link className="btn" href="/dashboard">Explore demo dashboard →</Link>
 <Link href="/register">Create an account</Link>
 </section>
}
