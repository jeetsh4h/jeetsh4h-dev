/**
 * Tells Bing and the other IndexNow search engines which pages a deploy changed.
 * They ask for changed pages only, so the deploy runs this twice:
 *
 *   node scripts/tell-search-engines.mjs before pages.json   before deploying
 *   node scripts/tell-search-engines.mjs after pages.json    once it is live
 *
 * Google has no such service. It reads the dates in the sitemap.
 */
import { createHash } from "node:crypto";
import fs from "node:fs/promises";

const SITE = "https://jeetsh4h.dev";
// Not a secret. It has to match the file of the same name in public/.
const KEY = "56b3007448bba29dba1069127a5d5a9c";

async function get(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`${url} answered ${response.status}.`);
  return response;
}

/** What a search engine reads. Script and style names change on every build. */
function readable(html) {
  const kept = [
    ...html.matchAll(/<script type="application\/ld\+json">.*?<\/script>/gs),
    ...html.matchAll(/<meta name="(?:description|robots)"[^>]*>/g),
    ...html.matchAll(/<a [^>]*?href="[^"]*"/g),
  ].map(([match]) => match.replace(/^<a .*?href=/s, "href="));
  const text = html
    .replace(/<(script|style)\b.*?<\/\1>/gs, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");

  return [...kept, text].join("\n");
}

async function fingerprint(url) {
  const response = await get(url);
  const isHtml = response.headers.get("content-type")?.includes("text/html");
  const content =
    isHtml ?
      readable(await response.text())
    : Buffer.from(await response.arrayBuffer());

  return createHash("sha256").update(content).digest("hex");
}

async function readPages() {
  const sitemap = await (await get(`${SITE}/sitemap.xml`)).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    ([, url]) => url,
  );
  if (urls.length === 0) throw new Error("The sitemap lists no pages.");

  return Object.fromEntries(
    await Promise.all(urls.map(async (url) => [url, await fingerprint(url)])),
  );
}

const [step, file] = process.argv.slice(2);
if (!["before", "after"].includes(step) || !file) {
  throw new Error("Usage: tell-search-engines.mjs <before|after> <file>");
}

const pages = await readPages();

if (step === "before") {
  await fs.writeFile(file, JSON.stringify(pages));
  console.log(`Noted ${Object.keys(pages).length} pages.`);
} else {
  const before = JSON.parse(await fs.readFile(file, "utf8"));
  // Removed pages count too: that is how they get dropped.
  const urlList = [
    ...new Set([...Object.keys(before), ...Object.keys(pages)]),
  ].filter((url) => before[url] !== pages[url]);

  if (urlList.length === 0) {
    console.log("No page changed.");
  } else {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(SITE).host, key: KEY, urlList }),
    });
    if (!response.ok) {
      throw new Error(
        `IndexNow answered ${response.status}: ${await response.text()}`,
      );
    }
    console.log(`IndexNow answered ${response.status} for:`);
    console.log(urlList.join("\n"));
  }
}
