import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const baseURL = process.argv[2] ?? "http://127.0.0.1:8088";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const page = await browser.newPage({ baseURL, viewport });
    const failures = [];
    page.on("pageerror", error => failures.push(error.message));
    page.on("response", response => {
      if (response.status() >= 400) failures.push(response.status() + " " + response.url());
    });
    const article = page.locator("main article h1").filter({ hasText: "صحيح البخاري" });
    assert.equal((await page.goto("/news/1")).status(), 200);
    await article.waitFor();
    assert.equal((await page.reload()).status(), 200);
    await article.waitFor();
    assert.equal(await page.locator("html").getAttribute("dir"), "rtl");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(await page.evaluate(async () => (await fetch("/api/v1")).json()),
      { service: "alrahma-api", version: "v1" });

    await page.goto("/");
    await page.getByRole("heading", { name: "معهد الرحمة", exact: true, level: 1 }).waitFor();
    await page.locator('.hero-actions a[href="/schedule"]').click();
    await page.locator(".schedule-days").waitFor();
    await page.goto("/news/2");
    await page.getByRole("heading", { name: "الخبر غير موجود", level: 1 }).waitFor();
    assert.deepEqual(failures, []);
    await page.close();
    console.log(viewport.width, "px article reload, Arabic layout, API, schedule and retired news passed");
  }
} finally {
  await browser.close();
}
