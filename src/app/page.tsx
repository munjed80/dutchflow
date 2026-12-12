import Link from "next/link";
import b1Units from "@/data/b1-foundation.json";
import { lessons, getLevelLessons } from "@/lib/content";

export default function HomePage() {
  const featuredLessons = lessons.filter((lesson) => ["introductions", "at-the-shop", "doctor-appointment"].includes(lesson.slug));
  const tracks = [
    { code: "A1", title: "ابدأ من الأساسيات", description: "التعارف، الأرقام، التسوق، المواعيد ومواقف الحياة الأولى.", count: `${getLevelLessons("A1").length} درساً`, href: "/learn", tone: "orange" },
    { code: "A2", title: "تواصل باستقلالية أكبر", description: "العمل والسكن والرسائل والمحادثات اليومية الأكثر تعقيداً.", count: `${getLevelLessons("A2").length} درساً`, href: "/a2", tone: "blue" },
    { code: "KNM", title: "تعرّف إلى المجتمع الهولندي", description: "موضوعات الحياة في هولندا وتدريبات المعرفة بالمجتمع.", count: "دروس وامتحانات تدريبية", href: "/knm", tone: "red" },
  ];
  const resources = [
    { icon: "book", title: "القراءة", description: "نصوص ورسائل ومواقف واقعية", href: "/reading" },
    { icon: "words", title: "المفردات", description: "ابحث عن الكلمات وراجع الأمثلة", href: "/vocabulary" },
    { icon: "grammar", title: "القواعد", description: "افهم تركيب الجملة الهولندية", href: "/grammar" },
    { icon: "sound", title: "النطق", description: "تدرّب على الأصوات والحروف", href: "/pronunciation" },
    { icon: "chat", title: "المحادثات", description: "تفاعل مع مواقف الحياة اليومية", href: "/scenarios" },
    { icon: "review", title: "المراجعة", description: "استرجع الجمل التي حفظتها", href: "/review" },
  ];
  return <>
    <section className="hero"><div className="shell hero-grid">
      <div className="hero-copy">
        <span className="eyebrow"><span className="accent-line" /> الهولندية كما تعيشها</span>
        <h1>افهم ما يُقال حولك.<br /><em>وتكلّم بثقة.</em></h1>
        <p>دروس قصيرة تبدأ من المواقف التي تواجهها في هولندا: في العيادة، والمتجر، والعمل. شرح واضح بالعربية، واستماع وتمارين يمكنك البدء بها مجاناً.</p>
        <div className="hero-actions"><Link href="/learn/introductions" className="button button-primary">ابدأ أول درس مجاناً <span aria-hidden="true">←</span></Link><Link href="/placement" className="text-link">اختبر نقطة بدايتك <span aria-hidden="true">↗</span></Link></div>
        <div className="hero-note"><span className="note-symbol">✓</span> الدروس مجانية <span className="note-divider" /> بدون تسجيل إلزامي</div>
      </div>
      <div className="hero-art" aria-label="مثال على محادثة هولندية مع ترجمتها بالعربية">
        <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
        <div className="art-label" lang="nl" dir="ltr">EEN GESPREK BEGINT HIER</div>
        <div className="conversation-card"><div className="conversation-top"><span className="live-dot" /> LES 01 <span className="conversation-pager" dir="ltr">01 / {lessons.length}</span></div>
          <span className="conversation-icon" aria-hidden="true">“</span>
          <p lang="nl" dir="ltr">Hoe gaat het<br />met u?</p><span className="conversation-translation">كيف حالك؟</span>
          <div className="conversation-bottom"><span>موقف يومي · التعارف</span><span className="sound-wave" aria-hidden="true">▂ ▅ ▃ ▆ ▃</span></div>
        </div>
        <div className="art-caption">من أول جملة إلى أول محادثة.</div>
      </div>
    </div></section>

    <section className="feature-strip"><div className="shell feature-strip-inner"><span>من الصفر إلى أول محادثة</span><span className="strip-separator" /><span>تعلم من مواقف حقيقية</span><span className="strip-separator" /><span>استمع · افهم · طبّق</span></div></section>

    <section className="shell dashboard-entry"><div><span className="eyebrow">مساحتك الشخصية</span><h2>تعلّم بخطة واضحة</h2><p>تابع إنجازك واختر تدريبك التالي دون حساب.</p></div><Link className="button button-primary" href="/study">افتح مساحة التعلّم ←</Link></section>
    <section className="shell home-discovery" aria-labelledby="tracks-heading">
      <div className="section-heading"><div><span className="eyebrow">اختر مسارك</span><h2 id="tracks-heading">لكل مرحلة طريق واضح.</h2></div><Link className="text-link" href="/placement">لست متأكداً من مستواك؟ ←</Link></div>
      <div className="home-track-grid">{tracks.map((track) => <Link className={`home-track home-track-${track.tone}`} href={track.href} key={track.code}><span className="home-track-code" dir="ltr">{track.code}</span><span className="home-track-count">{track.count}</span><h3>{track.title}</h3><p>{track.description}</p><span className="home-track-link">استكشف المسار <span aria-hidden="true">←</span></span></Link>)}</div>
    </section>
    <section className="shell dashboard-entry"><div><span className="eyebrow">B1 · إصدار تأسيسي</span><h2>تجاوز حدود A2</h2><p>{b1Units.length} وحدات تمهيدية للتعبير عن الرأي والعمل والمراسلات. المنهج الكامل قيد التطوير.</p></div><Link className="button button-secondary" href="/b1">استكشف وحدات B1 ←</Link></section>
    <section className="home-resource-section"><div className="shell home-discovery" aria-labelledby="resources-heading"><div className="section-heading"><div><span className="eyebrow">تعلّم بطريقتك</span><h2 id="resources-heading">مهارات ومكتبات التدريب</h2></div><p>اختر مهارة تحتاج إلى تحسينها، أو عد إلى ما حفظته للمراجعة.</p></div><div className="home-resource-grid">{resources.map((item) => <Link key={item.href} href={item.href} className="home-resource"><span className="home-resource-icon" aria-hidden="true"><ResourceIcon name={item.icon}/></span><div><h3>{item.title}</h3><p>{item.description}</p></div><span className="home-resource-arrow" aria-hidden="true">←</span></Link>)}</div></div></section>

    <section className="shell home-section" id="how-it-works"><div className="section-heading"><div><span className="eyebrow">طريقة التعلّم</span><h2>خطوات صغيرة. تقدّم حقيقي.</h2></div><p>كل درس يضع اللغة في سياق تستطيع استخدامه اليوم، دون أن يغرقك بالقواعد من البداية.</p></div>
      <div className="method-grid"><article className="method-card"><span className="method-number">01</span><h3>افهم الموقف</h3><p>اعرف ما الذي تريد قوله، وأين ستحتاج هذه الجملة في حياتك.</p></article><article className="method-card"><span className="method-number">02</span><h3>استمع وكرّر</h3><p>استمع إلى الجمل الهولندية بالسرعة العادية أو البطيئة واقرأ شرحها بالعربية.</p></article><article className="method-card"><span className="method-number">03</span><h3>تدرّب وتقدّم</h3><p>أجب عن أسئلة قصيرة، ثم انتقل إلى الموقف التالي عندما تتقن الدرس.</p></article></div>
    </section>

    <section className="lessons-section"><div className="shell"><div className="section-heading"><div><span className="eyebrow">ابدأ من هنا · A1</span><h2>أول مواقف ستواجهها</h2></div><Link className="text-link" href="/learn">كل الدروس <span aria-hidden="true">←</span></Link></div>
      <div className="lesson-grid">{featuredLessons.map((lesson) => <Link className="lesson-tile" href={`/learn/${lesson.slug}`} key={lesson.slug}>
        <div className="lesson-tile-top"><span className="level-badge">{lesson.level}</span><span>{lesson.durationMinutes} دقائق</span></div><span className="lesson-tile-number">{lesson.number}</span><h3>{lesson.title}</h3><p lang="nl" dir="ltr">{lesson.dutchTitle}</p><span className="tile-footer">ابدأ الدرس <span aria-hidden="true">←</span></span>
      </Link>)}</div>
    </div></section>

    <section className="shell pricing-section"><div className="pricing-copy"><span className="eyebrow">التعلّم متاح للجميع</span><h2>تعلّم الهولندية.<br /><em>خطوة بخطوة، مجاناً.</em></h2><p>دروس A1 وA2، وتمارين القراءة والاستماع، والتحضير للمعرفة بالمجتمع الهولندي KNM. ابدأ الآن بلا تسجيل أو اشتراك.</p><Link className="text-link" href="/learn">استكشف الدروس <span aria-hidden="true">←</span></Link></div><div className="pricing-card"><span className="price-kicker">تعلّم على طريقتك</span><h3>المحتوى متاح مجاناً</h3><div className="pricing-rule" /><p>اختبر مستواك، راجع إجاباتك، وتابع تقدمك على جهازك. المزيد من التمارين قيد الإعداد.</p><Link className="coming-soon" href="/exams">انتقل إلى التدريبات المجانية ←</Link></div></section>
  </>;
}

function ResourceIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    book: "M3 4h7a2 2 0 0 1 2 2v15a3 3 0 0 0-3-3H3zM21 4h-7a2 2 0 0 0-2 2v15a3 3 0 0 1 3-3h6z",
    words: "M4 20 9 4l5 16M6 14h6M16 8h5M18.5 8v12",
    grammar: "M4 5h16M4 10h10M4 15h16M4 20h10",
    sound: "M3 10v4h4l5 4V6l-5 4zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14",
    chat: "M4 4h16v12H9l-5 4zM8 9h8M8 12h5",
    review: "M4 12a8 8 0 1 1 2 5M4 5v7h7M12 8v4l3 2",
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
