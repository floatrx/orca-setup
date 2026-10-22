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
const download = page.locator("section#intro").getByRole("link", { name: /Download Orca/ });
check(
  "intro: Download Orca opens the official page in a new tab",
  (await download.getAttribute("href")) === "https://www.onorca.dev/download" &&
    (await download.getAttribute("target")) === "_blank",
);
await page.locator("section#intro").getByRole("button", { name: "Copy" }).click();
check(
  "intro: Copy puts the Homebrew command on the clipboard",
  (await page.evaluate(() => navigator.clipboard.readText())) === "brew install --cask stablyai/orca/orca",
);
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
const hashOf = (target) => target.evaluate(() => location.hash);
/* Dispatches a one-finger horizontal swipe that starts at the middle of `selector`. */
const swipe = (selector, deltaX) =>
  phone.evaluate(
    ([targetSelector, distance]) => {
      const target = document.querySelector(targetSelector);
      const box = target.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + Math.min(box.height / 2, 200);
      const touchAt = (clientX) => new Touch({ identifier: 1, target, clientX, clientY: y });
      target.dispatchEvent(new TouchEvent("touchstart", { touches: [touchAt(x)], changedTouches: [touchAt(x)], bubbles: true }));
      target.dispatchEvent(new TouchEvent("touchend", { touches: [], changedTouches: [touchAt(x + distance)], bubbles: true }));
    },
    [selector, deltaX],
  );

const overflow = await phone.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check("mobile 390: no horizontal scroll", overflow <= 0, `${overflow}px overflow`);
check("mobile: one slide at a time", (await phone.locator("main > section:visible").count()) === 1);
check("mobile: a dot per slide", (await phone.getByRole("button", { name: /^Slide \d+$/ }).count()) === SLIDE_IDS.length);
await swipe("section#intro h1", -120);
check("mobile: swipe left opens the next slide", (await hashOf(phone)) === "#orca");
await swipe("section#orca h2", 120);
check("mobile: swipe right goes back", (await hashOf(phone)) === "#intro");
await phone.getByRole("button", { name: "Slide 3" }).click();
check("mobile: tapping a dot opens its slide", (await hashOf(phone)) === "#theme");
await phone.getByRole("button", { name: "Slide 8" }).click();
await phone.locator("section#setup").waitFor();
const hasProbe = await phone.evaluate(() => {
  const scroller = [...document.querySelectorAll("section#setup figure > div")].find(
    (element) => element.scrollWidth > element.clientWidth,
  );
  if (scroller) scroller.id = "swipe-probe";
  return !!scroller;
});
if (hasProbe) await swipe("#swipe-probe", -120);
check(
  "mobile: swiping inside a sideways-scrolling code block does not change slide",
  hasProbe && (await hashOf(phone)) === "#setup",
  hasProbe ? "" : "no overflowing code block found",
);
for (const id of ["intro", "theme", "next", "setup"]) {
  await phone.goto(`${BASE}/#${id}`);
  await phone.waitForTimeout(250);
  await phone.screenshot({ path: `${OUT}/mobile-${id}.png` });
}

await browser.close();
console.log(results.join("\n"));
process.exit(results.some((line) => line.startsWith("FAIL")) ? 1 : 0);
