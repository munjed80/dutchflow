"use client";
import Link from "next/link";
import { useState } from "react";
import { useLearning } from "./LearningProvider";
import { useReview } from "./ReviewProvider";
import { useStudyMemory } from "@/lib/use-study-memory";
import { dueIds } from "@/lib/study-memory";
import { buildDashboard, type StudyLevel, type StudyLesson } from "@/lib/study-dashboard";

export function StudyDashboard({ lessons }: { lessons: StudyLesson[] }) {
  const learning = useLearning();
  const review = useReview();
  const study = useStudyMemory();
  const diagnostic = study.ready && !study.error ? study.memory.diagnostic : undefined;
  const due = study.ready && !study.error && review.ready && !review.error ? dueIds(review.ids, study.memory, study.now).length : 0;
  const evidence = study.ready && !study.error ? study.memory.evidence : [];
  const weak = evidence.filter(e => e.needsPractice > 0 && lessons.some(l => l.slug === e.lesson)).sort((a,b) => b.needsPractice - a.needsPractice).slice(0,5);
  const [selected, setSelected] = useState<StudyLevel | null>(null);
  const available = learning.ready && !learning.loading && !learning.error;
  const hasA2 = lessons.some(lesson => lesson.level === "A2" && learning.completedLessons.includes(lesson.slug));
  const level = selected ?? (diagnostic && !diagnostic.followUp ? diagnostic.nextLevel : available && hasA2 ? "A2" : "A1");
  const plan = buildDashboard(lessons, available ? learning.completedLessons : [], level, due);
  return <div className="study-dashboard">
    <section className="dashboard-welcome"><div><span className="eyebrow">مساحة التعلّم</span><h1>خطوتك التالية تبدأ هنا.</h1><p>اختر مسارك، تابع إنجازك، واجمع بين الدروس والممارسة اليومية.</p></div><Link className="button button-primary" href="/placement">اختبر نقطة بدايتك ←</Link></section>
    {!available && <section className="panel dashboard-notice" role={learning.error ? "alert" : "status"}><p>{learning.error || "جارٍ تحميل تقدّمك…"}</p>{learning.error && <button className="button button-secondary" onClick={() => void learning.refresh()}>أعد المحاولة</button>}</section>}
    {study.error && <p role="status" className="quiet">تعذّر قراءة سجل التعلّم المحلي؛ لم تُحتسب بيانات غير متاحة.</p>}
    {diagnostic && <section className="panel dashboard-plan"><span className="eyebrow">آخر تقييم · {diagnostic.stage}</span><h2>{diagnostic.correct} / {diagnostic.total} إجابة صحيحة</h2><p>نتيجة استرشادية وليست شهادة مستوى.</p><div className="study-skill-grid">{diagnostic.skills.map(skill => <div key={skill.title}><strong>{skill.title}</strong><span>{skill.correct} / {skill.total}</span><meter min={0} max={skill.total} value={skill.correct}/></div>)}</div>{diagnostic.followUp && <Link className="button button-primary" href="/placement/a2">تابع تقييم A2 ←</Link>}{diagnostic.lessons.map(slug => {const lesson=lessons.find(l=>l.slug===slug);return lesson ? <p key={slug}><Link className="text-link" href={`/learn/${slug}`}>راجع: {lesson.title} ←</Link></p> : null;})}</section>}
    <div className="dashboard-tracks">{plan.tracks.map(track => <section key={track.level} className="panel dashboard-track"><div className="dashboard-track-top"><span className="level-badge">{track.level}</span><Link className="text-link" href={track.level === "A2" ? "/progress?level=A2" : "/progress"}>التفاصيل ←</Link></div><h2>{track.level === "A1" ? "الأساسيات" : "التواصل اليومي"}</h2>{available ? <><p><strong>{track.completed}</strong> / {track.total} درساً</p><div className="progress-visual" role="progressbar" aria-label={`إنجاز ${track.level}`} aria-valuenow={track.completed} aria-valuemin={0} aria-valuemax={track.total}><div style={{width: `${track.total ? track.completed / track.total * 100 : 0}%`}}/></div></> : <p className="quiet">التقدّم غير متاح حالياً</p>}<button type="button" className="button button-secondary" aria-pressed={level === track.level} onClick={() => setSelected(track.level)}>اختر {track.level}</button></section>)}</div>
    <section className="panel dashboard-plan" aria-labelledby="dashboard-plan-title"><div className="section-heading compact-heading"><div><span className="eyebrow">تدريب مقترح · {level}</span><h2 id="dashboard-plan-title">خطة دراستك</h2></div>{available && <span className="level-badge">نحو {plan.minutes} دقيقة</span>}</div>{available ? <ol>{plan.tasks.map((task, index) => <li key={task.kind}><Link href={task.href}><span className="dashboard-task-number">{index + 1}</span><span><strong>{task.title}</strong><small>{task.minutes} دقائق تقريباً</small></span><span aria-hidden="true">←</span></Link></li>)}</ol> : <p>سنقترح خطة مرتبطة بإنجازك بعد تحميل التقدّم. يمكنك تصفّح الدروس الآن.</p>}<Link className="text-link" href={level === "A2" ? "/a2" : "/learn"}>افتح المسار كاملاً ←</Link></section>
    {weak.length > 0 && <section className="panel dashboard-plan"><h2>موضوعات تحتاج إلى تدريب</h2><p className="quiet">محاولات سابقة، تشمل المساعدة ومقارنة الكتابة بصيغة الدرس؛ ليست تقديراً لإتقان المهارة.</p><ol>{weak.map(e=><li key={`${e.lesson}-${e.skill}`}><Link href={`/learn/${e.lesson}${e.skill === "quiz" ? "" : `/${e.skill}`}`}><span><strong>{lessons.find(l=>l.slug===e.lesson)?.title}</strong><small>{({quiz:"اختبار الدرس",listening:"الاستماع",writing:"الكتابة"})[e.skill]} · {e.needsPractice} من {e.attempts} تحتاج تدريباً</small></span><span aria-hidden="true">←</span></Link></li>)}</ol></section>}
    <section className="panel dashboard-plan"><h2>المراجعة والمعرفة بالمجتمع</h2>{study.ready && !study.error && review.ready && !review.error && <p>مستحق للمراجعة الآن: {due} جملة.</p>}<p>{review.ready && !review.error ? `لديك ${review.ids.length} جملة محفوظة للمراجعة.` : "قائمة المراجعة غير متاحة حالياً."}</p><div className="dashboard-shortcuts"><Link className="button button-secondary" href="/review">قائمة المراجعة</Link><Link className="button button-secondary" href="/knm">مسار KNM</Link><Link className="button button-secondary" href="/exams">التدريبات والامتحانات</Link></div></section>
    <p className="quiet">الخطة تقديرية وليست قياساً لإتقان اللغة. تقدّم الزائر وقائمة المراجعة محفوظان في المتصفح؛ لا نحتاج إلى تسجيل حساب.</p>
  </div>;
}
