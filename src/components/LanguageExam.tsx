"use client";
import Link from "next/link";
import {useState,useRef,useEffect} from "react";
import {addEvidence,changeMemory} from "@/lib/study-memory";
import {gradeLanguageExam,languageExamForm,type LanguageQuestion} from "@/lib/language-exam";
const labels:Record<string,string>={vocabulary:"المفردات",grammar:"القواعد",reading:"القراءة"};
export function LanguageExam({questions:bank}:{questions:LanguageQuestion[]}){
 const [form,setForm]=useState(0);
 const questions=languageExamForm(bank,form);
 const [answers,setAnswers]=useState<Record<string,number>>({});
 const [index,setIndex]=useState(0);
 const [phase,setPhase]=useState<"question"|"review"|"result">("question");
 const recorded=useRef(false);
 const [saved,setSaved]=useState(false);
 function submit(){
  const graded=gradeLanguageExam(questions,answers);
  if(!graded||recorded.current)return;
  recorded.current=true;
  setSaved(changeMemory(memory=>{const groups=new Map<string,{attempts:number;missed:number}>();for(const q of questions){const g=groups.get(q.lesson)??{attempts:0,missed:0};g.attempts++;g.missed+=Number(answers[q.id]!==q.correctIndex);groups.set(q.lesson,g);}for(const [lesson,g] of groups)memory=addEvidence(memory,lesson,"exam",g.attempts,g.missed);return memory;}));
  setPhase("result");
 }
 const heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{heading.current?.focus();},[index,phase]);
 const q=questions[index];
 const result=phase==="result"?gradeLanguageExam(questions,answers):null;
 const answered=Object.keys(answers).length;
 return <section className="panel placement-card language-exam">
 <span className="eyebrow">النموذج {form%Math.floor(bank.length/12)+1} من {Math.floor(bank.length/12)}</span>
 <p className="quiet">تدريب مستقل مجاني في القراءة والمفردات والقواعد، دون مؤقت أو اعتماد رسمي. لا يقيس الاستماع أو الكتابة أو التحدث.</p>
 {phase==="question"&&<><div className="placement-top"><span className="eyebrow">{labels[q.skill]}</span><span>{answered} / {questions.length}</span></div><div className="placement-meter" role="progressbar" aria-label="الأسئلة المجاب عنها" aria-valuenow={answered} aria-valuemin={0} aria-valuemax={questions.length}><span style={{width:`${answered/questions.length*100}%`}}/></div><h2 ref={heading} tabIndex={-1}>السؤال {index+1} من {questions.length}</h2>{q.passage&&<blockquote className="placement-passage" lang="nl" dir="ltr">{q.passage}</blockquote>}<fieldset className="placement-question"><legend>{q.prompt}</legend><div className="option-list">{q.options.map((option,i)=><label className={`option${answers[q.id]===i?" is-selected":""}`} key={option}><input type="radio" name={q.id} checked={answers[q.id]===i} onChange={()=>setAnswers(a=>({...a,[q.id]:i}))}/><span dir="auto">{option}</span></label>)}</div></fieldset><div className="placement-actions"><button className="button button-primary" disabled={answers[q.id]===undefined} onClick={()=>index===questions.length-1?setPhase("review"):setIndex(index+1)}>{index===questions.length-1?"راجع الإجابات":"السؤال التالي"}</button><button className="button button-secondary" disabled={!index} onClick={()=>setIndex(index-1)}>السؤال السابق</button>{answered===questions.length&&<button className="button button-secondary" onClick={()=>setPhase("review")}>ملخص الإجابات</button>}</div></>}
 {phase==="review"&&<><h2 ref={heading} tabIndex={-1}>راجع إجاباتك قبل التصحيح</h2><ol className="placement-answer-list">{questions.map((item,i)=><li key={item.id}><div><strong>{i+1}. {item.prompt}</strong>{item.passage&&<span lang="nl" dir="ltr">{item.passage}</span>}<span dir="auto">{item.options[answers[item.id]]??"لم تُجب"}</span></div><button className="button button-secondary" onClick={()=>{setIndex(i);setPhase("question");}}>تعديل</button></li>)}</ol><button className="button button-primary" disabled={answered!==questions.length} onClick={submit}>اعرض النتيجة</button></>}
 {result&&<><h2 ref={heading} tabIndex={-1}>نتيجة التدريب</h2><p className="placement-score"><strong>{result.correct}</strong><span>من {result.total} إجابة صحيحة</span></p><div className="study-skill-grid">{result.skills.map(s=><div key={s.skill}><strong>{labels[s.skill]}</strong><span>{s.correct} / {s.total}</span></div>)}</div><p role="status" className="quiet">{saved?"حُفظت إحصاءات التدريب في مساحة التعلّم.":"تعذّر حفظ إحصاءات التدريب محلياً."}</p><Link className="text-link" href="/study">افتح خطتك الشخصية ←</Link><h3>راجع ما تحتاجه</h3>{result.missed.length===0?<p>جميع إجاباتك صحيحة في هذه العينة.</p>:<ol className="language-exam-feedback">{result.missed.map(item=><li key={item.id}><strong>{item.prompt}</strong>{item.passage&&<p lang="nl" dir="ltr">{item.passage}</p>}<p>إجابتك: <bdi>{item.options[answers[item.id]]}</bdi></p><p>الصحيح: <bdi>{item.options[item.correctIndex]}</bdi></p><p>{item.explanation}</p><Link className="text-link" href={`/learn/${item.lesson}`}>راجع الدرس المرتبط ←</Link></li>)}</ol>}<div className="placement-actions"><button className="button button-secondary" onClick={()=>{setForm(v=>v+1);recorded.current=false;setSaved(false);setAnswers({});setIndex(0);setPhase("question");}}>أعد التدريب</button><span className="quiet">ستنتقل إلى نموذج آخر عند إعادة التدريب.</span><Link className="text-link" href="/exams">جميع التدريبات ←</Link></div></>}
 </section>;
}
