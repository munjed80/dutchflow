"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {AudioButton} from "./AudioButton";
import {addEvidence,changeMemory} from "@/lib/study-memory";
import {normalizeWriting,MAX_WRITING_LENGTH} from "@/lib/writing";
import {summarizeSkill,skillEvidence,type SkillAttempt,type ListeningItem,type WritingItem} from "@/lib/skill-assessment";

type Item=ListeningItem|WritingItem;
function Round({item,advance}:{item:Item;advance:(outcome:SkillAttempt["outcome"])=>void}){
 const [heard,setHeard]=useState(false);
 const [selected,setSelected]=useState<number|null>(null);
 const [answer,setAnswer]=useState("");
 const [outcome,setOutcome]=useState<SkillAttempt["outcome"]|null>(null);
 const heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{heading.current?.focus();},[]);
 const listening="transcript" in item;
 return <section className="panel placement-card skill-assessment-card">
 <h2 ref={heading} tabIndex={-1}>{item.prompt}</h2>
 {listening?<><AudioButton id={item.id} text={item.transcript} concealText onPlaybackComplete={()=>setHeard(true)}/><p className="quiet">استمع إلى المقطع كاملاً قبل الإجابة. إن تعذّر الصوت، يمكنك تجاوز السؤال دون احتسابه.</p>
 <fieldset disabled={!heard||outcome!==null}><legend>اختر الإجابة</legend><div className="option-list">{item.options.map((option,i)=><label className="option" key={option}><input type="radio" name={item.id} checked={selected===i} onChange={()=>setSelected(i)}/><span>{option}</span></label>)}</div></fieldset>
 {outcome===null&&<button className="button button-primary" disabled={!heard||selected===null} onClick={()=>setOutcome(selected===item.correctIndex?"correct":"practice")}>تحقّق من الإجابة</button>}
 {outcome!==null&&<div className="listening-feedback"><p lang="nl" dir="ltr">{item.transcript}</p><p>الإجابة الصحيحة: {item.options[item.correctIndex]}</p></div>}</>:<>
 <label htmlFor="skill-writing">إجابتك بالهولندية</label><textarea id="skill-writing" lang="nl" dir="ltr" rows={4} maxLength={MAX_WRITING_LENGTH} value={answer} disabled={outcome!==null} onChange={e=>setAnswer(e.target.value)}/>
 {outcome===null&&<button className="button button-primary" disabled={!normalizeWriting(answer)} onClick={()=>setOutcome([item.model,...item.alternatives].some(v=>normalizeWriting(v)===normalizeWriting(answer))?"correct":"practice")}>قارن مع الصيغ النموذجية</button>}
 {outcome!==null&&<div className="writing-feedback"><p>{outcome==="correct"?"تطابق إحدى الصيغ المقبولة.":"تختلف عن الصيغ الموجودة. قد تكون إجابتك صحيحة لغوياً بصياغة أخرى."}</p>{[item.model,...item.alternatives].map(v=><p key={v} lang="nl" dir="ltr">{v}</p>)}</div>}</>}
 <div className="placement-actions">{outcome===null?<button className="button button-secondary" onClick={()=>setOutcome("skipped")}>تجاوز السؤال</button>:<><p role="status">{outcome==="skipped"?"لم يُحتسب السؤال.":outcome==="correct"?"إجابة مطابقة.":"يُنصح بمراجعة هذا الموضوع."}</p><button className="button button-primary" onClick={()=>advance(outcome)}>متابعة</button></>}</div>
 </section>;
}
export function IndependentSkillAssessment({items,skill}:{items:Item[];skill:"listening"|"writing"}){
 const [attempts,setAttempts]=useState<SkillAttempt[]>([]);
 const [session,setSession]=useState(0);
 const [saved,setSaved]=useState<boolean|null>(null);
 const busy=useRef(false);
 const index=attempts.length,done=index===items.length,summary=summarizeSkill(attempts);
 function advance(outcome:SkillAttempt["outcome"]){
  if(busy.current||done)return;
  busy.current=true;
  const item=items[index],next=[...attempts,{id:item.id,lesson:item.lesson,outcome}];
  setAttempts(next);
  if(next.length===items.length){const groups=skillEvidence(next);setSaved(groups.length?changeMemory(memory=>groups.reduce((m,g)=>addEvidence(m,g.lesson,skill,g.attempts,g.needsPractice),memory)):null);}
 }
 useEffect(()=>{busy.current=false;},[index,session]);
 return <div className="skill-assessment">
 <p className="quiet">{skill==="listening"?"يستخدم التدريب صوت الجهاز الهولندي عند غياب التسجيل. جودة الصوت تختلف حسب الجهاز.":"نقارن الإجابة بصيغ محددة، وليس بتحليل شامل للقواعد أو المعنى. اختلاف الصياغة لا يثبت وجود خطأ."} لا يمنح هذا التدريب شهادة مستوى.</p>
 <div className="placement-meter" role="progressbar" aria-label="تقدّم التدريب" aria-valuenow={index} aria-valuemin={0} aria-valuemax={items.length}><span style={{width:`${index/items.length*100}%`}}/></div>
 {!done?<><p>السؤال {index+1} من {items.length}</p><Round key={`${session}-${index}`} item={items[index]} advance={advance}/></>:<section className="panel placement-card"><h2>ملخّص التدريب</h2><p>{summary.correct} من {summary.assessed} {skill==="writing"?"إجابات مطابقة للصيغ":"إجابات صحيحة"}</p><p>أسئلة غير محتسبة: {summary.skipped}</p>{!summary.assessed&&<p>لا توجد إجابات قابلة للتقييم في هذه الجولة.</p>}{saved!==null&&<p role="status">{saved?"حُفظت إحصاءات التدريب محلياً.":"تعذّر حفظ إحصاءات التدريب."}</p>}
 {attempts.filter(a=>a.outcome==="practice").map(a=><p key={a.id}><Link className="text-link" href={`/learn/${a.lesson}/${skill}`}>راجع: {items.find(i=>i.id===a.id)?.prompt} ←</Link></p>)}
 <div className="placement-actions"><button className="button button-secondary" onClick={()=>{setAttempts([]);setSaved(null);setSession(s=>s+1);}}>أعد التدريب</button><Link className="button button-primary" href="/study">مساحة التعلّم</Link><Link href="/exams">جميع التدريبات</Link></div></section>}
 </div>;
}
