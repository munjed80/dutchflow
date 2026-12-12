import Link from "next/link";
import {SpeakingPractice} from "@/components/SpeakingPractice";
import items from "@/data/speaking-practice.json";
import {parseLevel} from "@/lib/levels";
export const metadata={title:"تدريب المحادثة والتحدث"};
export default async function SpeakingPage({searchParams}:{searchParams:Promise<{level?:string}>}){
 const level=parseLevel((await searchParams).level);
 return <div className="shell inner-page"><div className="page-heading"><span className="eyebrow">تدريب ذاتي · {level}</span><h1>تحدث بثقة أكبر</h1><p>مواقف يومية مع نموذج مسموع وأهداف تواصل واضحة.</p><div className="placement-actions"><Link className="button button-secondary" href="/speaking">A1</Link><Link className="button button-secondary" href="/speaking?level=A2">A2</Link></div></div><SpeakingPractice key={level} items={items.filter(i=>i.level===level)}/></div>;
}
