import { db } from "../memory/sqlite";
import { Rule } from "./ruleSchema";
import { log } from "../logging/logger";

// Keeps track of when each rule last fired
const lastTriggered: Record<string, number> = {};

export function evaluateRules(event: {
  event: string;
  filePath: string;
  timestamp: number;
}) {
  db.all("SELECT * FROM rules", [], (err, rows: any[]) => {
    if (err || !rows) return;

    for (const row of rows) {
      const rule: Rule = JSON.parse(row.rule_json);

      // Check if rule matches this event
      const matchesFile = event.filePath.includes(rule.match.fileIncludes);
      const matchesEvent = event.event === rule.match.event;

      if (!matchesFile || !matchesEvent) continue;

      // Debounce: do not fire the same rule too frequently
      const now = Date.now();
      const last = lastTriggered[rule.id] || 0;

      if (now - last < 10_000) {
        // Too soon, skip
        continue;
      }

      lastTriggered[rule.id] = now;

      log("RULE MATCHED", {
        rule: rule.description,
        file: event.filePath,
        confidence: 0.8,
        reason: {
          fileIncludes: rule.match.fileIncludes,
          event: rule.match.event,
        },
      });
    }
  });
}
