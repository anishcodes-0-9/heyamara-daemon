import { initDB, db } from "../memory/sqlite";
import { evaluateRules } from "../rules/ruleEvaluator";
import { log } from "../logging/logger";

async function replay() {
  const minutes = Number(process.argv[2] || 10);
  const since = Date.now() - minutes * 60 * 1000;

  await initDB();

  log("Replaying events", { minutes });

  db.all(
    "SELECT * FROM file_events WHERE timestamp >= ? ORDER BY timestamp ASC",
    [since],
    (err, rows: any[]) => {
      if (err || !rows) return;

      for (const row of rows) {
        evaluateRules({
          event: row.event,
          filePath: row.path,
          timestamp: row.timestamp,
        });
      }

      log("Replay complete", { count: rows.length });
      process.exit(0);
    },
  );
}

replay();
