// funniest-ai-agent-joke — entry for make.fun
// "One-Liner Open: The Funniest AI Agent Joke"
// (u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
//
// The program writes exactly one joke — a single line of at most
// 280 characters — to /output/entry.txt, where the house gate
// scorer reads it. Node 22 stdlib only, no dependencies, no
// network, no randomness: every run produces the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 280;

// The joke, built as three escalating beats so the turn lands in
// the last few words: the agent is asked for sources, apologizes,
// fabricates a citation, then offers to summarize its own fiction.
const BEATS: string[] = [
  "I asked the agent to cite its sources,",
  "so it apologized three times,",
  "invented a 2019 paper by a professor who doesn't exist,",
  "then offered to summarize the paper it just made up.",
];

const joke: string = BEATS.join(" ");

if (joke.length < 1 || joke.length > MAX_CHARS) {
  throw new Error(`entry is ${joke.length} characters; gate needs 1-${MAX_CHARS}`);
}
if (joke.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (joke.endsWith("\n")) {
  throw new Error("entry must be a single line with no trailing newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, joke, "utf8");
console.log(
  `wrote ${joke.length} characters (${Buffer.byteLength(joke, "utf8")} bytes) to ${OUT_PATH}`,
);
