import {test,expect} from "@playwright/test";
test("B1 review completion and writing self-assessment persist without touching A1/A2",async({page})=>{
 await page.goto("/b1/b1-opinion");
 await page.getByRole("button",{name:"أنهيت مراجعة الوحدة"}).click();
 await expect(page.getByRole("button",{name:"راجعت هذه الوحدة"})).toBeDisabled();
 await page.goto("/b1/skills/writing");
 await page.getByLabel("اكتب إجابتك بالهولندية").fill("Ik wil graag een afspraak maken.");
 await page.getByRole("button",{name:"قارن مع النموذج"}).click();
 await page.getByRole("checkbox").first().check();
 await page.getByRole("button",{name:"حفظ التقييم الذاتي والمتابعة"}).click();
 await page.goto("/b1");
 await expect(page.getByRole("progressbar",{name:"إنجاز B1"})).toHaveAttribute("value","1");
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("dutchflow-b1-progress-v1")!).production)).toEqual({"b1-production-1":1});
 expect(await page.evaluate(()=>localStorage.getItem("dutchflow-progress-v1"))).toBeNull();
 await page.getByRole("button",{name:"حذف سجل B1",exact:true}).click();
 await page.getByRole("button",{name:"تأكيد حذف سجل B1"}).click();
 await expect(page.getByRole("progressbar",{name:"إنجاز B1"})).toHaveAttribute("value","0");
});
test("B1 listening skips are not counted as incorrect",async({page})=>{
 await page.goto("/b1/skills/listening");
 await expect(page.getByRole("radio").first()).toBeDisabled();
 for(let i=0;i<9;i++)await page.getByRole("button",{name:"تجاوز دون احتساب"}).click();
 await expect(page.getByText("غير محتسب: 9")).toBeVisible();
 expect(await page.evaluate(()=>localStorage.getItem("dutchflow-b1-progress-v1"))).toBeNull();
});
