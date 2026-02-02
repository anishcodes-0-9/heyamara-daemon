import chokidar from "chokidar";
import { log } from "../logging/logger";
import { evaluateRules } from "../rules/ruleEvaluator";
import { db } from "../memory/sqlite";

export function startWatcher(path: string) {
  const watcher = chokidar.watch(path, {
    ignoreInitial: true,
  });

  watcher.on("all", (event: string, filePath: string) => {
    const timestamp = Date.now();

    log("File event detected", { event, filePath });

    // Persist event for replay
    db.run(
      "INSERT INTO file_events (timestamp, path, event) VALUES (?, ?, ?)",
      [timestamp, filePath, event],
    );

    evaluateRules({
      event,
      filePath,
      timestamp,
    });
  });
}
