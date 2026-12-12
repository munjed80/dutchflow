import {test,expect} from "@playwright/test";
test("theme persists across navigation and follows system preference",async({page})=>{
 await page.emulateMedia({colorScheme:"dark"});
 await page.goto("/");
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 await page.getByLabel("مظهر الموقع").selectOption("light");
 await expect(page.locator("html")).toHaveAttribute("data-theme","light");
 await page.reload();
 await expect(page.getByLabel("مظهر الموقع")).toHaveValue("light");
 await page.getByLabel("مظهر الموقع").selectOption("system");
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
});
test("B1 introduction is discoverable without claiming complete curriculum",async({page})=>{
 await page.setViewportSize({width:320,height:844});
 await page.goto("/");
 await page.getByRole("link",{name:"استكشف وحدات B1 ←"}).click();
 await expect(page.getByText("هذا ليس منهج B1 كاملاً.",{exact:false})).toBeVisible();
 await page.locator('a[href="/b1/b1-opinion"]').click();
 await expect(page.getByRole("heading",{name:"التعبير عن الرأي"})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test("offline reader is cached and account pages are not",async({page,context})=>{
 await page.goto("/offline-library");
 await expect(page.getByText("نسخة القراءة محفوظة على هذا الجهاز.",{exact:true})).toBeVisible({timeout:20000});
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await expect.poll(()=>page.evaluate(()=>Boolean(navigator.serviceWorker.controller))).toBe(true);
 await page.goto("/offline-reader.html");
 await expect(page.getByRole("heading",{name:"مكتبة القراءة · B1"})).toBeVisible();
 await page.goto("/account");
 const cached=await page.evaluate(async()=>{const cache=await caches.open("dutchflow-offline-v2");return(await cache.keys()).map(r=>new URL(r.url).pathname);});
 expect(cached).toContain("/offline-reader.html");
 expect(cached.some(p=>p.startsWith("/account")||p.startsWith("/api/"))).toBe(false);
 await context.setOffline(true);
 await page.goto("/offline-reader.html");
 await expect(page.getByRole("heading",{name:"مكتبة القراءة · B1"})).toBeVisible();
 await page.goto("/learn/introductions");
 await expect(page.getByRole("heading",{name:"أنت الآن دون اتصال"})).toBeVisible();
 await context.setOffline(false);
});
