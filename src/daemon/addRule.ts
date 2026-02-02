import { parseRule } from "../rules/ruleParser";
import { db, initDB } from "../memory/sqlite";
import { log } from "../logging/logger";

async function addRule() {
  const ruleText = process.argv.slice(2).join(" ");

  if (!ruleText) {
    console.error("Please provide a rule in English");
    process.exit(1);
  }

  await initDB();

  try {
    const rule = await parseRule(ruleText);

    db.run(
      "INSERT INTO rules VALUES (?, ?, ?)",
      [rule.id, rule.description, JSON.stringify(rule)],
      (err) => {
        if (err) console.error(err);
        else log("Rule added", rule);
        process.exit(0);
      },
    );
  } catch (e: any) {
    console.error("Failed to add rule:", e.message);
    process.exit(1);
  }
}

addRule();
