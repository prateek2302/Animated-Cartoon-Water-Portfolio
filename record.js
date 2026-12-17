import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  recordVideo: { dir: "./recording", size: { width: 1920, height: 1080 } },
});
const page = await context.newPage();

await page.goto("http://127.0.0.1:5173/", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);

const stops = [
  ["home", 0],
  ["about", 7000],
  ["skills", 14000],
  ["experience", 21000],
  ["projects", 28000],
  ["play", 35000],
  ["education", 43000],
  ["contact", 50000],
];

let previousY = 0;
for (let i = 0; i < stops.length - 1; i++) {
  const [fromId, fromTime] = stops[i];
  const [toId, toTime] = stops[i + 1];
  const fromY = await page.evaluate((id) => document.getElementById(id)?.offsetTop ?? 0, fromId);
  const toY = await page.evaluate((id) => document.getElementById(id)?.offsetTop ?? 0, toId);
  if (i === 0) previousY = fromY;
  const duration = toTime - fromTime;
  const steps = Math.max(12, Math.round(duration / 120));
  for (let step = 0; step <= steps; step++) {
    const t = step / steps;
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), previousY + (toY - previousY) * eased);
    await page.waitForTimeout(duration / steps);
  }
  previousY = toY;
}

await page.waitForTimeout(9000);

await context.close();
await browser.close();
