// node scripts/seo-check.mjs [site] [api]
// Reads every page in the sitemap and fails on the mistakes this site has actually shipped before.
// Use it on a local `pnpm build && pnpm start`, then on the live site after a deploy.
const site = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const api = process.argv[3] ?? "https://admin.divingclub.lk/api";
const LIVE = "https://divingclub.lk";
const problems = [];
const bad = (page, msg) => problems.push(`${page}: ${msg}`);
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');

const items = {};
for (const [path, key] of [["courses", "courses"], ["activities", "activities"], ["packages", "packages"]]) {
  for (const i of (await (await fetch(`${api}/${key}`)).json()).data) items[`/${path}/${i.slug}`] = i;
}

const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const pages = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(LIVE, "") || "/");
const links = new Map();
const titles = new Map();

async function check(page) {
  const res = await fetch(site + page);
  if (res.status !== 200) return bad(page, `status ${res.status}`);
  const html = await res.text();
  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] ?? "");
  const description = decode(html.match(/<meta name="description" content="(.*?)"/)?.[1] ?? "");

  if (!title) bad(page, "no title");
  if ((title.match(/\| Diving Club/g) ?? []).length > 1) bad(page, `brand twice: ${title}`);
  if (page !== "/" && title.length > 60) bad(page, `title is ${title.length} characters: ${title}`);
  if (titles.has(title)) bad(page, `same title as ${titles.get(title)}: ${title}`);
  titles.set(title, page);
  if (!description) bad(page, "no description");
  if ((html.match(/<h1[ >]/g) ?? []).length !== 1) bad(page, "needs exactly one h1");
  if (!html.includes(`<link rel="canonical" href="${LIVE}${page === "/" ? "" : page}"`)) bad(page, "canonical is missing or wrong");

  const item = items[page];
  const allowed = item?.currency === "USD" ? [String(item.price), String(item.originalPrice)] : [];
  for (const [, n] of `${title} ${description}`.matchAll(/\$(\d+)/g)) if (!allowed.includes(n)) bad(page, `typed price $${n}`);

  for (const [, raw] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    let data;
    try { data = JSON.parse(raw); } catch { bad(page, "structured data doesn't parse"); continue; }
    if (item && data.offers && (Number(data.offers.price) !== item.price || data.offers.priceCurrency !== item.currency)) {
      bad(page, `schema says ${data.offers.price} ${data.offers.priceCurrency}, admin says ${item.price} ${item.currency}`);
    }
  }
  for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"#?]*)/g)) links.set(href, links.get(href) ?? page);
}

async function pool(list, fn, size = 8) {
  const queue = [...list];
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await fn(queue.shift()); }));
}

await pool(pages, check);
await pool([...links.keys()].filter((l) => !pages.includes(l)), async (href) => {
  const { status } = await fetch(site + href);
  if (status !== 200) bad(links.get(href), `link to ${href} gives ${status}`);
});
for (const old of ["/activities/try-diving", "/courses/scuba-diver", "/courses/underwater-photography", "/dive-sites/hms-hermes-wreck", "/dive-sites/ss-british-sergeant-wreck"]) {
  const res = await fetch(site + old, { redirect: "manual" });
  const to = res.headers.get("location");
  if (![301, 308].includes(res.status) || (await fetch(new URL(to, site))).status !== 200) bad(old, `expected a permanent redirect to a live page, got ${res.status} ${to}`);
}

console.log(problems.join("\n"));
console.log(`${pages.length} pages, ${links.size} internal links, ${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
