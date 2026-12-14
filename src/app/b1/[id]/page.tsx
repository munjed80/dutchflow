import Link from "next/link";
import {notFound} from "next/navigation";
import units from "@/data/b1-foundation.json";
import stages from "@/data/b1-path.json";
import {AudioButton} from "@/components/AudioButton";
import {B1Progress} from "@/components/B1Progress";
import {B1Exercise} from "@/components/B1Exercise";
export function generateStaticParams(){return units.map(u=>({id:u.id}));}
export default async function B1Unit({params}:{params:Promise<{id:string}>}){
 const {id}=await params;const unit=units.find(u=>u.id===id);if(!unit)notFound();
 const order=stages.flatMap(s=>s.lessonIds);const index=order.indexOf(id);const stage=stages.find(s=>s.lessonIds.includes(id))!;const next=units.find(u=>u.id===order[index+1]);const previous=units.find(u=>u.id===order[index-1]);
 return <div className="shell inner-page b1-course"><div className="page-heading"><span className="eyebrow">B1 · الدرس {index+1} / {order.length}</span><h1>{unit.title}</h1><p>المرحلة {stages.indexOf(stage)+1}: {stage.title}</p><p className="quiet">اقرأ واستمع ← تعلّم المفردات والقواعد ← اختبر فهمك ← طبّق ← سجّل المراجعة</p><Link className="text-link" href="/b1">جميع وحدات B1 ←</Link></div><section className="panel placement-card b1-reading"><h2>اقرأ واستمع</h2><p className="practice-source" lang="nl" dir="ltr">{unit.text}</p><AudioButton id={unit.id} text={unit.text}/><details><summary>الترجمة العربية</summary><p>{unit.translation}</p></details></section><section className="panel placement-card"><h2>مفردات في السياق</h2><dl className="b1-vocabulary">{unit.vocabulary.map(v=><div key={v.dutch}><dt lang="nl" dir="ltr">{v.dutch}</dt><dd>{v.arabic}</dd></div>)}</dl><h2>القاعدة في سياقها</h2><p>{unit.rule}</p></section><B1Exercise prompt={unit.prompt} options={unit.options} correctIndex={unit.correctIndex}/><section className="panel placement-card"><h2>تطبيق مفتوح</h2><p>{unit.task}</p><p className="quiet">تدرّب شفهياً أو اكتب إجابتك على الورق. لا يوجد تصحيح آلي لهذا النشاط.</p><details><summary>قارن مع النموذج</summary><p className="practice-source" lang="nl" dir="ltr">{unit.model}</p></details></section><B1Progress ids={[unit.id]} unit={unit.id}/><nav aria-label="التنقل بين وحدات B1" className="placement-actions">{previous&&<Link className="button button-secondary" href={`/b1/${previous.id}`}>الوحدة السابقة</Link>}{next&&<Link className="button button-primary" href={`/b1/${next.id}`}>الوحدة التالية ←</Link>}<Link className="text-link" href="/b1">جميع الوحدات</Link></nav></div>;
}
