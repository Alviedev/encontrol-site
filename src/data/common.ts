import type { TeamLinks } from "../components/SocialIcons";
import type { StoreLinks } from "../components/StoreIcons";
import { type Localized, locale, t } from "../i18n";

export type ReleaseDate =
  | { type: "date"; value: string }
  | { type: "year"; value: number }
  | { type: "quarter"; value: string }
  | { type: "tbd" };

// Link types are derived from the icon lists,
export type { TeamLinks } from "../components/SocialIcons";
export type { StoreLinks } from "../components/StoreIcons";

// Stored in developers.json. `id` is permanent and is also the page URL (/developers/<id>).
export type Developer = {
  id: string;
  name: string;
  logoUrl?: string;
  bio?: string;
  role?: Localized; // what they do, e.g. "3D artist"
  links: TeamLinks;
  circle?: boolean;
};

export type GameClip = {
  type: "youtube";
  url: string;
  duration?: number;
};

// Stored in games.json. `id` is permanent and is also the page URL (/games/<id>).
// Developers are referenced by their id, never copied.
export type GameRecord = {
  id: string;
  title: string;
  description: Localized;
  imageUrl: string; // tall
  developerIds: string[];
  store: StoreLinks;
  release: ReleaseDate;
  clip?: GameClip;
};

// What the pages get: the record with its developers looked up and Steam/itch/Google Play data applied
export type Game = Omit<GameRecord, "developerIds"> & {
  developers: Developer[];
  capsuleUrl?: string; // wide
  iconUrl?: string; // small square, from Steam, itch or Google Play
  screenshots?: string[]; // from itch or Google Play
};

// "YYYY-MM-DD" parsed as mexican date
export function parseDate(value: string): Date {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// "YYYY-MM-DD" -> "21 de septiembre de 2026" / "September 21, 2026"
export function formatDate(value: string): string {
  return parseDate(value).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Sortable "YYYY-MM-DD"-style key; vaguer releases sort after exact dates in the same period
export function getReleaseOrder(release: ReleaseDate): string {
  switch (release.type) {
    case "date":
      return release.value;
    case "quarter": {
      const [q, year] = release.value.split(" ");
      const endMonth = String(Number(q.slice(1)) * 3).padStart(2, "0");
      return `${year}-${endMonth}-99`;
    }
    case "year":
      return `${release.value}-99`;
    case "tbd":
      return "9999";
  }
}

export function formatRelease(release: ReleaseDate): string {
  switch (release.type) {
    case "date":
      return formatDate(release.value);
    case "year":
      return `${release.value}`;
    case "quarter":
      return release.value;
    case "tbd":
      return t({ es: "Próximamente", en: "" });
  }
}

// Only exact dates count as released, once that day arrives
export function isReleased(release: ReleaseDate): boolean {
  return release.type === "date" && parseDate(release.value) <= new Date();
}
