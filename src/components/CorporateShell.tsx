import type { ReactNode } from "react";
import Header from "./SiteHeader";
import Footer from "./SiteFooter";

export default function CorporateShell({path, children, overlay}: {path:string; children:ReactNode; overlay?:ReactNode}) {
  return <div id="orbi-root-canvas" className="orbi-premium min-h-screen bg-[#050816] text-slate-100 antialiased">
    <Header path={path}/>
    <main id="main-content">{children}</main>
    <Footer path={path}/>
    {overlay}
  </div>;
}
