import type { Evidence, StudyMemory } from "./study-memory";

export type StudyLevel = "A1" | "A2";
export type StudyLesson = { slug: string; title: string; level: StudyLevel; durationMinutes: number };
export type StudyTask = { title: string; kind: string; href: string; minutes: number };
export const STUDY_DURATIONS = [15, 30, 45, 60] as const;
export type StudyDuration = typeof STUDY_DURATIONS[number];

export function practiceSignal(e: Evidence) {
  const batches = e.recent ?? [];
  const sum = (items: typeof batches) => items.reduce((a,b)=>({attempts:a.attempts+b.attempts,needsPractice:a.needsPractice+b.needsPractice}),{attempts:0,needsPractice:0});
  const latest = batches.length ? sum(batches.slice(-4)) : {attempts:e.attempts,needsPractice:e.needsPractice};
  const previous = sum(batches.slice(-8,-4));
  const rate = latest.attempts ? latest.needsPractice/latest.attempts : null;
  const previousRate = previous.attempts ? previous.needsPractice/previous.attempts : null;
  const change = rate !== null && previousRate !== null && latest.attempts >= 3 && previous.attempts >= 3 ? previousRate-rate : null;
  return { ...latest, rate, change, historical: !batches.length };
}
export function rankPractice(lessons: StudyLesson[], evidence: Evidence[], level: StudyLevel) {
  const known = new Map(lessons.filter(l=>l.level===level).map(l=>[l.slug,l]));
  return evidence.filter(e=>known.has(e.lesson)).map(e=>({...e,signal:practiceSignal(e)}))
    .filter(e=>e.signal.rate !== null && e.signal.rate>0)
    .sort((a,b)=>(b.signal.rate! * Math.min(1,b.signal.attempts/3))-(a.signal.rate! * Math.min(1,a.signal.attempts/3)) || b.signal.needsPractice-a.signal.needsPractice || a.lesson.localeCompare(b.lesson) || a.skill.localeCompare(b.skill));
}
export function buildDashboard(lessons: StudyLesson[], completed: string[], level: StudyLevel, reviewCount: number, options?: { memory: StudyMemory; duration: StudyDuration }) {
  const done = new Set(completed);
  const tracks = (["A1", "A2"] as const).map(level => {
    const group = lessons.filter(lesson => lesson.level === level);
    return { level, total: group.length, completed: group.filter(lesson => done.has(lesson.slug)).length };
  });
  const next = lessons.find(lesson => lesson.level === level && !done.has(lesson.slug));
  const query = level === "A2" ? "?level=A2" : "";
  const lessonTask: StudyTask = next ? { title: next.title, kind: "lesson", href: "/learn/" + next.slug, minutes: next.durationMinutes } :
    { title: "المراجعة الختامية", kind: "lesson", href: level === "A2" ? "/a2-practice/final-review" : "/a1-practice/final-review", minutes: 15 };
  const reviewTask = reviewCount > 0 ? { title: "راجع الجمل المستحقة", kind: "review", href: "/review", minutes: 5 } :
    { title: "وسّع مفرداتك", kind: "vocabulary", href: "/vocabulary" + query, minutes: 5 };
  const reading = { title: "اقرأ نصاً جديداً", kind: "reading", href: "/reading" + query, minutes: 10 };
  let tasks = [lessonTask, reviewTask, reading];
  if (options) {
    const priority = rankPractice(lessons,options.memory.evidence,level)[0];
    const diagnostic = options.memory.diagnostic;
    const target = diagnostic?.lessons.map(slug=>lessons.find(l=>l.slug===slug && l.level===level)).find(Boolean);
    const candidates: StudyTask[] = [];
    if (diagnostic?.followUp && level==="A1") candidates.push({title:"تابع تقييم A2",kind:"diagnostic",href:"/placement/a2",minutes:10});
    if (reviewCount>0) candidates.push(reviewTask);
    if (priority) {
      const lesson=lessons.find(l=>l.slug===priority.lesson)!;
      candidates.push({title:"تدريب موجّه: "+lesson.title,kind:"targeted",href:"/learn/"+lesson.slug+(priority.skill==="quiz"||priority.skill==="exam"?"":"/"+priority.skill),minutes:10});
    } else if (target && !done.has(target.slug)) candidates.push({title:"راجع: "+target.title,kind:"targeted",href:"/learn/"+target.slug,minutes:target.durationMinutes});
    candidates.push(lessonTask);
    if (!reviewCount) candidates.push(reviewTask);
    candidates.push(reading,{title:"تدرّب على المحادثة",kind:"conversation",href:"/scenarios"+query,minutes:10});
    tasks=[];
    let remaining=options.duration;
    for (const task of candidates) {
      if (tasks.some(t=>t.href===task.href)) continue;
      if (task.minutes<=remaining) {tasks.push(task);remaining-=task.minutes;}
    }
    if (!tasks.length) tasks.push(reviewTask);
  }
  return { tracks, tasks, minutes: tasks.reduce((sum, task) => sum + task.minutes, 0) };
}
