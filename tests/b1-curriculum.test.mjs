import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {renderOfflineCourse} from "../scripts/generate-offline-reader.mjs";
const units=JSON.parse(await readFile(new URL("../src/data/b1-foundation.json",import.meta.url),"utf8"));
test("B1 units have stable identities, valid answer keys and contextual learning material",()=>{
 assert.equal(units.length,20);
 assert.equal(new Set(units.map(u=>u.id)).size,units.length);
 for(const u of units){
  assert.match(u.id,/^b1-[a-z-]+$/);
  assert.ok(["daily","work","society"].includes(u.module));
  for(const key of ["title","text","translation","rule","prompt","task","model"]) assert.ok(typeof u[key]==="string"&&u[key].trim().length>0,u.id+" "+key);
  assert.equal(u.options.length,3);assert.equal(new Set(u.options).size,3);
  assert.ok(Number.isInteger(u.correctIndex)&&u.correctIndex>=0&&u.correctIndex<3);
  assert.equal(u.vocabulary.length,3);
  for(const v of u.vocabulary)assert.ok(v.dutch&&v.arabic);
 }
 for(const module of ["daily","work","society"])assert.ok(units.filter(u=>u.module===module).length>=4);
 for(const id of ["b1-opinion","b1-work","b1-formal","b1-story"])assert.ok(units.some(u=>u.id===id));
});
test("expanded B1 texts and application models reach offline reader",async()=>{
 const html=await renderOfflineCourse();
 for(const u of units){assert.ok(html.includes(u.title),u.id);assert.ok(html.includes(u.vocabulary[0].arabic),u.id);}
});
