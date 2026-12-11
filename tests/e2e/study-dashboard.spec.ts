import { expect, test } from "@playwright/test";
test("guest dashboard reflects real progress, level choice and saved review", async ({ page }) => {
 await page.addInitScript(() => localStorage.setItem("dutchflow-progress-v1", JSON.stringify({completedLessons:["introductions"]})));
 await page.setViewportSize({width:390,height:844});
 await page.goto("/study");
 await expect(page.getByRole("progressbar",{name:"إنجاز A1"})).toHaveAttribute("aria-valuenow","1");
 await expect(page.locator(".dashboard-plan ol a").first()).toHaveAttribute("href","/learn/personal-details");
 await page.getByRole("button",{name:"اختر A2"}).click();
 await expect(page.locator(".dashboard-plan ol a").first()).toHaveAttribute("href","/learn/a2-yesterday-and-today");
 await expect(page.locator(".dashboard-plan ol a").nth(2)).toHaveAttribute("href","/reading?level=A2");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
});
test("dashboard does not fabricate progress on an unavailable account lookup",async({page})=>{
 await page.route("**/api/progress", route=>route.fulfill({status:503,body:"unavailable"}));
 await page.goto("/study");
 await expect(page.locator(".dashboard-notice").and(page.getByRole("alert"))).toBeVisible();
 await expect(page.getByRole("progressbar")).toHaveCount(0);
 await expect(page.locator(".dashboard-plan ol")).toHaveCount(0);
});
