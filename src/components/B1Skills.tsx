"use client";
import {useState} from "react";
import {AudioButton} from "./AudioButton";
import {updateB1} from "@/lib/b1-progress";
import bank from "@/data/b1-skills.json";
type Skill="listening"|"writing"|"speaking";
export function B1Skills({skill}:{skill:Skill}){
 const items=skill==="listening"?bank.listening:bank.production.filter(x=>x.skill===skill);
 const [index,setIndex]=useState(0);
 const [results,setResults]=useState<number[]>([]);
 const [notice,setNotice]=useState("");
 const item=items[index];
 return <section className="panel placement-card">{!item?<><h2>ملخص التدريب</h2><p>{skill==="listening"?"الإجابات الصحيحة":"أهداف التواصل المحققة ذاتياً"}: {results.filter(n=>n>=0).reduce((a,b)=>a+b,0)} / {results.filter(n=>n>=0).length*(skill==="listening"?1:4)}</p><p>غير محتسب: {results.filter(n=>n<0).length}</p><button className="button button-secondary" onClick={()=>{setIndex(0);setResults([]);setNotice("");}}>أعد التدريب</button></>:<><p>المهمة {index+1} / {items.length}</p><Round key={item.id} item={item} advance={value=>{if(value>=0)setNotice(updateB1(p=>"transcript" in item?{...p,listening:{...p.listening,[item.id]:value===1}}:{...p,production:{...p.production,[item.id]:value}})?"حُفظت نتيجة المهمة محلياً.":"تعذّر حفظ النتيجة.");setResults(r=>[...r,value]);setIndex(i=>i+1);}}/></>}{notice&&<p role="status">{notice}</p>}</section>;
}
type Item=typeof bank.listening[number]|typeof bank.production[number];
function Round({item,advance}:{item:Item;advance:(value:number)=>void}){
 const [heard,setHeard]=useState(false),[selected,setSelected]=useState<number|null>(null),[revealed,setRevealed]=useState(false),[checks,setChecks]=useState<string[]>([]),[draft,setDraft]=useState("");
 return <><h2>{item.prompt}</h2>{"transcript" in item?<><AudioButton id={item.id} text={item.transcript} concealText onPlaybackComplete={()=>setHeard(true)}/><fieldset disabled={!heard||revealed}><legend>اختر الإجابة بعد الاستماع</legend>{item.options.map((o,i)=><label className="option" key={o}><input type="radio" name={item.id} checked={selected===i} onChange={()=>setSelected(i)}/>{o}</label>)}</fieldset>{!revealed?<><button className="button button-primary" disabled={!heard||selected===null} onClick={()=>setRevealed(true)}>تحقّق من الإجابة</button><button className="button button-secondary" onClick={()=>advance(-1)}>تجاوز دون احتساب</button></>:<><p lang="nl" dir="ltr" className="practice-source">{item.transcript}</p><p>{item.explanation}</p><button className="button button-primary" onClick={()=>advance(Number(selected===item.correctIndex))}>متابعة</button></>}</>:<>{item.skill==="writing"?<><label htmlFor="b1-draft">اكتب إجابتك بالهولندية</label><textarea id="b1-draft" dir="ltr" lang="nl" rows={6} maxLength={2000} value={draft} disabled={revealed} onChange={e=>setDraft(e.target.value)}/></>:<p>تحدث بصوت مسموع قبل إظهار النموذج. لا يتم تسجيل صوتك.</p>}{!revealed?<><button className="button button-primary" disabled={item.skill==="writing"&&!draft.trim()} onClick={()=>setRevealed(true)}>قارن مع النموذج</button><button className="button button-secondary" onClick={()=>advance(-1)}>تجاوز دون احتساب</button></>:<><p className="practice-source" lang="nl" dir="ltr">{item.model}</p><fieldset><legend>قيّم أهداف التواصل التي حققتها</legend>{item.checks.map(c=><label className="option" key={c}><input type="checkbox" checked={checks.includes(c)} onChange={e=>setChecks(v=>e.target.checked?[...v,c]:v.filter(x=>x!==c))}/>{c}</label>)}</fieldset><button className="button button-primary" onClick={()=>advance(checks.length)}>حفظ التقييم الذاتي والمتابعة</button></>}</>}</>;
}
