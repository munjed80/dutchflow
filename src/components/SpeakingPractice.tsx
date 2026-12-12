"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {AudioButton} from "./AudioButton";
export type SpeakingItem={id:string;level:string;title:string;prompt:string;model:string;checks:string[];lesson:string};
export function SpeakingPractice({items}:{items:SpeakingItem[]}){
 const [index,setIndex]=useState(0);
 const [revealed,setRevealed]=useState(false);
 const [checked,setChecked]=useState<string[]>([]);
 const [results,setResults]=useState<number[]>([]);
 const heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{heading.current?.focus();},[index]);
 const done=index===items.length;
 const item=items[index];
 return <div className="skill-assessment"><p className="quiet">تدريب ذاتي على التحدث: قل إجابتك بصوت مسموع ثم قارنها بالنموذج. لا نسجل صوتك ولا نقيّم دقة النطق آلياً.</p><div className="placement-meter" role="progressbar" aria-label="تقدّم المحادثة" aria-valuenow={index} aria-valuemin={0} aria-valuemax={items.length}><span style={{width:`${index/items.length*100}%`}}/></div>
 {done?<section className="panel placement-card"><h2 ref={heading} tabIndex={-1}>ملخّص المحادثة</h2><p>أكملت {items.length} مواقف تدريبية. حققت بحسب تقييمك الذاتي {results.reduce((a,b)=>a+b,0)} من {items.reduce((a,b)=>a+b.checks.length,0)} أهداف تواصل.</p><p>هذه ليست درجة نطق أو اختبار مستوى.</p><button className="button button-secondary" onClick={()=>{setIndex(0);setResults([]);setRevealed(false);setChecked([]);}}>أعد التدريب</button> <Link href="/study">مساحة التعلّم ←</Link></section>:<section className="panel placement-card"><span className="eyebrow">{item.title} · {index+1} / {items.length}</span><h2 ref={heading} tabIndex={-1}>{item.prompt}</h2><p>حاول التحدث قبل إظهار المثال.</p>{!revealed?<button className="button button-primary" onClick={()=>setRevealed(true)}>أظهر النموذج للمقارنة</button>:<><p className="practice-source" lang="nl" dir="ltr">{item.model}</p><AudioButton id={item.id} text={item.model}/><fieldset><legend>ما الذي حققته في إجابتك؟</legend>{item.checks.map(c=><label className="option" key={c}><input type="checkbox" checked={checked.includes(c)} onChange={e=>setChecked(v=>e.target.checked?[...v,c]:v.filter(x=>x!==c))}/>{c}</label>)}</fieldset><div className="placement-actions"><button className="button button-primary" onClick={()=>{setResults(r=>[...r,checked.length]);setIndex(i=>i+1);setChecked([]);setRevealed(false);}}>الموقف التالي</button><Link href={`/learn/${item.lesson}`}>راجع الدرس</Link></div></>}</section>}</div>;
}
