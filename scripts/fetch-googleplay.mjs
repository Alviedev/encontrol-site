// Downloads the icon, feature graphic and screenshots of every game with a Google Play link
// into public/games/googleplay/<package>/ and lists them in src/data/googleplay.json.
// Google rate limits hotlinked images (429), so the site serves its own copies.
// Only games that aren't in googleplay.json yet are fetched; `npm run refresh-googleplay`
// re-fetches everything. If Google Play can't be reached, the existing data is kept.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const GAMES = new URL("../src/data/games.json", import.meta.url);
const OUT = new URL("../src/data/googleplay.json", import.meta.url);
const IMAGES = new URL("../public/games/googleplay/", import.meta.url);
const MAX_SCREENSHOTS = 3;
const WEBP_QUALITY = 75;
const HEADERS = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130" };

const packages = [
  ...new Set(
    JSON.parse(readFileSync(GAMES, "utf8"))
      .map((game) => game.store.googleplay?.match(/[?&]id=([\w.]+)/)?.[1])
      .filter(Boolean),
  ),
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function get(url, retries = 3) {
  const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(15000) });
  if (res.status === 429 && retries > 0) {
    await sleep(3000);
    return get(url, retries - 1);
  }
  if (!res.ok)
    throw Object.assign(new Error(`Google Play responded ${res.status} for ${url}`), {
      status: res.status,
    });
  return res;
}

// Image URLs take a size suffix. Google's own WebP ("-rw") is near lossless, so re-encode
async function download(url, size, pkg, name) {
  const bytes = Buffer.from(await (await get(`${url}=${size}`)).arrayBuffer());
  const dir = new URL(`${pkg}/`, IMAGES);
  mkdirSync(dir, { recursive: true });
  await sharp(bytes).webp({ quality: WEBP_QUALITY }).toFile(fileURLToPath(new URL(`${name}.webp`, dir)));
  return `/games/googleplay/${pkg}/${name}.webp`;
}

async function getGame(pkg) {
  const page = await (
    await get(`https://play.google.com/store/apps/details?id=${pkg}&hl=en`)
  ).text();
  const icon = page.match(/<meta property="og:image" content="([^"=]+)/)?.[1];
  // In the page data the feature graphic (always 1024x500) comes right after the app's icon;
  // later ones belong to other apps
  const at = icon ? page.indexOf(`[null,null,"${icon}"]`) : -1;
  const feature =
    at < 0
      ? undefined
      : page.slice(at, at + 600).match(/\[500,1024\],\[null,null,"([^"]+)"/)?.[1];
  const shots = [
    ...page.matchAll(/<img src="([^"=]+)=[^"]*"[^>]*alt="Screenshot \d+ of \d+"/g),
  ]
    .map((m) => m[1])
    .slice(0, MAX_SCREENSHOTS);

  const info = {};
  if (icon) info.iconUrl = await download(icon, "s512", pkg, "icon");
  if (feature) info.capsuleUrl = await download(feature, "w1024", pkg, "cover");
  info.screenshots = [];
  for (const [i, shot] of shots.entries())
    info.screenshots.push(await download(shot, "w1280", pkg, `screenshot${i + 1}`));
  return info;
}

async function main() {
  const previous = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
  const refreshAll = process.argv.includes("--all");
  const todo = refreshAll ? packages : packages.filter((pkg) => !(pkg in previous));
  // Keep known games; drop ones no longer in games.json
  const data = Object.fromEntries(
    packages.filter((pkg) => pkg in previous).map((pkg) => [pkg, previous[pkg]]),
  );
  let updated = 0;
  for (const pkg of todo) {
    try {
      data[pkg] = await getGame(pkg);
      updated++;
    } catch (err) {
      // A removed app stays recorded (empty) so it isn't retried on every run
      if (err.status === 404) data[pkg] = {};
    }
    await sleep(1000);
  }
  writeFileSync(OUT, JSON.stringify(data, null, 2) + "\n");
  console.log(
    todo.length === 0
      ? "googleplay: nothing new to fetch"
      : `googleplay: fetched ${updated}/${todo.length} games`,
  );
}

main().catch((err) => {
  console.warn(
    `googleplay: couldn't update, keeping existing googleplay.json (${err.message})`,
  );
});
