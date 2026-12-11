import assert from "node:assert/strict";
import test from "node:test";
import { emptyMemory, parseMemory, addEvidence, ratePhrase, dueIds } from "../src/lib/study-memory.ts";
const DAY=86400000;
test("practice evidence aggregates without counting invalid input",()=>{
 let m=addEvidence(emptyMemory(),"introductions","quiz",3,1);
 m=addEvidence(m,"introductions","quiz",3,2);
 assert.deepEqual(m.evidence,[{lesson:"introductions",skill:"quiz",attempts:6,needsPractice:3,recent:[{attempts:3,needsPractice:1},{attempts:3,needsPractice:2}]}]);
 assert.equal(addEvidence(m,"introductions","quiz",1,2),m);
 assert.deepEqual(parseMemory(JSON.stringify({version:1,...m})),{diagnostic:undefined,...m});
});
test("spaced review respects due dates and resets on forgotten phrases",()=>{
 const now=100000;
 let m=ratePhrase(emptyMemory(),"p1",true,now);
 assert.equal(m.schedule.p1.due,now+DAY);
 assert.deepEqual(dueIds(["p1","p2"],m,now),["p2"]);
 assert.equal(ratePhrase(m,"p1",true,now+1),m);
 m=ratePhrase(m,"p1",true,now+DAY);
 assert.equal(m.schedule.p1.due,now+4*DAY);
 m=ratePhrase(m,"p1",false,now+DAY+1);
 assert.equal(m.schedule.p1.streak,0);
 assert.equal(m.schedule.p1.due,now+DAY+1+600000);
});
test("invalid local data is rejected instead of inventing progress",()=>{
 assert.throws(()=>parseMemory('{"version":1,"evidence":[],"schedule":{"p":{"streak":99,"due":0}}}'));
 assert.throws(()=>parseMemory('{"version":1,"evidence":[{"lesson":"x","skill":"quiz","attempts":1,"needsPractice":2}],"schedule":{}}'));
});

test("legacy evidence remains readable and recent batches are bounded",()=>{
 let m=parseMemory(JSON.stringify({version:1,evidence:[{lesson:"x",skill:"quiz",attempts:3,needsPractice:2}],schedule:{}}));
 for(let i=0;i<20;i++) m=addEvidence(m,"x","quiz",3,0);
 assert.equal(m.evidence[0].recent.length,12);
 assert.equal(m.evidence[0].attempts,63);
 assert.equal(m.evidence[0].needsPractice,2);
});
