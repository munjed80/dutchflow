import {notFound} from "next/navigation";
import {LanguageExam} from "@/components/LanguageExam";
import bank from "@/data/language-exams.json";
import type {LanguageQuestion} from "@/lib/language-exam";
export function generateStaticParams(){return [{level:"a1"},{level:"a2"}];}
export default async function LanguageExamPage({params}:{params:Promise<{level:string}>}){
 const {level}=await params;
 if(level!=="a1"&&level!=="a2")notFound();
 const questions=(bank as LanguageQuestion[]).filter(q=>q.level===level.toUpperCase());
 return <div className="shell inner-page placement-page"><div className="page-heading"><span className="eyebrow">تدريب مجاني · {level.toUpperCase()}</span><h1>اختبر ما تعلمته.</h1><p>نموذجان متكاملان، 12 سؤالاً لكل محاولة، مع مراجعة الإجابات والتوضيحات.</p></div><LanguageExam questions={questions}/></div>;
}
