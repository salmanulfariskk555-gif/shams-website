import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const base = process.env.SITE_BASE_URL || "http://127.0.0.1:4173";
const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === ".github") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) htmlFiles.push(full);
  }
}
walk(root);
htmlFiles.sort();

const failures = [];
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.setDefaultTimeout(8000);
let currentPath = "";
page.on("pageerror", error => failures.push(`JS ${currentPath}: ${error.message}`));
page.on("response", response => {
  const url = response.url();
  if (url.startsWith(base) && response.status() >= 400) {
    failures.push(`HTTP ${response.status()} ${currentPath}: ${url}`);
  }
});
page.on("requestfailed", request => {
  if (request.url().startsWith(base) && request.failure()?.errorText !== "net::ERR_ABORTED") failures.push(`REQUEST ${currentPath}: ${request.url()} — ${request.failure()?.errorText}`);
});

async function openPage(file, viewport) {
  currentPath = "/" + path.relative(root, file).split(path.sep).join("/");
  await page.setViewportSize(viewport);
  const response = await page.goto(base + currentPath, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(350);
  if (!response || !response.ok()) failures.push(`PAGE ${currentPath}: status ${response?.status() ?? "no response"}`);
  return response;
}

for (const file of htmlFiles) {
  await openPage(file, { width: 1440, height: 900 });
  const result = await page.evaluate(() => {
    const nav = document.querySelector("header > nav#shams-primary-nav");
    const ids = ["nav-home","nav-about","nav-company","nav-services","nav-resources","nav-contact","nav-refer"];
    if (!nav) return { missingNav: true };
    const nr = nav.getBoundingClientRect();
    const items = ids.map(id => {
      const el = document.getElementById(id);
      if (!el) return { id, missing: true };
      const r = el.getBoundingClientRect();
      return { id, top: r.top, bottom: r.bottom, left: r.left, right: r.right, display: getComputedStyle(el).display };
    });
    return {
      missingNav: false,
      missingItems: items.filter(x => x.missing).map(x => x.id), 
      detachedItems: ids.filter(id => document.getElementById(id)?.parentElement !== nav.querySelector(".navlinks")),
      nav: { top: nr.top, bottom: nr.bottom, left: nr.left, right: nr.right },
      items,
      overflow: document.documentElement.scrollWidth > innerWidth + 2,
      headerCount: document.querySelectorAll("body > header").length,
      navCount: document.querySelectorAll("body > header > nav#shams-primary-nav").length,
      themeHref: document.querySelector('link[href*="brand-theme.css"]')?.href || "",
      themeLoaded: [...document.styleSheets].some(sheet => sheet.href?.includes("brand-theme.css"))
    };
  });
  if (result.missingNav) failures.push(`HEADER ${currentPath}: canonical navigation missing`);
  else {
    if (result.missingItems.length) failures.push(`HEADER ${currentPath}: missing ${result.missingItems.join(",")}`);
    if (result.detachedItems.length) failures.push(`HEADER ${currentPath}: items outside navlinks: ${result.detachedItems.join(",")}`);
    for (const item of result.items.filter(x => !x.missing)) {
      if (item.display === "none" || item.top < result.nav.top - 1 || item.bottom > result.nav.bottom + 1 || item.left < result.nav.left - 1 || item.right > result.nav.right + 1) {
        failures.push(`NAV LAYOUT ${currentPath}: ${item.id} outside nav. nav=${JSON.stringify(result.nav)} item=${JSON.stringify(item)}`);
      }
    }
    if (result.overflow) failures.push(`HORIZONTAL OVERFLOW ${currentPath}: desktop`);
    if (result.headerCount !== 1 || result.navCount !== 1) failures.push(`DUPLICATE HEADER/NAV ${currentPath}: header=${result.headerCount}, nav=${result.navCount}`);
    if (!result.themeLoaded || !result.themeHref.includes("20270101-clean-theme-v3")) failures.push(`THEME CSS ${currentPath}: missing or stale brand-theme stylesheet (${result.themeHref})`);
  }
}


currentPath = "/index.html (desktop theme and CTA audit)";
await page.setViewportSize({ width: 1728, height: 980 });
await page.goto(base + "/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(500);
try {
  await page.locator("#nav-company > button").hover();
  await page.locator("#nav-company .subdrop-trigger").hover();
  await page.waitForTimeout(150);
  const theme = await page.locator("#nav-company .subdropdown").evaluate(el => ({
    panel: getComputedStyle(el).backgroundColor,
    link: getComputedStyle(el.querySelector("a")).backgroundColor,
    text: getComputedStyle(el.querySelector("a")).color,
    visible: getComputedStyle(el).display !== "none"
  }));
  if (!theme.visible) failures.push("DESKTOP THEME: nested Free Zone submenu did not open");
  if (theme.panel !== "rgb(0, 56, 61)" || theme.link !== "rgb(0, 56, 61)" || theme.text !== "rgb(247, 245, 236)") {
    failures.push("DESKTOP THEME: nested submenu palette mismatch " + JSON.stringify(theme));
  }
  const cta = await page.locator("header .refer-cta").evaluate(el => {
    const r = el.getBoundingClientRect();
    return { left:r.left, right:r.right, scrollWidth:el.scrollWidth, clientWidth:el.clientWidth };
  });
  if (cta.left < 0 || cta.right > 1728 || cta.scrollWidth > cta.clientWidth + 2) {
    failures.push("DESKTOP CTA: consultation button clipping/overflow " + JSON.stringify(cta));
  }
} catch (error) {
  failures.push("DESKTOP THEME AUDIT: " + error.message);
}

currentPath = "/index.html (mobile interaction)";
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(base + "/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(400);
const mobileResult = await page.evaluate(() => ({
  hamburger: !!document.querySelector("header .hamb"),
  nav: !!document.querySelector("header > nav#shams-primary-nav"),
  overflow: document.documentElement.scrollWidth > innerWidth + 2
}));
if (!mobileResult.hamburger || !mobileResult.nav) failures.push("MOBILE: hamburger or shared nav missing");
if (mobileResult.overflow) failures.push("MOBILE: horizontal page overflow at 390px");
try {
  await page.locator("header .hamb").click();
  await page.waitForFunction(() => document.querySelector("header > nav")?.classList.contains("mobile-open"));
  await page.locator("#nav-company > button").click();
  const companyOpen = await page.locator("#nav-company").evaluate(el => el.classList.contains("open"));
  if (!companyOpen) failures.push("MOBILE: Company Setup dropdown did not open");
  await page.locator("header > nav .mobile-menu-close").click();
  await page.waitForFunction(() => !document.querySelector("header > nav")?.classList.contains("mobile-open"));
} catch (error) {
  failures.push("MOBILE INTERACTION: " + error.message);
}

currentPath = "/index.html (tablet)";
await page.setViewportSize({ width: 768, height: 1024 });
await page.goto(base + "/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(350);
const tabletOverflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2);
if (tabletOverflow) failures.push("TABLET: horizontal page overflow at 768px");

await browser.close();
console.log(`Checked ${htmlFiles.length} HTML pages plus mobile/tablet interactions.`);
if (failures.length) {
  console.error(`FAILED: ${failures.length} issue(s)`);
  for (const failure of failures) console.error(" - " + failure);
  process.exit(1);
}
console.log("PASS: no page, asset, JavaScript, desktop-nav, mobile-menu, or tested overflow issues detected.");
