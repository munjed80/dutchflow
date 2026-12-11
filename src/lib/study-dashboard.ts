export type StudyLevel = "A1" | "A2";
export type StudyLesson = { slug: string; title: string; level: StudyLevel; durationMinutes: number };
export function buildDashboard(lessons: StudyLesson[], completed: string[], level: StudyLevel, reviewCount: number) {
  const done = new Set(completed);
  const tracks = (["A1", "A2"] as const).map(level => {
    const group = lessons.filter(lesson => lesson.level === level);
    return { level, total: group.length, completed: group.filter(lesson => done.has(lesson.slug)).length };
  });
  const next = lessons.find(lesson => lesson.level === level && !done.has(lesson.slug));
  const query = level === "A2" ? "?level=A2" : "";
  const tasks = [
    next ? { title: next.title, kind: "lesson", href: "/learn/" + next.slug, minutes: next.durationMinutes } :
      { title: "المراجعة الختامية", kind: "lesson", href: level === "A2" ? "/a2-practice/final-review" : "/a1-practice/final-review", minutes: 15 },
    reviewCount > 0 ? { title: "راجع الجمل المحفوظة", kind: "review", href: "/review", minutes: 5 } :
      { title: "وسّع مفرداتك", kind: "vocabulary", href: "/vocabulary" + query, minutes: 5 },
    { title: "اقرأ نصاً جديداً", kind: "reading", href: "/reading" + query, minutes: 10 },
  ];
  return { tracks, tasks, minutes: tasks.reduce((sum, task) => sum + task.minutes, 0) };
}
