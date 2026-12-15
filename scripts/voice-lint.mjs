#!/usr/bin/env node
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Banned words and phrases; the rules live in AGENTS.md "Voice rules".
export const BANNED = [
  "seamless",
  "seamlessly",
  "powerful",
  "robust",
  "effortless",
  "effortlessly",
  "leverage",
  "whether you're",
  "in this guide",
  "optional reading",
  "escape hatch",
  "Advanced Feeds",
  "simply",
  "coming soon",
  "no longer",
  "deprecated",
  "legacy",
  "just",
  "advanced",
  "included configs",
  "included feeds",
  "packaged configs",
];

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PATTERNS = BANNED.map((p) => [
  p,
  new RegExp(`(?<![\\w'])${escape(p).replace(/'/g, "['’]")}(?![\\w'])`, "gi"),
]);

// Blank out text the rules do not cover: code templates and non-prose frontmatter.
function maskTemplates(text) {
  const blank = (m) => m.replace(/[^\n]/g, " ");
  const lines = text.split("\n");
  let inFront = false;
  let frontDone = false;
  const out = lines.map((line, i) => {
    if (i === 0 && line.trim() === "---") {
      inFront = true;
      return "";
    }
    if (inFront) {
      if (line.trim() === "---") {
        inFront = false;
        frontDone = true;
        return "";
      }
      return /^(title|description):/.test(line) ? line : "";
    }
    return line;
  });
  void frontDone;
  return out.join("\n").replace(/code=\{`[\s\S]*?`\}/g, blank);
}

// Inline code is not prose either.
const maskInline = (text) => text.replace(/`[^`\n]*`/g, (m) => m.replace(/[^\n]/g, " "));

export function lint(text) {
  const hits = [];
  const base = maskTemplates(text);
  base.split("\n").forEach((line, i) => {
    if (/^\s*```/.test(line)) hits.push({ line: i + 1, phrase: "triple-backtick fence (use <Code>)" });
  });
  maskInline(base)
    .split("\n")
    .forEach((line, i) => {
      for (const [phrase, re] of PATTERNS) {
        re.lastIndex = 0;
        if (re.test(line)) hits.push({ line: i + 1, phrase });
      }
    });
  return hits;
}

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".mdx") ? [p] : [];
  });
}

function main(args) {
  const files = args.length ? args : walk(resolve("src/content/docs"));
  let count = 0;
  for (const f of files) {
    for (const h of lint(readFileSync(f, "utf8"))) {
      console.log(`${f}:${h.line}:${h.phrase}`);
      count += 1;
    }
  }
  if (count) console.error(`voice-lint: ${count} hit(s)`);
  return count ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv.slice(2)));
