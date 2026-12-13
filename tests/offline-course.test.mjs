import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {renderOfflineCourse} from "../scripts/generate-offline-reader.mjs";
const load=async path=>JSON.parse(await readFile(new URL(path,import.meta.url),"utf8"));
test("offline reader includes every canonical lesson and B1 foundation unit",async()=>{
 const html=await renderOfflineCourse();
 const lessons=[...await load("../src/data/lessons.json"),...await load("../src/data/a2-lessons.json")];
 assert.equal((html.match(/<details class="lesson" id="/g)||[]).length,lessons.length);
 for(const lesson of lessons)assert.ok(html.includes('id="'+lesson.slug+'"'),lesson.slug);
 for(const unit of await load("../src/data/b1-foundation.json"))assert.ok(html.includes(unit.title));
 assert.ok(html.includes("الإجابة والتوضيح"));
 assert.doesNotMatch(html,/<script\b/i);
 assert.ok(Buffer.byteLength(html,"utf8")<2_000_000);
});
