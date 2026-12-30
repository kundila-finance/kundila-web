import "./globals.css";
import "./editorial.css";
import "./refinement.css";

export const metadata = { title: "Kundila Finance Services Limited", robots: { index: false, follow: false } };

export default function Layout({children}: {children: React.ReactNode}) {
 return <html lang="en" data-scroll-behavior="smooth"><body>
 <a className="skip" href="#content">Skip to content</a>
 {children}
 </body></html>
}
