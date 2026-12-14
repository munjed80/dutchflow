import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {gradeB1Exam} from "../src/lib/b1-exam.ts";
const load=async path=>JSON.parse(await readFile(new URL(path,import.meta.url),"utf8"));
const bank=await load("../src/data/b1-exams.json"),units=await load("../src/data/b1-foundation.json");
test("B1 forms have distinct items, balanced coverage and valid unit links",()=>{
 assert.equal(new Set(bank.map(q=>q.id)).size,18);
 for(const form of [1,2]){
 const items=bank.filter(q=>q.form===form);assert.equal(items.length,9);
 for(const skill of ["reading","grammar","vocabulary"])assert.equal(items.filter(q=>q.skill===skill).length,3);
 for(const q of items){assert.ok(units.some(u=>u.id===q.lesson));assert.equal(new Set(q.options).size,3);assert.ok(Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3);}
 const answers=Object.fromEntries(items.map(q=>[q.id,q.correctIndex]));
 assert.equal(gradeB1Exam(items,answers).correct,9);
 answers[items[0].id]=(items[0].correctIndex+1)%3;
 assert.equal(gradeB1Exam(items,answers).correct,8);
 assert.equal(gradeB1Exam(items,answers).missed[0].id,items[0].id);
 assert.equal(gradeB1Exam(items,{}),null);
 }
});
