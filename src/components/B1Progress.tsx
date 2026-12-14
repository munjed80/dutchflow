"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {B1_KEY,readB1,updateB1,type B1Progress} from "@/lib/b1-progress";
export function B1Progress({ids,unit}:{ids:string[];unit?:string}){
 const [record,setRecord]=useState<B1Progress|null>(null);
 const [error,setError]=useState(false);
 const [notice,setNotice]=useState("");
 const [confirm,setConfirm]=useState(false);
 useEffect(()=>{const refresh=()=>{try{setRecord(readB1(localStorage.getItem(B1_KEY)));setError(false);}catch{setRecord(null);setError(true);}};refresh();window.addEventListener("dutchflow-b1",refresh);window.addEventListener("storage",refresh);return()=>{window.removeEventListener("dutchflow-b1",refresh);window.removeEventListener("storage",refresh);};},[]);
 const done=ids.filter(id=>record?.completed.includes(id));
 return <section className="panel placement-card"><h2>{unit?"إنجاز الوحدة":"تقدّمك في B1"}</h2>{error?<p role="status">تعذّر قراءة سجل B1. يمكنك استعادة السجل بحذفه من هذا الجهاز.</p>:record&&<><p>{done.length} من {ids.length} وحدة راجعتها</p><progress aria-label="إنجاز B1" value={done.length} max={ids.length}/>{unit?<button className="button button-secondary" disabled={done.includes(unit)} onClick={()=>setNotice(updateB1(p=>({...p,completed:[...new Set([...p.completed,unit])]}))?"تم حفظ الإنجاز.":"تعذّر الحفظ.")}>{done.includes(unit)?"راجعت هذه الوحدة":"أنهيت مراجعة الوحدة"}</button>:<><p>الاستماع: {Object.values(record.listening).filter(Boolean).length} صحيحة من {Object.keys(record.listening).length} سؤالاً جرى تقييمه.</p><p>مهام الإنتاج التي قيّمتها ذاتياً: {Object.keys(record.production).length} / 6</p>{ids.find(id=>!done.includes(id))&&<Link className="button button-primary" href={"/b1/"+ids.find(id=>!done.includes(id))}>تابع الوحدة التالية ←</Link>}</>}</>}{!unit&&<div className="placement-actions">{!confirm?<button className="button button-secondary" onClick={()=>setConfirm(true)}>حذف سجل B1</button>:<><button className="button button-secondary" onClick={()=>{try{localStorage.removeItem(B1_KEY);window.dispatchEvent(new Event("dutchflow-b1"));setNotice("حُذف سجل B1 فقط.");setConfirm(false);}catch{setNotice("تعذّر الحذف.");}}}>تأكيد حذف سجل B1</button><button className="button button-secondary" onClick={()=>setConfirm(false)}>إلغاء</button></>}</div>}{notice&&<p role="status">{notice}</p>}<p className="quiet">الإنجاز تسجيل ذاتي للمراجعة وليس إثباتاً لإتقان المستوى. يبقى السجل على هذا المتصفح.</p></section>;
}
