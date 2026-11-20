// Loads src/data/catalog.ts once so its data checks (repeated ids, unknown developers,
// unknown link types) stop `dev` and `build` with a clear message instead of a blank page.
import { createServer } from "vite";

const server = await createServer({
  server: { middlewareMode: true },
  logLevel: "silent",
});
try {
  const { getGames, getDevelopers } = await server.ssrLoadModule("/src/data/catalog.ts");
  console.log(`data: ${getGames().length} games, ${getDevelopers().length} developers OK`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await server.close();
}
