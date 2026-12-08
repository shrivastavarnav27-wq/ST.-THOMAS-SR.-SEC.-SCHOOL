"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
const links = [
  ["/portal","Overview","⌂"],["/portal/academics","Academics","▦"],["/portal/attendance","Attendance","◷"],
  ["/portal/timetable","Timetable","▤"],["/portal/assignments","Assignments","✎"],["/portal/results","Results","▥"],
  ["/portal/notices","Notices","◇"],["/portal/fees","Fees","₹"],["/portal/admin","Administration","⌘"]
];
export default function PortalShell({children}:{children:ReactNode}) {
  const pathname=usePathname();
  return <div className="portalApp">
    <aside className="portalSidebar">
      <Link href="/" className="portalBrand"><span className="brandMark">ST</span><span><b>ST. THOMAS&apos;</b><small>DIGITAL CAMPUS</small></span></Link>
      <div className="sideCaption">WORKSPACE</div>
      <nav className="sideNav" aria-label="Portal navigation">{links.map(([href,label,icon])=><Link key={href} href={href} className={pathname===href?"sideLink selected":"sideLink"}><span>{icon}</span>{label}</Link>)}</nav>
      <div className="sideSafety"><span>◇</span><b>DEMO ENVIRONMENT</b><small>Fictional sample content only. No school records connected.</small></div>
      <Link href="/" className="backHome">← Back to school proposal</Link>
    </aside>
    <main className="portalMain">
      <header className="portalTop"><div><small>ST. THOMAS&apos; SCHOOL / DIGITAL CAMPUS</small><b>School workspace</b></div><span className="demoPill">● DEMO MODE</span></header>
      <div className="portalContent">{children}</div>
      <footer className="portalFooter">Concept prototype · Not an official school service · Do not enter real personal information</footer>
    </main>
  </div>;
}
