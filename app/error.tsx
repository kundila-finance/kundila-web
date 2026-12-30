"use client";
import Link from "next/link";

export default function PageError({reset}:{reset:()=>void}){
 return <section className="section wrap">
  <h1>We couldn’t display this preview.</h1>
  <p role="alert">Check your connection and try loading the page again.</p>
  <div className="row"><button className="btn" onClick={reset}>Try again</button><Link href="/">Return home</Link></div>
 </section>
}
