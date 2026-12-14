import test from "node:test";
import assert from "node:assert/strict";
import {readB1,emptyB1} from "../src/lib/b1-progress.ts";
test("B1 progress is isolated, bounded and validates evidence",()=>{
 assert.deepEqual(readB1(null),emptyB1());
 const record={version:1,completed:["b1-opinion","b1-opinion"],listening:{"b1-listen-1":true},production:{"b1-production-1":3}};
 assert.equal(readB1(JSON.stringify(record)).completed.length,1);
 for(const invalid of [{...record,completed:["introductions"]},{...record,listening:{"b1-listen-1":1}},{...record,production:{"b1-production-1":5}}])assert.throws(()=>readB1(JSON.stringify(invalid)));
});
