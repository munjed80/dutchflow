import {notFound} from "next/navigation";
import Link from "next/link";
import bank from "@/data/b1-exams.json";
import {B1Exam} from "@/components/B1Exam";
export function generateStaticParams(){return [{form:"1"},{form:"2"}];}
export default async function Page({params}:{params:Promise<{form:string}>}){const {form}=await params;if(form!=="1"&&form!=="2")notFound();return <div className="shell inner-page b1-course"><div className="page-heading"><span className="eyebrow">B1 · تدريب ختامي</span><h1>النموذج {form}</h1><p>تسعة أسئلة جديدة، مع تصحيح وتفسير وربط بالوحدات.</p><Link href="/b1">جميع وحدات B1 ←</Link></div><B1Exam items={bank.filter(q=>q.form===Number(form))}/></div>;}
