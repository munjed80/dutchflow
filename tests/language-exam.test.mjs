import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {gradeLanguageExam} from "../src/lib/language-exam.ts";
const load=async path=>JSON.parse(await readFile(new URL(path,import.meta.url),"utf8"));
const bank=await load("../src/data/language-exams.json");
const lessons=[...await load("../src/data/lessons.json"),...await load("../src/data/a2-lessons.json")];
test("practice banks contain distinct valid questions and real lesson references",()=>{
 assert.equal(new Set(bank.map(q=>q.id)).size,24);
 for(const level of ["A1","A2"]){
  const items=bank.filter(q=>q.level===level);assert.equal(items.length,12);
  for(const skill of ["grammar","vocabulary","reading"]) assert.ok(items.filter(q=>q.skill===skill).length>=3);
  for(const q of items){assert.ok(lessons.some(l=>l.slug===q.lesson));assert.equal(new Set(q.options).size,3);assert.ok(Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3);assert.ok(q.explanation);}
 }
});
test("grading rejects incomplete answers and reports exact skill counts",()=>{
 const items=bank.filter(q=>q.level==="A2");
 assert.equal(gradeLanguageExam(items,{}),null);
 const answers=Object.fromEntries(items.map(q=>[q.id,q.correctIndex]));
 assert.equal(gradeLanguageExam(items,answers).correct,12);
 answers[items[0].id]=1;
 const result=gradeLanguageExam(items,answers);
 assert.equal(result.correct,11);assert.equal(result.missed[0].id,items[0].id);
 assert.equal(result.skills.reduce((a,s)=>a+s.correct,0),11);
 answers[items[0].id]=3;assert.equal(gradeLanguageExam(items,answers),null);
});
