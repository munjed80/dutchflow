import { StudyDashboard } from "@/components/StudyDashboard";
import { getLessonSummaries } from "@/lib/content";

export const metadata = { title: "مساحة التعلّم" };
export default function StudyPage() {
  const lessons = [...getLessonSummaries("A1"), ...getLessonSummaries("A2")].map(({ slug, title, level, durationMinutes }) => ({ slug, title, level, durationMinutes }));
  return <div className="shell inner-page"><StudyDashboard lessons={lessons}/></div>;
}
