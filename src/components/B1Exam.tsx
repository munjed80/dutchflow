"use client";
import {useState,useRef} from "react";
import Link from "next/link";
import {gradeB1Exam,type B1ExamItem} from "@/lib/b1-exam";
import {addEvidence,changeMemory} from "@/lib/study-memory";
const labels:Record<string,string>={reading:"القراءة",grammar:"القواعد",vocabulary:"المفردات"};
export function B1Exam({items}:{items:B1ExamItem[]}){
 const [answers,setAnswers]=useState<Record<string,number>>({});
 const [index,setIndex]=useState(0);
 const [phase,setPhase]=useState<"question"|"review"|"result">("question");
 const [saved,setSaved]=useState(false);
 const recorded=useRef(false);
 const item=items[index],result=phase==="result"?gradeB1Exam(items,answers):null;
 function submit(){const grade=gradeB1Exam(items,answers);if(!grade||recorded.current)return;recorded.current=true;setSaved(changeMemory(memory=>items.reduce((m,q)=>addEvidence(m,q.lesson,"exam",1,Number(answers[q.id]!==q.correctIndex)),memory)));setPhase("result");}
 return <section className="panel placement-card b1-exam"><p className="quiet">تدريب ختامي في القراءة والقواعد والمفردات. لا يمثل شهادة مستوى أو امتحاناً رسمياً.</p>
 {phase==="question"&&<><p>{labels[item.skill]} · السؤال {index+1} / {items.length}</p><progress aria-label="الأسئلة المجاب عنها" value={Object.keys(answers).length} max={items.length}/><p lang="nl" dir="ltr" className="practice-source">{item.passage}</p><fieldset><legend>{item.prompt}</legend>{item.options.map((o,i)=><label className="option" key={o}><input type="radio" name={item.id} checked={answers[item.id]===i} onChange={()=>setAnswers(a=>({...a,[item.id]:i}))}/><span dir="auto">{o}</span></label>)}</fieldset><div className="placement-actions"><button className="button button-secondary" disabled={!index} onClick={()=>setIndex(i=>i-1)}>السابق</button><button className="button button-primary" disabled={answers[item.id]===undefined} onClick={()=>index===items.length-1?setPhase("review"):setIndex(i=>i+1)}>{index===items.length-1?"راجع الإجابات":"التالي"}</button></div></>}
 {phase==="review"&&<><h2>راجع إجاباتك</h2><ol className="placement-answer-list">{items.map((q,i)=><li key={q.id}><div><strong>{q.prompt}</strong><p lang="nl" dir="ltr">{q.passage}</p><p>{q.options[answers[q.id]]}</p></div><button className="button button-secondary" onClick={()=>{setIndex(i);setPhase("question");}}>تعديل</button></li>)}</ol><button className="button button-primary" onClick={submit}>اعرض النتيجة</button></>}
 {result&&<><h2>نتيجة التدريب: {result.correct} / {result.total}</h2><div className="study-skill-grid">{result.skills.map(s=><div key={s.skill}>{labels[s.skill]} · {s.correct} / {s.total}</div>)}</div><p role="status">{saved?"حُفظت مؤشرات المراجعة محلياً.":"تعذّر حفظ مؤشرات المراجعة."}</p>{result.missed.map(q=><article className="panel" key={q.id}><h3>{q.prompt}</h3><p lang="nl" dir="ltr">{q.passage}</p><p>الإجابة الصحيحة: {q.options[q.correctIndex]}</p><p>{q.explanation}</p><Link href={"/b1/"+q.lesson}>راجع الوحدة ←</Link></article>)}<div className="placement-actions"><Link className="button button-primary" href="/b1">تابع مسار B1</Link><button className="button button-secondary" onClick={()=>{recorded.current=false;setSaved(false);setAnswers({});setIndex(0);setPhase("question");}}>أعد التدريب</button></div></>}
 </section>;
}
