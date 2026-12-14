export type B1ExamItem={id:string;lesson:string;skill:string;passage:string;prompt:string;options:string[];correctIndex:number;explanation:string;form:number};
export function gradeB1Exam(items:B1ExamItem[],answers:Record<string,number>){
 if(!items.length||items.some(q=>!Number.isInteger(answers[q.id])||answers[q.id]<0||answers[q.id]>=q.options.length))return null;
 const missed=items.filter(q=>answers[q.id]!==q.correctIndex);
 return {total:items.length,correct:items.length-missed.length,missed,skills:["reading","grammar","vocabulary"].map(skill=>{const group=items.filter(q=>q.skill===skill);return {skill,total:group.length,correct:group.filter(q=>answers[q.id]===q.correctIndex).length};})};
}
