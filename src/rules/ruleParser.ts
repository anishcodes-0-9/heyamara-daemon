import { askLLM } from "../llm/ollamaClient";
import { RuleSchema, Rule } from "./ruleSchema";
import { v4 as uuid } from "uuid";

export async function parseRule(text: string): Promise<Rule> {
  const prompt = `
You are a compiler.

Convert the following rule into VALID JSON ONLY.
No explanation. No markdown.

Schema:
{
  "id": "string",
  "description": "string",
  "match": {
    "fileIncludes": "string (plain substring, no wildcards)",
    "event": "add OR change OR unlink"
  }
}

Rules:
- fileIncludes must be a simple substring like "test"
- event must be a single value, not multiple

Rule:
${text}
`;

  const response = await askLLM(prompt);

  let parsed;
  try {
    parsed = JSON.parse(response);
  } catch {
    throw new Error("LLM returned invalid JSON");
  }

  parsed.id = uuid();

  return RuleSchema.parse(parsed);
}
