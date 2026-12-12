import {expect,test} from "@playwright/test";
import writing from "../../src/data/independent-writing.json";
test("writing assessment accepts model and alternative, excludes skip and records local evidence",async({page})=>{
 await page.setViewportSize({width:320,height:844});
 await page.goto("/exams/skills/a1/writing");
 const items=writing.filter(q=>q.level==="A1");
 for(let i=0;i<items.length;i++){
 if(i===1)await page.getByRole("button",{name:"تجاوز السؤال"}).click();
 else{await page.getByLabel("إجابتك بالهولندية").fill(i===2?items[i].alternatives[0]:items[i].model);await page.getByRole("button",{name:"قارن مع الصيغ النموذجية"}).click();}
 await page.getByRole("button",{name:"متابعة",exact:true}).click();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }
 await expect(page.getByText("5 من 5 إجابات مطابقة للصيغ")).toBeVisible();
 await expect(page.getByText("أسئلة غير محتسبة: 1")).toBeVisible();
 const evidence=await page.evaluate(()=>JSON.parse(localStorage.getItem("dutchflow-study-memory-v1")!).evidence);
 expect(evidence).toHaveLength(5);
 expect(evidence.every((e:{skill:string;needsPractice:number})=>e.skill==="writing"&&e.needsPractice===0)).toBe(true);
 expect(await page.evaluate(()=>localStorage.getItem("dutchflow-progress-v1"))).toBeNull();
});
test("listening does not expose transcript or enable answers before playback; all skipped remains ungraded",async({page})=>{
 await page.goto("/exams/skills/a2/listening");
 for(let i=0;i<6;i++){
 await expect(page.getByRole("radio").first()).toBeDisabled();
 await expect(page.locator(".listening-feedback")).toHaveCount(0);
 await page.getByRole("button",{name:"تجاوز السؤال"}).click();
 await page.getByRole("button",{name:"متابعة",exact:true}).click();
 }
 await expect(page.getByText("لا توجد إجابات قابلة للتقييم في هذه الجولة.")).toBeVisible();
 expect(await page.evaluate(()=>localStorage.getItem("dutchflow-study-memory-v1"))).toBeNull();
});
