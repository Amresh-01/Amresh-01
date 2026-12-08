// Refreshes the auto-generated sections of the profile README.
// Runs in GitHub Actions (Node 20+) with GITHUB_TOKEN; no dependencies.
import { readFile, writeFile } from "node:fs/promises";

const USER = "Amresh-01";
const README = "README.md";
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": `${USER}-readme-bot`,
  ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
};

async function search(q, n) {
  const url = `https://api.github.com/search/issues?q=${encodeURIComponent(q)}&sort=updated&order=desc&per_page=${n}`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return (await res.json()).items;
}

const repoOf = (pr) => pr.repository_url.replace("https://api.github.com/repos/", "");
const day = (iso) => iso.slice(0, 10);
const clean = (t) => t.replace(/[|\r\n]+/g, " ").replace(/\s+/g, " ").trim();
const line = (pr, date) =>
  `- **[${repoOf(pr)}](https://github.com/${repoOf(pr)})**: [${clean(pr.title)}](${pr.html_url}) · ${day(date)}`;

// Only show open PRs from the last 60 days, so stale ones don't look abandoned.
const since = new Date(Date.now() - 60 * 864e5).toISOString().slice(0, 10);

const [merged, open, own] = await Promise.all([
  search(`author:${USER} type:pr is:merged -user:${USER}`, 8),
  search(`author:${USER} type:pr is:open -user:${USER} created:>=${since}`, 5),
  search(`author:${USER} type:pr is:merged user:${USER} -repo:${USER}/${USER}`, 6),
]);

const byMerge = (a, b) => (b.pull_request?.merged_at ?? b.closed_at).localeCompare(a.pull_request?.merged_at ?? a.closed_at);
const mergedDate = (pr) => pr.pull_request?.merged_at ?? pr.closed_at;

const sections = {
  OSS: merged.sort(byMerge).map((pr) => line(pr, mergedDate(pr))).join("\n") || "_Nothing merged yet._",
  REVIEW: open.map((pr) => line(pr, pr.created_at)).join("\n") || "_No open PRs right now._",
  SHIPPED: own.sort(byMerge).map((pr) => line(pr, mergedDate(pr))).join("\n") || "_Nothing yet._",
  UPDATED: `<sub>Auto-updated by a GitHub Action on ${new Date().toISOString().slice(0, 10)}.</sub>`,
};

let md = await readFile(README, "utf8");
const before = md;
for (const [key, body] of Object.entries(sections)) {
  const re = new RegExp(`(<!--${key}:START-->)[\\s\\S]*?(<!--${key}:END-->)`);
  if (!re.test(md)) throw new Error(`Missing markers for ${key}`);
  md = md.replace(re, (_, start, end) => `${start}\n${body}\n${end}`);
}

// Only the date changed? Leave the README alone so the bot doesn't commit every day for nothing.
const strip = (s) => s.replace(/(<!--UPDATED:START-->)[\s\S]*?(<!--UPDATED:END-->)/, "$1$2");
if (strip(md) === strip(before)) {
  console.log("No activity changes.");
} else {
  await writeFile(README, md);
  console.log("README updated.");
}
