// The only place pages get games and developers from. The data lives in
// games.json and developers.json (one record per row, developers referenced by id),
// so moving it to a database later only means rewriting this file.
import type { Developer, Game, GameRecord } from "./common";
import { socialIcons } from "../components/SocialIcons";
import { storeIcons } from "../components/StoreIcons";
import developerData from "./developers.json";
import gameData from "./games.json";
import { withBlueskyAvatar } from "./bluesky";
import { withGooglePlay } from "./googleplay";
import { withItch } from "./itch";
import { withSteam } from "./steam";

// JSON loses TypeScript's checks, so catch the likely mistakes here; the build fails on any of them
function check(ok: unknown, message: string): asserts ok {
  if (!ok) throw new Error(`Data error: ${message}`);
}

function checkLinks(owner: string, links: object, allowed: object) {
  for (const key of Object.keys(links))
    check(key in allowed, `${owner} has an unknown link type "${key}"`);
}

function checkIds(kind: string, records: { id: string }[]) {
  const seen = new Set<string>();
  for (const { id } of records) {
    check(
      /^[\w-]+$/.test(id),
      `${kind} id "${id}" can only use letters, numbers, - and _`,
    );
    check(!seen.has(id), `${kind} id "${id}" is used twice`);
    seen.add(id);
  }
}

const developerRecords = developerData as Developer[];
const gameRecords = gameData as GameRecord[];

checkIds("developer", developerRecords);
checkIds("game", gameRecords);
for (const dev of developerRecords)
  checkLinks(`Developer "${dev.id}"`, dev.links, socialIcons);

const developers = developerRecords.map(withBlueskyAvatar);
const developersById = new Map(developers.map((d) => [d.id, d]));

const games: Game[] = gameRecords.map(({ developerIds, ...record }) => {
  check(developerIds.length > 0, `game "${record.id}" has no developers`);
  checkLinks(`Game "${record.id}"`, record.store, storeIcons);
  const gameDevs = developerIds.map((id) => {
    const dev = developersById.get(id);
    check(dev, `game "${record.id}" lists unknown developer "${id}"`);
    return dev;
  });
  return withSteam(withItch(withGooglePlay({ ...record, developers: gameDevs })));
});
const gamesById = new Map(games.map((g) => [g.id, g]));

// Developers without a logo (or Bluesky avatar) show the icon of one of their games,
// preferring one they made alone. Set on the shared objects so games' developers see it too.
for (const dev of developers) {
  if (dev.logoUrl) continue;
  const withIcon = games.filter(
    (g) => g.iconUrl && g.developers.some((d) => d.id === dev.id),
  );
  const pick = withIcon.find((g) => g.developers.length === 1) ?? withIcon[0];
  if (pick) dev.logoUrl = pick.iconUrl;
}

export function getGames(): Game[] {
  return games;
}

export function getGame(id: string | undefined): Game | undefined {
  return id === undefined ? undefined : gamesById.get(id);
}

export function getDevelopers(): Developer[] {
  return developers;
}

export function getDeveloper(id: string | undefined): Developer | undefined {
  return id === undefined ? undefined : developersById.get(id);
}

export function gamesByDeveloper(developerId: string): Game[] {
  return games.filter((g) => g.developers.some((d) => d.id === developerId));
}

// Id of the game shown on the home page (example, "PopSlinger").
// Leave empty to rotate through every game, changing each Monday.
const featuredId = "";

export function getFeaturedGame(): Game {
  if (featuredId) {
    const game = gamesById.get(featuredId);
    check(game, `featured game "${featuredId}" not found`);
    return game;
  }
  // Weeks since the Unix epoch (a Thursday); +3 days makes weeks start on Monday
  const week = Math.floor((Date.now() / 86_400_000 + 3) / 7);
  return games[week % games.length];
}
