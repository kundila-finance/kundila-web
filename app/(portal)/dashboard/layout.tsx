import {Navigation} from "../../navigation";

export default function CustomerLayout({children}:{children:React.ReactNode}){
 return <div className="customerShell">
  <Navigation portal/>
  <main id="content" tabIndex={-1}>{children}</main>
 </div>;
}
