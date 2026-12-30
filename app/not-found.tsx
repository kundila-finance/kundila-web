import Link from "next/link";

export default function NotFound(){
 return <main id="content" className="wrap section" tabIndex={-1}>
  <small>404</small><h1>Page not found</h1>
  <p>The address may be incomplete. Return to the homepage or browse the service index.</p>
  <div className="row"><Link className="btn" href="/">Return home</Link><Link href="/services">Our services</Link></div>
 </main>
}
