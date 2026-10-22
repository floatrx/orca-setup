/* Screenshots every slide and checks the acceptance criteria against a served static export.
   Usage: node scripts/verify-deck.mjs [baseUrl] [outDir] */
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const BASE = process.argv[2] ?? "http://127.0.0.1:4319";
const OUT = process.argv[3] ?? ".work/shots";
const SLIDE_IDS = ["intro", "orca", "theme", "interface", "chat", "next", "how", "setup", "prompts", "troubleshooting", "references"];

mkdirSync(OUT, { recursive: true });
const results = [];
const check = (name, ok, detail = "") => results.push(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);

const browser = await chromium.launch();

const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, permissions: ["clipboard-read", "clipboard-write"] });
const page = await desktop.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => message.type() === "error" && errors.push(message.text()));

for (const id of SLIDE_IDS) {
  await page.goto(`${BASE}/#${id}`);
  await page.waitForTimeout(250);
  const visible = await page.locator(`section#${id}`).isVisible();
  const othersHidden = await page.locator("main > section:visible").count();
  check(`slide #${id} alone on screen`, visible && othersHidden === 1, `${othersHidden} visible`);
  await page.screenshot({ path: `${OUT}/desktop-${String(SLIDE_IDS.indexOf(id)).padStart(2, "0")}-${id}.png`, fullPage: true });
}

await page.goto(`${BASE}/#intro`);
await page.keyboard.press("ArrowRight");
check("→ moves to the next slide", (await page.evaluate(() => location.hash)) === "#orca");
await page.keyboard.press("ArrowLeft");
check("← moves back", (await page.evaluate(() => location.hash)) === "#intro");
await page.goto(`${BASE}/#setup`);
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(200);
check("a new slide opens at the top", (await page.evaluate(() => window.scrollY)) === 0);
await page.locator('header a[href="#theme"]').click();
await page.waitForTimeout(200);
check("header links open the slide at the top", (await page.evaluate(() => [location.hash, window.scrollY].join())) === "#theme,0");
await page.goto(`${BASE}/#theme`);
await page.keyboard.press("ArrowRight");
await page.goBack();
check("Back restores the previous slide", (await page.evaluate(() => location.hash)) === "#theme");

await page.goto(`${BASE}/#theme`);
await page.locator("section#theme figure", { hasText: "iterm2-default.yaml" }).getByRole("button", { name: "Copy" }).click();
const clipboard = await page.evaluate(() => navigator.clipboard.readText());
const yaml = await (await page.request.get(`${BASE}/files/iterm2-default.yaml`)).text();
check("Copy YAML copies the served file", clipboard === yaml.trimEnd() || clipboard === yaml);

await page.goto(`${BASE}/#next`);
const composer = page.getByLabel("Demo chat composer");
await composer.click();
await page.keyboard.press("ArrowRight");
const caret = () => composer.evaluate((field) => [field.value, field.selectionStart, field.value.length]);
let [value, start, length] = await caret();
check("demo: → inserts variant 1 + '; '", value === "commit the theme change; ", JSON.stringify(value));
check("demo: caret at the end", start === length, `${start}/${length}`);
await page.keyboard.press("ArrowRight");
[value] = await caret();
check("demo: → again cycles to variant 2", value === "screenshot the chat for the slides; ", JSON.stringify(value));
check("demo: deck stays on #next", (await page.evaluate(() => location.hash)) === "#next");
await page.screenshot({ path: `${OUT}/desktop-demo-cycled.png` });
await page.keyboard.press("ArrowRight");
await page.keyboard.press("ArrowRight");
[value] = await caret();
check("demo: cycle wraps to variant 1", value === "commit the theme change; ", JSON.stringify(value));
await page.keyboard.type("x");
await page.keyboard.press("ArrowLeft");
await page.keyboard.press("ArrowRight");
[value] = await caret();
check("demo: after typing, → is a caret key", value === "commit the theme change; x", JSON.stringify(value));
await page.keyboard.press("Enter");
await page.getByText("Committed `feat: iTerm2 Default theme` on main.").waitFor();
await page.keyboard.press("ArrowRight");
[value] = await caret();
check("demo: the new reply's prompt is queued", value === "push it; ", JSON.stringify(value));
await page.screenshot({ path: `${OUT}/desktop-demo-after-send.png` });

check("no console or page errors", !errors.length, errors.join(" | "));

const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const phone = await mobile.newPage();
await phone.goto(`${BASE}/`);
await phone.waitForTimeout(300);
const overflow = await phone.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check("mobile 390: no horizontal scroll", overflow <= 0, `${overflow}px overflow`);
check("mobile: all slides stacked", (await phone.locator("main > section:visible").count()) === SLIDE_IDS.length);
await phone.screenshot({ path: `${OUT}/mobile-full.png`, fullPage: true });
for (const id of ["intro", "theme", "next"]) {
  await phone.locator(`section#${id}`).screenshot({ path: `${OUT}/mobile-${id}.png` });
}

await browser.close();
console.log(results.join("\n"));
process.exit(results.some((line) => line.startsWith("FAIL")) ? 1 : 0);
