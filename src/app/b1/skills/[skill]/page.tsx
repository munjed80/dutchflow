import Link from "next/link";
import {notFound} from "next/navigation";
import {B1Skills} from "@/components/B1Skills";
export function generateStaticParams(){return ["listening","writing","speaking"].map(skill=>({skill}));}
export default async function Page({params}:{params:Promise<{skill:string}>}){const {skill}=await params;if(skill!=="listening"&&skill!=="writing"&&skill!=="speaking")notFound();const titles={listening:"فهم المسموع",writing:"الكتابة المترابطة",speaking:"التحدث والتواصل"};return <div className="shell inner-page b1-course skill-assessment"><div className="page-heading"><span className="eyebrow">B1 · تدريب مستقل</span><h1>{titles[skill]}</h1><p>{skill==="listening"?"يعتمد الصوت على نطق الجهاز عند غياب التسجيل.":"تقييم ذاتي وفق أهداف تواصل محددة؛ لا يتم حفظ النص أو الصوت ولا توجد درجة آلية للإتقان."}</p><Link href="/b1">جميع وحدات B1 ←</Link></div><B1Skills skill={skill}/></div>;}
