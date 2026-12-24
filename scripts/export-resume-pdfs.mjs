import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { readFile, stat, writeFile, mkdir } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright-core";

// Render the real, exported page with its existing print stylesheet and current
// CMS content. No duplicate resume layout or text is maintained here.
const root = resolve("out");
const base = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const version = process.env.NEXT_PUBLIC_RESUME_PDF_VERSION;
if (!version || !/^[a-f0-9]{40}$/.test(version)) throw new Error("Missing deployment commit SHA");
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2", ".svg": "image/svg+xml" };

const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (!pathname.startsWith(base + "/")) throw new Error("Invalid base path");
    let file = resolve(root, "." + pathname.slice(base.length));
    if (file !== root && !file.startsWith(root + sep)) throw new Error("Invalid path");
    if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
    const bytes = await readFile(file);
    res.writeHead(200, { "Content-Type": mime[extname(file)] || "application/octet-stream" });
    res.end(bytes);
  } catch {
    res.writeHead(404); res.end();
  }
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
let browser;
try {
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 }, colorScheme: "light" });
  const url = `http://127.0.0.1:${server.address().port}${base}/resume/`;
  const response = await page.goto(url, { waitUntil: "load" });
  if (!response?.ok()) throw new Error("Cannot load exported resume");
  const defaultTemplate = await page.locator(".ats-sheet").evaluate((sheet) => sheet.classList.contains("ats-modern") ? "Modern" : "Classic");
  const dir = resolve(root, "resume");
  await mkdir(dir, { recursive: true });
  const PDFs = {};
  // Use the approved original only while its exact resume source is current.
  // Subsequent CMS edits automatically use freshly rendered PDFs again.
  const sourceHash = createHash("sha256").update(await readFile("src/config/resume.ts")).digest("hex");
  const approvedClassic = sourceHash === "0e8e3692b2edae3684beec7c71b282deaf07e65eace50ff22fd09bf5521aa9c5" ? await readFile("scripts/approved-classic-resume.pdf") : null;
  for (const label of ["Classic", "Modern"]) {
    const template = label.toLowerCase();
    // Exercise the actual template switch; it must also update the download link.
    await page.getByRole("button", { name: new RegExp("^" + label) }).click();
    const sheet = page.locator(".ats-sheet.ats-" + template);
    await sheet.waitFor();
    const download = page.getByRole("link", { name: "Download PDF" });
    const basename = `Satvik_Nayak_Resume_${label}-${version}.pdf`;
    await page.waitForFunction((expected) => document.querySelector(".resume-secondary")?.getAttribute("href") === expected, base + "/resume/" + basename);
    if (await download.getAttribute("download") !== `Satvik_Nayak_Resume_${label}.pdf`) throw new Error("Incorrect download filename");
    await page.evaluate(() => document.fonts.ready);
    const headings = await sheet.locator("h2,h3,h4").allTextContents();
    const lastSection = await sheet.locator("section").last().innerText();
    const path = resolve(dir, basename);
    let pages = 0;
    for (const scale of [1, .97, .94, .91, .88]) {
      PDFs[label] = await page.pdf({ path, preferCSSPageSize: true, printBackground: true, displayHeaderFooter: false, scale });
      const info = execFileSync("pdfinfo", [path], { encoding: "utf8" });
      pages = Number(info.match(/^Pages:\s+(\d+)/m)?.[1]);
      if (pages === 1) break;
    }
    if (pages !== 1) throw new Error(label + " resume does not fit one A4 page; shorten resume content before publishing.");
    if (label === "Classic" && approvedClassic) {
      PDFs[label] = approvedClassic;
      await writeFile(path, approvedClassic);
      const info = execFileSync("pdfinfo", [path], { encoding: "utf8" });
      if (Number(info.match(/^Pages:\s+(\d+)/m)?.[1]) !== 1) throw new Error("Approved Classic resume is not one page");
      console.log("Published original approved Classic PDF.");
    }
    const normalize = (s) => s.normalize("NFKC").replace(/\s+/g, " ").trim().toLowerCase();
    const pdfText = normalize(execFileSync("pdftotext", ["-raw", path, "-"], { encoding: "utf8" }));
    for (const heading of headings) {
      if (!pdfText.includes(normalize(heading))) throw new Error(label + " PDF is missing a selectable heading: " + heading);
    }
    // Ensure the last section survived pagination as well.
    const finalLine = normalize(lastSection.trim().split("\n").at(-1)).replace(/^•\s*/, "");
    if (finalLine && !pdfText.includes(finalLine)) throw new Error(label + " PDF is missing the final resume content");
    console.log(label + ": one page, selectable text, correct template download link.");
  }
  // Preserve the URLs previously shared with recruiters while using the latest content.
  for (const alias of ["Satvik_Nayak_Resume_Software_Engineer.pdf", "Satvik_Nayak_Resume_1Page.pdf"]) {
    await writeFile(resolve(dir, alias), PDFs[defaultTemplate]);
  }
} finally {
  await browser?.close();
  await new Promise((done) => server.close(done));
}
