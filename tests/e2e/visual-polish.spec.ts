import {expect,test} from "@playwright/test";
test("dark home and course surfaces have readable foregrounds",async({page})=>{
 await page.emulateMedia({colorScheme:"dark"});
 await page.setViewportSize({width:390,height:844});
 await page.goto("/");
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 const colors=await page.locator(".conversation-card").evaluate(el=>({bg:getComputedStyle(el).backgroundColor,fg:getComputedStyle(el.querySelector("p")!).color}));
 expect(colors.bg).toBe("rgb(32, 45, 64)");
 expect(colors.fg).toBe("rgb(238, 243, 251)");
 await expect(page.locator(".site-header")).toHaveCSS("position","relative");
 expect(await page.locator(".site-header").evaluate(el=>el.getBoundingClientRect().height)).toBeLessThan(100);
 await page.getByRole("button",{name:"القائمة",exact:true}).click();
 await page.getByRole("navigation",{name:"القائمة الرئيسية"}).getByRole("link",{name:"الدروس",exact:true}).click();
 await expect(page.locator(".level-navigation a[aria-current=page]")).toHaveCSS("color","rgb(255, 255, 255)");
 await page.goto("/learn/introductions");
 await expect(page.locator(".phrase-content h3").first()).toHaveCSS("font-size","24px");
 await expect(page.locator(".phrase-content h3").first()).toHaveCSS("color","rgb(238, 243, 251)");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test("guest-only header omits unavailable account destination",async({page})=>{
 await page.route("**/api/progress",route=>route.fulfill({json:{enabled:false,user:null,completedLessons:[]}}));
 await page.setViewportSize({width:320,height:844});
 await page.goto("/");
 await page.getByRole("button",{name:"القائمة",exact:true}).click();
 const nav=page.getByRole("navigation",{name:"القائمة الرئيسية"});
 await expect(nav.getByRole("link",{name:"حسابي"})).toHaveCount(0);
 await expect(nav.getByRole("link",{name:"مساحتي"})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
