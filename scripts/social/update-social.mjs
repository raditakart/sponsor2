// Refreshes the public social stats shown on the website.
// Opens the TikTok and Instagram profiles in a headless browser (logged out, like any visitor),
// reads follower / like / view counts, picks the most viewed videos and saves their covers.
//
// Usage: node scripts/social/update-social.mjs <output-dir>
// Writes <output-dir>/social.json, <output-dir>/known.json and <output-dir>/thumbs/*.jpg.
// If a platform can't be read, its previous data is kept, so the site never goes blank.
import { mkdir, readFile, writeFile, rm, readdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const TIKTOK = 'alexradita_';
const INSTAGRAM = 'alexraditaracing';
const TOP = 3;

const outDir = path.resolve(process.argv[2] ?? 'social-data');
const thumbsDir = path.join(outDir, 'thumbs');

// "62.6K" -> 62600, "1.2M" -> 1200000, "3,943" -> 3943
function parseCount(text) {
  if (!text) return null;
  const t = String(text).trim().replace(/\s/g, '').toUpperCase();
  const m = t.match(/^([\d.,]+)([KMB])?$/);
  if (!m) return null;
  const mult = { K: 1e3, M: 1e6, B: 1e9 }[m[2]] ?? 1;
  const num = m[2] ? parseFloat(m[1].replace(',', '.')) : parseInt(m[1].replace(/[.,]/g, ''), 10);
  return Number.isFinite(num) ? Math.round(num * mult) : null;
}

async function readJson(file, fallback) {
  try { return JSON.parse(await readFile(file, 'utf8')); } catch { return fallback; }
}

async function autoScroll(page, rounds) {
  for (let i = 0; i < rounds; i += 1) {
    await page.mouse.wheel(0, 4000);
    await page.waitForTimeout(1500);
  }
}

async function scrapeTikTok(context) {
  const page = await context.newPage();
  await page.goto(`https://www.tiktok.com/@${TIKTOK}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('[data-e2e="followers-count"]', { timeout: 30000 });
  await page.waitForTimeout(3000);
  await autoScroll(page, 8);
  const data = await page.evaluate(() => {
    const txt = (sel) => document.querySelector(sel)?.textContent ?? null;
    const videos = new Map();
    document.querySelectorAll('a[href*="/video/"]').forEach((a) => {
      const id = a.href.split('/video/')[1]?.split(/[/?]/)[0];
      const views = a.querySelector('[data-e2e="video-views"]')?.textContent ?? a.innerText;
      const img = a.querySelector('img')?.src ?? null;
      if (id && !videos.has(id)) videos.set(id, { id, views, img });
    });
    return { followers: txt('[data-e2e="followers-count"]'), likes: txt('[data-e2e="likes-count"]'), videos: [...videos.values()] };
  });
  await page.close();
  return {
    followers: parseCount(data.followers),
    likes: parseCount(data.likes),
    videos: data.videos.map((v) => ({ id: v.id, views: parseCount(v.views), img: v.img })).filter((v) => v.views != null),
  };
}

async function scrapeInstagram(context) {
  const page = await context.newPage();
  await page.goto(`https://www.instagram.com/${INSTAGRAM}/reels/`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('a[href*="/reel/"]', { timeout: 30000 });
  await page.waitForTimeout(3000);
  const data = await page.evaluate(() => {
    const meta = document.querySelector('meta[property="og:description"]')?.content
      ?? document.querySelector('meta[name="description"]')?.content ?? '';
    const videos = new Map();
    document.querySelectorAll('a[href*="/reel/"]').forEach((a) => {
      const id = a.getAttribute('href').split('/reel/')[1]?.split('/')[0];
      const bg = [...a.querySelectorAll('*')].map((e) => getComputedStyle(e).backgroundImage).find((b) => b && b !== 'none');
      const img = a.querySelector('img')?.src ?? (bg ? bg.slice(5, -2) : null);
      if (id && !videos.has(id)) videos.set(id, { id, views: a.innerText, img });
    });
    return { meta, videos: [...videos.values()] };
  });
  await page.close();
  const followers = data.meta.match(/([\d.,]+\s*[KMB]?)\s+Followers/i)?.[1];
  return {
    followers: parseCount(followers),
    videos: data.videos.map((v) => ({ id: v.id, views: parseCount(v.views), img: v.img })).filter((v) => v.views != null),
  };
}

// Keeps every video seen so far, so the top list survives when a profile only shows recent posts.
function mergeKnown(known, platform, videos) {
  const map = known[platform] ?? {};
  for (const v of videos) map[v.id] = { views: Math.max(v.views, map[v.id]?.views ?? 0), img: v.img ?? map[v.id]?.img ?? null };
  known[platform] = map;
  return Object.entries(map).map(([id, v]) => ({ id, ...v })).sort((a, b) => b.views - a.views).slice(0, TOP);
}

async function saveThumb(context, platform, video) {
  const file = `thumbs/${platform}-${video.id}.jpg`;
  const full = path.join(outDir, file);
  try {
    await readFile(full);
    return file; // already saved
  } catch { /* not saved yet */ }
  if (!video.img) return null;
  const res = await context.request.get(video.img, { timeout: 30000 });
  if (!res.ok()) return null;
  await writeFile(full, await res.body());
  return file;
}

async function main() {
  await mkdir(thumbsDir, { recursive: true });
  const previous = await readJson(path.join(outDir, 'social.json'), {});
  const known = await readJson(path.join(outDir, 'known.json'), {});
  const next = { tiktok: previous.tiktok ?? null, instagram: previous.instagram ?? null };

  const browser = await chromium.launch();
  const context = await browser.newContext({
    locale: 'en-US',
    viewport: { width: 1440, height: 1000 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
  });

  for (const [platform, scrape] of [['tiktok', scrapeTikTok], ['instagram', scrapeInstagram]]) {
    try {
      const result = await scrape(context);
      if (!result.followers || result.videos.length === 0) throw new Error('profile data missing');
      const top = mergeKnown(known, platform, result.videos);
      const videos = [];
      for (const v of top) videos.push({ id: v.id, views: v.views, thumb: await saveThumb(context, platform, v) });
      next[platform] = { followers: result.followers, ...(result.likes != null ? { likes: result.likes } : {}), videos };
      console.log(`${platform}: ${result.followers} followers, top views ${videos.map((v) => v.views).join(', ')}`);
    } catch (error) {
      console.warn(`${platform}: kept previous data (${error.message})`);
    }
  }
  await browser.close();

  // Drop covers that are no longer in a top list.
  const used = new Set([...(next.tiktok?.videos ?? []), ...(next.instagram?.videos ?? [])].map((v) => v.thumb).filter(Boolean));
  for (const f of await readdir(thumbsDir)) if (!used.has(`thumbs/${f}`)) await rm(path.join(thumbsDir, f));

  const changed = JSON.stringify({ tiktok: previous.tiktok, instagram: previous.instagram }) !== JSON.stringify(next);
  await writeFile(path.join(outDir, 'known.json'), `${JSON.stringify(known, null, 2)}\n`);
  if (changed || !previous.updatedAt) {
    await writeFile(path.join(outDir, 'social.json'), `${JSON.stringify({ updatedAt: new Date().toISOString(), ...next }, null, 2)}\n`);
    console.log('social.json updated');
  } else {
    console.log('no changes');
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
