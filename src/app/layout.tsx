import { Suspense } from "react";
import type { Metadata } from "next";
import { SiteHeader, SiteHeaderFallback } from "@/components/SiteHeader";
import { LearningProvider } from "@/components/LearningProvider";
import { ReviewProvider } from "@/components/ReviewProvider";
import { lessons } from "@/lib/content";
import { OfflineRegistration } from "@/components/OfflineRegistration";
import { ThemeControl } from "@/components/ThemeControl";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "DutchFlow — تعلّم الهولندية للحياة اليومية", template: "%s | DutchFlow" },
  icons: { icon: "/app-icon.svg", apple: "/app-icon.svg" },
  description: "تعلّم الهولندية بالعربية من مواقف الحياة الحقيقية. دروس وتمارين واختبارات تدريبية مجانية لتعلم اللغة الهولندية.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl" suppressHydrationWarning><body>
    <OfflineRegistration />
    <a className="skip-link" href="#main-content">انتقل إلى المحتوى</a>
    <LearningProvider><ReviewProvider allowedIds={lessons.flatMap((lesson) => lesson.phrases.map((phrase) => phrase.id))}><Suspense fallback={<SiteHeaderFallback />}><SiteHeader /></Suspense>
    <main id="main-content" tabIndex={-1}>{children}</main></ReviewProvider></LearningProvider>
    <footer className="site-footer"><div className="shell footer-inner">
      <span dir="ltr">DutchFlow</span><p>هولندية أوضح، خطوة بعد خطوة.</p>
      <a href="/install">تثبيت التطبيق</a><ThemeControl /><span>© {new Date().getFullYear()} · <a href="https://mhmit.nl" target="_blank" rel="noopener noreferrer">MHM IT</a></span>
    </div></footer>
  </body></html>;
}
