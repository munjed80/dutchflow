import Link from "next/link";
import {notFound} from "next/navigation";
import units from "@/data/b1-foundation.json";
import {AudioButton} from "@/components/AudioButton";
import {B1Exercise} from "@/components/B1Exercise";
export function generateStaticParams(){return units.map(u=>({id:u.id}));}
export default async function B1Unit({params}:{params:Promise<{id:string}>}){const {id}=await params;const unit=units.find(u=>u.id===id);if(!unit)notFound();return <div className="shell inner-page"><div className="page-heading"><span className="eyebrow">B1 · وحدة تأسيسية</span><h1>{unit.title}</h1></div><section className="panel placement-card"><h2>اقرأ واستمع</h2><p lang="nl" dir="ltr">{unit.text}</p><AudioButton id={unit.id} text={unit.text}/><details><summary>الترجمة العربية</summary><p>{unit.translation}</p></details><h2>القاعدة في سياقها</h2><p>{unit.rule}</p></section><B1Exercise prompt={unit.prompt} options={unit.options} correctIndex={unit.correctIndex}/><section className="panel placement-card"><h2>تطبيق مفتوح</h2><p>{unit.task}</p><p className="quiet">تدرّب شفهياً أو على الورق. لا يوجد تصحيح آلي لهذا النشاط.</p><Link href="/b1">جميع وحدات B1 ←</Link></section></div>;}
