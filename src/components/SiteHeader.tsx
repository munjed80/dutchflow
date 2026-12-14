"use client";

import Link from "next/link";
import { useLearning } from "./LearningProvider";
import { useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const links = [
  { href: "/learn", label: "الدروس" },
  { href: "/review", label: "المراجعة" },
  { href: "/exams", label: "الامتحانات" },
  { href: "/progress", label: "تقدّمي" },
  { href: "/study", label: "مساحتي" },
  { href: "/account", label: "حسابي" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const level = searchParams.get("level") === "A2" || /^\/(a2(?:[/-]|$)|learn\/a2-|reading\/a2-|scenarios\/a2-)/.test(pathname) ? "A2" : "A1";
  return <HeaderNavigation pathname={pathname} level={level} />;
}

export function SiteHeaderFallback() {
  return <HeaderNavigation pathname="" level="A1" />;
}

function HeaderNavigation({ pathname, level }: { pathname: string; level: "A1" | "A2" }) {
  const { enabled } = useLearning();
  const [expanded,setExpanded] = useState(false);
  const learningRoute = /^\/(learn|reading|vocabulary|scenarios|grammar|pronunciation|curriculum|a1-practice|a2(?:[/-]|$))/.test(pathname);
  const catalogueHref = level === "A2" ? "/learn?level=A2" : "/learn";

  return (
    <>
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label="DutchFlow — الرئيسية">
          <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M9 10h10c9 0 15 6 15 14s-6 14-15 14H9V10Z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round"/><path d="m22 24 7 6 10-13" stroke="#ffb57d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
          <span className="brand-wordmark" dir="ltr">Dutch<span>Flow</span><small>LEARN · LIVE · BELONG</small></span>
        </Link>
        <button className="nav-toggle" type="button" aria-expanded={expanded} aria-controls="primary-navigation" onClick={()=>setExpanded(v=>!v)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d={expanded?"M6 6l12 12M18 6 6 18":"M4 6h16M4 12h16M4 18h16"}/></svg> القائمة</button>
        <nav id="primary-navigation" className={`main-nav${expanded?" nav-open":""}`} aria-label="القائمة الرئيسية">
          {links.filter(link=>link.href!=="/account"||enabled).map((link) => (
            <Link
              key={link.href}
              onClick={()=>setExpanded(false)}
              href={link.href === "/learn" ? catalogueHref : link.href === "/progress" && level === "A2" ? "/progress?level=A2" : link.href}
              aria-current={pathname === link.href ? "page" : link.href === "/learn" && learningRoute ? "location" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link className="header-action" href={catalogueHref}>
          اختر درسك <span aria-hidden="true">←</span>
        </Link>
      </div>
    </header>
    {level === "A2" && (learningRoute || pathname === "/progress") && <nav className="mobile-study-nav" aria-label="تنقل A2 على الموبايل">
      <Link href="/learn?level=A2" aria-current={pathname.startsWith("/learn") ? "location" : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h7a3 3 0 0 1 2 1 3 3 0 0 1 2-1h7v15h-7a3 3 0 0 0-2 1 3 3 0 0 0-2-1H3zM12 5v15" /></svg>تصفّح A2</Link>
      <Link href="/a2" aria-current={pathname === "/a2" ? "page" : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16" /></svg>خريطة A2</Link>
      <Link href="/progress?level=A2" aria-current={pathname === "/progress" ? "page" : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7" /></svg>إنجازي</Link>
    </nav>}
    </>
  );
}
