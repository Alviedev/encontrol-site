# Contributing

Games and developers live in two JSON files, one record per entry, so the data
can move to a real database later without changing the pages:

- `src/data/developers.json`
- `src/data/games.json`

Pages never read these files directly; they go through `src/data/catalog.ts`.

## Adding a developer

Add a record to `src/data/developers.json`:

```json
{
  "id": "YourStudio",
  "name": "Your Studio Name",
  "logoUrl": "https://your-logo.png",
  "links": {
    "website": "https://your-site.com",
    "twitter": "https://x.com/yourstudio"
  }
}
```

- `id` is permanent and is the page URL (`/developers/YourStudio`). Letters, numbers, `-` and `_` only.
- Leave out `logoUrl` to use your Bluesky profile picture (link it as `https://bsky.app/profile/<handle>`).
- Link types are the keys of `socialIcons` in `src/components/SocialIcons.tsx`.

## Adding a game

Add a record to `src/data/games.json`:

```json
{
  "id": "YourGame",
  "title": "Your Game Title",
  "description": { "es": "", "en": "One sentence about your game." },
  "imageUrl": "https://your-tall-cover.jpg",
  "developerIds": ["YourStudio"],
  "store": { "steam": "https://store.steampowered.com/app/123456/Your_Game/" },
  "release": { "type": "date", "value": "2026-03-15" }
}
```

- `id` is permanent and is the page URL (`/games/YourGame`).
- `developerIds` lists developer `id`s from `developers.json`, never names.
- Store types are the keys of `storeIcons` in `src/components/StoreIcons.tsx`.
- With a Steam or itch.io link, the cover, icon, screenshots, description and
  release date are pulled from the store automatically (`npm run fetch-data`).
- Optional: `"clip": { "type": "youtube", "url": "https://www.youtube.com/embed/<id>?autoplay=1&mute=1&start=0", "duration": 30 }`

### Release date options

```json
{ "type": "date",    "value": "2026-03-15" }
{ "type": "year",    "value": 2026 }
{ "type": "quarter", "value": "Q2 2026" }
{ "type": "tbd" }
```

`npm run dev` and `npm run build` stop with a message if an id is repeated,
a game lists a developer that doesn't exist, or a link or store type isn't one
the site knows. `npm run check-data` runs the same checks on their own.
