import assert from "node:assert/strict";
import test from "node:test";
import { buildDashboard } from "../src/lib/study-dashboard.ts";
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
