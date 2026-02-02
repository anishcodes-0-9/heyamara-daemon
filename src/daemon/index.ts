import { startWatcher } from "../watcher/watcher";
import { initDB } from "../memory/sqlite";
import { log } from "../logging/logger";

async function start() {
  log("Starting HeyAmara daemon...");
  await initDB();
  startWatcher("./watched");
}

start();

process.on("SIGINT", () => {
  log("Shutting down daemon...");
  process.exit(0);
});
