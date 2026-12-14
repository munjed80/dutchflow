"use client";
import Link from "next/link";
import {useStudyMemory} from "@/lib/use-study-memory";
import {practiceSignal} from "@/lib/study-dashboard";
import units from "@/data/b1-foundation.json";
export function B1Recommendations(){
 const study=useStudyMemory();
 if(!study.ready)return null;
 if(study.error)return <p className="quiet">تعذّر تحميل توصيات B1.</p>;
 const titles=new Map(units.map(u=>[u.id,u.title]));
 const needs=study.memory.evidence.filter(e=>titles.has(e.lesson)&&e.skill==="exam").map(e=>({...e,signal:practiceSignal(e)})).filter(e=>(e.signal.rate??0)>0).sort((a,b)=>(b.signal.rate??0)*Math.min(1,b.signal.attempts/3)-(a.signal.rate??0)*Math.min(1,a.signal.attempts/3)||b.signal.needsPractice-a.signal.needsPractice).slice(0,5);
 if(!needs.length)return <section className="panel dashboard-plan"><h2>مراجعة B1 الموجّهة</h2><p>أكمل أحد النموذجين لتحديد موضوعات المراجعة، إن ظهرت حاجة إليها.</p><Link href="/b1/exams/1">ابدأ النموذج الأول ←</Link></section>;
 return <section className="panel dashboard-plan"><h2>مراجعة B1 الموجّهة</h2><p className="quiet">توصيات بحسب نتائج الامتحانات التدريبية الحديثة، وليست قياساً للإتقان.</p><ol>{needs.map(e=><li key={e.lesson}><Link href={"/b1/"+e.lesson}><span><strong>{titles.get(e.lesson)}</strong><small>{e.signal.needsPractice} من {e.signal.attempts} تحتاج مراجعة</small></span><span aria-hidden="true">←</span></Link></li>)}</ol><Link href="/b1">مسار B1 ←</Link></section>;
}
