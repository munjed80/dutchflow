import {test,expect} from "@playwright/test";
import bank from "../../src/data/b1-exams.json";
test("B1 exam feedback generates correct adaptive links without changing lesson completion",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/b1/exams/1");
 const items=bank.filter(q=>q.form===1);
 for(let i=0;i<items.length;i++){
 await page.getByRole("radio").nth(i===0?(items[i].correctIndex+1)%3:items[i].correctIndex).check();
 await page.getByRole("button",{name:i===8?"راجع الإجابات":"التالي",exact:true}).click();
 }
 await page.getByRole("button",{name:"اعرض النتيجة",exact:true}).click();
 await expect(page.getByRole("heading",{name:"نتيجة التدريب: 8 / 9"})).toBeVisible();
 await expect(page.getByRole("link",{name:"راجع الوحدة ←"})).toHaveAttribute("href","/b1/b1-housing");
 await page.goto("/study");
 const recommendations=page.locator("section").filter({has:page.getByRole("heading",{name:"مراجعة B1 الموجّهة",exact:true})});
 await expect(recommendations.locator('a[href="/b1/b1-housing"]')).toBeVisible();
 expect(await page.evaluate(()=>localStorage.getItem("dutchflow-progress-v1"))).toBeNull();
 expect(await page.evaluate(()=>localStorage.getItem("dutchflow-b1-progress-v1"))).toBeNull();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
