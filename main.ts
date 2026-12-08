import { mkdirSync, writeFileSync } from "node:fs";

// One-Shot TypeScript Prompt Formula — variant B: "The Parameterized Template".
// A fill-in-the-blanks template: named inputs, fixed constraints, a numbered
// process, required proof, and short variants for small and large apps.
const FORMULA = [
  "ROLE: expert TypeScript engineer. TASK: build [APP] in one pass.",
  "INPUTS: goal=[GOAL], stack=[STACK], users=[USERS], must-not=[FORBIDDEN].",
  "CONSTRAINTS: strict TypeScript — no any, no @ts-ignore, no eslint-disable;",
  "typed errors only, every failure path handled and logged; tests for every",
  "feature: unit tests plus one happy-path end-to-end test.",
  "TYPING: every function signature and return typed, no implicit any; data",
  "validated at boundaries with a schema, never trusted raw.",
  "PROCESS: 1) plan the files, 2) implement, 3) run npm run build && npm run",
  "lint && npm test, 4) fix failures at the root — never weaken a check.",
  "If a gate fails, fix the code, not the gate.",
  "PROOF BEFORE SHIPPED: paste build, lint and test logs; map each",
  "requirement to the test proving it; give the run command.",
  "VARIANTS: small app — one file plus tests; large app — modules plus README.",
  "Deliver runnable code only: no TODO, no stub, no mock data.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
