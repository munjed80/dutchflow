import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {summarizeSkill,skillEvidence} from "../src/lib/skill-assessment.ts";
const load=async path=>JSON.parse(await readFile(new URL(path,import.meta.url),"utf8"));
test("independent skill items cover both levels with valid lesson references",async()=>{
 const lessons=[...await load("../src/data/lessons.json"),...await load("../src/data/a2-lessons.json")];
 const listening=await load("../src/data/independent-listening.json"),writing=await load("../src/data/independent-writing.json");
 for(const bank of [listening,writing]){
 assert.equal(new Set(bank.map(q=>q.id)).size,12);
 for(const level of ["A1","A2"])assert.equal(bank.filter(q=>q.level===level).length,6);
 for(const q of bank)assert.ok(lessons.some(l=>l.slug===q.lesson));
 }
 for(const q of listening){assert.ok(q.transcript);assert.equal(new Set(q.options).size,3);assert.ok(q.correctIndex>=0&&q.correctIndex<3);}
 for(const q of writing){assert.ok(q.model);assert.equal(new Set([q.model,...q.alternatives]).size,1+q.alternatives.length);}
});
test("skipped items are excluded from both scores and learning evidence",()=>{
 const attempts=[{id:"1",lesson:"x",outcome:"correct"},{id:"2",lesson:"x",outcome:"practice"},{id:"3",lesson:"y",outcome:"skipped"}];
 assert.deepEqual(summarizeSkill(attempts),{correct:1,assessed:2,skipped:1});
 assert.deepEqual(skillEvidence(attempts),[{lesson:"x",attempts:2,needsPractice:1}]);
 assert.deepEqual(skillEvidence(attempts.slice(2)),[]);
});
