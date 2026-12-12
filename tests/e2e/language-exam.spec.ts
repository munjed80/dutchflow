import {expect,test} from "@playwright/test";
import bank from "../../src/data/language-exams.json";
test("free language practice allows review and correction without marking lessons complete",async({page})=>{
 await page.setViewportSize({width:320,height:844});
 await page.goto("/exams");
 await page.locator('a[href="/exams/language/a2"]').click();
 const items=bank.filter(q=>q.level==="A2").slice(0,12);
 for(let i=0;i<items.length;i++){
  await expect(page.getByRole("heading",{name:`السؤال ${i+1} من 12`,exact:true})).toBeVisible();
  await page.getByRole("radio").nth(i===0?1:items[i].correctIndex).check();
  await page.getByRole("button",{name:i===11?"راجع الإجابات":"السؤال التالي",exact:true}).click();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }
 await page.getByRole("button",{name:"اعرض النتيجة",exact:true}).click();
 await expect(page.locator(".placement-score strong")).toHaveText("11");
 await expect(page.locator(".language-exam-feedback a")).toHaveAttribute("href","/learn/a2-yesterday-and-today");
 expect(await page.evaluate(()=>localStorage.getItem("dutchflow-progress-v1"))).toBeNull();
 const evidence=await page.evaluate(()=>JSON.parse(localStorage.getItem("dutchflow-study-memory-v1")!).evidence);
 expect(evidence.filter((e:{skill:string})=>e.skill==="exam")).toHaveLength(12);
 expect(evidence.find((e:{lesson:string})=>e.lesson==="a2-yesterday-and-today")).toMatchObject({attempts:1,needsPractice:1,skill:"exam"});
 await page.getByRole("button",{name:"أعد التدريب"}).click();
 await expect(page.getByRole("button",{name:"السؤال التالي",exact:true})).toBeDisabled();
 await expect(page.getByText("النموذج 2 من 2",{exact:true})).toBeVisible();
 await expect(page.locator(".placement-passage")).toHaveText("Ik heb gisteren mijn moeder ___.");
});

test("language exam evidence appears in adaptive study without invalid routes",async({page})=>{
 await page.addInitScript(()=>localStorage.setItem("dutchflow-study-memory-v1",JSON.stringify({version:1,evidence:[{lesson:"a2-yesterday-and-today",skill:"exam",attempts:1,needsPractice:1}],schedule:{}})));
 await page.goto("/study");
 await page.getByRole("button",{name:"اختر A2"}).click();
 await expect(page.getByText("تدريب اللغة · 1 من 1 تحتاج تدريباً (سجل سابق)")).toBeVisible();
 await expect(page.locator(".dashboard-plan ol a").first()).toHaveAttribute("href","/learn/a2-yesterday-and-today");
});
