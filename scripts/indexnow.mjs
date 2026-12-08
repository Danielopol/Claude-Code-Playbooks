#!/usr/bin/env node
// Submit URLs to IndexNow (Bing, Yandex, Seznam, Naver; ChatGPT search reads Bing).
//
//   npm run indexnow -- --all                     submit every URL in the live sitemap
//   npm run indexnow -- /playbooks/foo /blog/bar  submit specific paths or full URLs
//
// The key file lives at public/<KEY>.txt and must be live before submitting.

const HOST = "www.claudecodehq.com";
const ORIGIN = `https://${HOST}`;
const KEY = "3fa2a179bd6a6370bafa447d03321fb8";
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;
const BATCH = 10000; // IndexNow max URLs per request

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error("Usage: npm run indexnow -- --all | <path-or-url> [...]");
  process.exit(1);
}

const keyRes = await fetch(KEY_LOCATION);
const keyBody = keyRes.ok ? (await keyRes.text()).trim() : "";
if (keyBody !== KEY) {
  console.error(`Key file not live at ${KEY_LOCATION} (status ${keyRes.status}). Deploy first.`);
  process.exit(1);
}

let urls;
if (args.includes("--all")) {
  const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
} else {
  urls = args.map((a) => (a.startsWith("http") ? a : ORIGIN + (a.startsWith("/") ? a : `/${a}`)));
}
urls = [...new Set(urls)].filter((u) => new URL(u).host === HOST);
if (urls.length === 0) {
  console.error("No URLs to submit.");
  process.exit(1);
}

for (let i = 0; i < urls.length; i += BATCH) {
  const urlList = urls.slice(i, i + BATCH);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });
  // 200 = accepted, 202 = accepted pending key check; anything else is a failure.
  console.log(`IndexNow: ${urlList.length} URLs -> HTTP ${res.status} ${await res.text()}`.trim());
  if (res.status !== 200 && res.status !== 202) process.exitCode = 1;
}
