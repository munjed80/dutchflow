export type ListeningItem={id:string;level:string;lesson:string;transcript:string;prompt:string;options:string[];correctIndex:number};
export type WritingItem={id:string;level:string;lesson:string;prompt:string;model:string;alternatives:string[]};
export type SkillAttempt={id:string;lesson:string;outcome:"correct"|"practice"|"skipped"};
export function summarizeSkill(attempts:SkillAttempt[]){
 const assessed=attempts.filter(a=>a.outcome!=="skipped");
 return {correct:assessed.filter(a=>a.outcome==="correct").length,assessed:assessed.length,skipped:attempts.length-assessed.length};
}
export function skillEvidence(attempts:SkillAttempt[]){
 const groups=new Map<string,{attempts:number;needsPractice:number}>();
 for(const item of attempts){if(item.outcome==="skipped")continue;const group=groups.get(item.lesson)??{attempts:0,needsPractice:0};group.attempts++;group.needsPractice+=Number(item.outcome==="practice");groups.set(item.lesson,group);}
 return [...groups].map(([lesson,counts])=>({lesson,...counts}));
}
