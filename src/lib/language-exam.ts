export type LanguageLevel = "A1" | "A2";
export type LanguageQuestion = {id:string;level:LanguageLevel;lesson:string;skill:string;prompt:string;passage:string;options:string[];correctIndex:number;explanation:string};
export function gradeLanguageExam(questions:LanguageQuestion[],answers:Record<string,number>){
 if(!questions.length || questions.some(q=>!Number.isInteger(answers[q.id]) || answers[q.id]<0 || answers[q.id]>=q.options.length)) return null;
 const correct=questions.filter(q=>answers[q.id]===q.correctIndex).length;
 const skills=["vocabulary","grammar","reading"].map(skill=>{const items=questions.filter(q=>q.skill===skill);return {skill,total:items.length,correct:items.filter(q=>answers[q.id]===q.correctIndex).length};});
 return {correct,total:questions.length,skills,missed:questions.filter(q=>answers[q.id]!==q.correctIndex)};
}

// Each authored form is kept intact for comparable skill coverage and stable review.
export function languageExamForm(bank: LanguageQuestion[], form: number): LanguageQuestion[] {
 const count=Math.floor(bank.length/12);
 if(!count || !Number.isSafeInteger(form) || form<0) return [];
 const start=(form%count)*12;
 return bank.slice(start,start+12);
}
