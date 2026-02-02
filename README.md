# HeyAmara File Watcher Daemon

This project is a local TypeScript daemon that watches file changes, learns rules written in plain English, and notifies you when those rules are triggered.

It is designed to run quietly in the background while you work.

---

## What this project does

- Watches a directory for file changes
- Lets you define rules in plain English
- Converts those rules into structured logic using a local AI model
- Triggers notifications when conditions match
- Persists rules and events across restarts
- Allows replaying past file events for debugging

The focus is on **predictability, explainability, and trust**.

---

## Why this exists

When working deeply with AI-assisted coding, a lot happens without you noticing:

- Files change rapidly
- Tests drift or break
- Patterns emerge quietly

This daemon acts like a small companion that watches for these changes and alerts you when something important happens.

---

## Project structure

src/
├── daemon/
│ ├── index.ts # Starts the daemon
│ ├── addRule.ts # Add rules using plain English
│ └── replayEvents.ts # Replay past file events
├── watcher/
│ └── watcher.ts # File system watcher
├── rules/
│ ├── ruleParser.ts # Natural language to rule conversion
│ ├── ruleEvaluator.ts# Deterministic rule evaluation
│ └── ruleSchema.ts # Rule validation
├── memory/
│ └── sqlite.ts # Local persistence
watched/
└── test-demo.txt

---

## How to run

### Install dependencies

```bash
npm install


```

Start the daemon

npx ts-node src/daemon/index.ts

Add a rule

npx ts-node src/daemon/addRule.ts "If a file containing test changes, notify me every 10 seconds"

Trigger a rule
Edit and save a file inside the watched/ directory, for example:

watched/test-demo.txt

The daemon will log when the rule matches and explain why.

Replay past events

npx ts-node src/daemon/replayEvents.ts 10

---

Design choices
AI is used only to translate intent, not to make runtime decisions

Rule evaluation is deterministic

Alerts are explainable, not noisy

Everything runs locally

---

Limitations

No UI for managing rules

Not optimized for very large repositories

Rules are intentionally constrained to avoid ambiguity
