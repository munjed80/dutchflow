import assert from "node:assert/strict";
import test from "node:test";
import { buildDashboard, practiceSignal, rankPractice } from "../src/lib/study-dashboard.ts";
const lessons = [{slug:"one",title:"One",level:"A1",durationMinutes:8},{slug:"two",title:"Two",level:"A1",durationMinutes:12},{slug:"three",title:"Three",level:"A2",durationMinutes:10}];
test("dashboard counts only known unique completions and picks next lesson by level",()=>{
 const plan=buildDashboard(lessons,["one","one","unknown"],"A1",2);
 assert.deepEqual(plan.tracks.map(t=>t.completed),[1,0]);
 assert.equal(plan.tasks[0].href,"/learn/two");
 assert.equal(plan.tasks[1].href,"/review");
 assert.equal(plan.minutes,27);
});
test("dashboard proposes final review for completed track and level-aware resources",()=>{
 const plan=buildDashboard(lessons,["three"],"A2",0);
 assert.equal(plan.tasks[0].href,"/a2-practice/final-review");
 assert.equal(plan.tasks[1].href,"/vocabulary?level=A2");
 assert.equal(plan.tasks[2].href,"/reading?level=A2");
});

test("recent improvement removes resolved practice needs from priorities",()=>{
 const evidence={lesson:"one",skill:"quiz",attempts:24,needsPractice:12,recent:[...Array(4).fill({attempts:3,needsPractice:3}),...Array(4).fill({attempts:3,needsPractice:0})]};
 assert.equal(practiceSignal(evidence).change,1);
 assert.deepEqual(rankPractice(lessons,[evidence],"A1"),[]);
 assert.equal(practiceSignal({...evidence,recent:undefined}).historical,true);
});
test("adaptive plans respect budget, level, diagnostic and review priority",()=>{
 const memory={evidence:[{lesson:"two",skill:"listening",attempts:4,needsPractice:3}],schedule:{},diagnostic:{followUp:true,lessons:[]}};
 const plan=buildDashboard(lessons,[],"A1",2,{memory,duration:15});
 assert.equal(plan.tasks[0].href,"/placement/a2");
 assert.equal(plan.tasks[1].href,"/review");
 assert.equal(plan.minutes,15);
 const longer=buildDashboard(lessons,[],"A1",2,{memory,duration:45});
 assert.ok(longer.tasks.some(t=>t.href==="/learn/two/listening"));
 assert.ok(longer.minutes<=45);
 assert.equal(new Set(longer.tasks.map(t=>t.href)).size,longer.tasks.length);
 assert.deepEqual(rankPractice(lessons,memory.evidence,"A2"),[]);
});
