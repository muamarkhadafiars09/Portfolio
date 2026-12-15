// Static checks for the standalone MK preview. Never execute the supplied page.
import { readFileSync } from "node:fs";
if (process.argv.length !== 3) {
  console.error("Usage: node check-preview.mjs <export.html>");
  process.exit(2);
}
const html = readFileSync(process.argv[2], "utf8");
const body = (html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] || "")
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
const issues = [];
const check = (ok, message) => { if (!ok) issues.push(message); };
const attr = key => [...body.matchAll(new RegExp(' '+key+'="([^"]*)"', 'g'))].map(m => m[1]);
const sequence = ["data-opening=", "data-motto=", 'id="folders"', 'id="folder-about"',
  'id="folder-experience"', 'id="toolkit"', 'id="folder-work"', "data-closing=", 'id="folder-contact"'];
let prev = -1;
for (const token of sequence) {
  const pos = body.indexOf(token);
  check(pos > prev, "Missing or misplaced: " + token);
  prev = Math.max(prev, pos);
}
const links = body.match(/<a\b[^>]*>/g) || [];
for (const key of ["work", "about", "experience", "contact", "cv"]) {
  const picks = links.filter(a => a.includes('data-folder-pick="'+key+'"'));
  check(picks.length === 2 && picks.every(a => key === "cv"
    ? /href="(?:data:application\/pdf;base64,|\/cv\.pdf")/.test(a)
    : a.includes('href="#folder-'+key+'"')), "Folder and shortcut: " + key);
}
check(!/<img\b/i.test(body.split('id="folder-about"')[1]?.split("</section>")[0] ?? ""), "Duplicate About photo");
check(attr("data-card").join("|") === "Canva|Figma|CapCut|Microsoft Office", "Toolkit: names or order");
check(attr("data-project").length === 5, "Selected work: expected 5");
const motto = "I turn ideas into visuals worth a second look.";
const cta = ["Let’s give them", "a reason to", "look twice."];
for (const text of [motto, cta.join(" ")]) {
  check(attr("aria-label").includes(text), "Missing accessible copy: " + text);
}
const phrases = [...body.matchAll(/<span\b[^>]*data-phrase[^>]*>((?:<span\b[^>]*>[^<]*<\/span>)+)<\/span>/g)]
  .map(m => m[1].replace(/<[^>]+>/g, ""));
check(phrases.join("|") === cta.join("|"), "CTA: phrase order or copy");
if (issues.length) {
  for (const issue of issues) console.error("CHECK: " + issue);
  process.exitCode = 1;
} else console.log("PASS: MK v13 static markup. Motion and visual QA still required.");
