import type { Metadata } from "next";
import { PlacementCheck } from "@/components/PlacementCheck";
import { placementA2Bank } from "@/lib/server/placement";
import { publicPlacement } from "@/lib/placement-scoring";
import { getLessonSummaries } from "@/lib/content";

export const metadata: Metadata = {
  title: "تقييم A2 المجاني",
  description: "أسئلة إضافية في المفردات والقواعد وفهم النصوص لاختيار مسار تعلم مناسب.",
};

export default function PlacementA2Page() {
  return <div className="shell inner-page placement-page">
    <div className="page-heading"><span className="eyebrow">المرحلة التالية · A2</span><h1>تحدّ جديد.<br /><em>اختبر فهمك.</em></h1><p>هذه عيّنة أصعب من اختبار الأساسيات، تساعدك على اختيار ما تحتاج إلى مراجعته.</p></div>
    <PlacementCheck assessment={publicPlacement(placementA2Bank)} lessons={getLessonSummaries("A2").map(({ slug, title }) => ({ slug, title }))} />
  </div>;
}
