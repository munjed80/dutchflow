import {notFound} from "next/navigation";
import {IndependentSkillAssessment} from "@/components/IndependentSkillAssessment";
import listening from "@/data/independent-listening.json";
import writing from "@/data/independent-writing.json";
export function generateStaticParams(){return ["a1","a2"].flatMap(level=>["listening","writing"].map(skill=>({level,skill})));}
export default async function SkillPage({params}:{params:Promise<{level:string;skill:string}>}){
 const {level,skill}=await params;
 if(!["a1","a2"].includes(level)||(skill!=="listening"&&skill!=="writing"))notFound();
 const items=(skill==="listening"?listening:writing).filter(i=>i.level===level.toUpperCase());
 return <div className="shell inner-page placement-page"><div className="page-heading"><span className="eyebrow">تدريب مجاني · {level.toUpperCase()}</span><h1>{skill==="listening"?"اختبر فهمك المسموع":"تدرّب على الكتابة"}</h1><p>ستة أسئلة مستقلة مع مراجعة الإجابات وربطها بخطتك الشخصية.</p></div><IndependentSkillAssessment items={items} skill={skill}/></div>;
}
