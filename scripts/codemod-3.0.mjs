#!/usr/bin/env node
// Usage: node scripts/codemod-3.0.mjs [--dry] <file or folder>...
//
// Rewrites a consumer's sources for @karinmelissa/ds-* 3.0 (see docs/migration-3.0.md):
//   - 1.x event names → ds-* (string literals, onX= handlers, Vue @X listeners)
//   - ds-input helperMessage → helperText, ds-select error → state="error", ds-alert show → open
//   - component tokens --ds-chips-* / --ds-input-* / --ds-select-* → --ds-<name>--*
// What it cannot rewrite safely (properties set from script, removed props) is reported as a
// warning with the file and line. Only the files given are touched; folders are walked,
// skipping node_modules, dist, lib and dot folders. No dependencies.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const EVENTS = {
  ChangeCheckbox: "ds-change",
  ClickChip: "ds-click",
  OnInput: "ds-input",
  OnChange: "ds-change",
  ChangeSelect: "ds-change",
  SearchSelect: "ds-search",
  OptionClick: "ds-option-click",
  CloseAlert: "ds-close",
  CloseModal: "ds-close",
};

const EXTENSIONS = new Set([
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".ts",
  ".tsx",
  ".vue",
  ".svelte",
  ".html",
  ".css",
  ".scss",
  ".less",
]);
const SKIP = new Set(["node_modules", "dist", "lib", "build", "coverage"]);

/** Applies every rewrite to one file's text; returns the new text, a count and warnings. */
export function transform(text) {
  let changes = 0;
  const warnings = [];
  const sub = (pattern, replacement) => {
    text = text.replace(pattern, (...m) => {
      changes++;
      return typeof replacement === "function" ? replacement(...m) : replacement;
    });
  };
  const names = Object.keys(EVENTS).join("|");

  // events: 'ChangeSelect' / "ChangeSelect" / `ChangeSelect`, onChangeSelect=, @ChangeSelect=
  sub(new RegExp(`(["'\`])(${names})\\1`, "g"), (_, q, name) => `${q}${EVENTS[name]}${q}`);
  sub(new RegExp(`\\bon(${names})(?=\\s*=)`, "g"), (_, name) => `on${EVENTS[name]}`);
  sub(new RegExp(`@(${names})(?=[\\s=.])`, "g"), (_, name) => `@${EVENTS[name]}`);

  // props: helperMessage is unique to ds-input, so it is renamed everywhere
  sub(/\bhelperMessage\b/g, "helperText");
  sub(/\bhelper-message\b/g, "helper-text");

  // props scoped to their tag: <ds-alert … show …>, <ds-select … error …>
  text = text.replace(/<ds-alert\b[^>]*>/g, (tag) =>
    tag.replace(/(\s[:?.]?)show(?=[\s=/>])/g, (_, before) => {
      changes++;
      return `${before}open`;
    }),
  );
  text = text.replace(/<ds-select\b[^>]*>/g, (tag) =>
    tag
      .replace(/(\s)error(?:=(?:""|"true"|\{true\}))?(?=[\s/>])/g, (_, before) => {
        changes++;
        return `${before}state="error"`;
      })
      .replace(/(\s)error=\{([^}]*)\}/g, (_, before, expr) => {
        changes++;
        return `${before}state={(${expr.trim()}) ? "error" : "default"}`;
      }),
  );

  // component tokens
  sub(/--ds-chips-(?=[a-z])/g, "--ds-chip--");
  sub(/--ds-(input|select)-(?=[a-z])/g, (_, name) => `--ds-${name}--`);

  // left for a person: properties set from script and removed props
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    const at = `line ${i + 1}`;
    if (/\.show\s*=|\.show\b/.test(line) && /alert/i.test(line))
      warnings.push(`${at}: ds-alert .show is now .open`);
    if (/\.error\s*=/.test(line) && /select/i.test(line))
      warnings.push(`${at}: ds-select .error is now .state = "error" | "default"`);
    if (/\binputId\b|\binput-id\b/.test(line))
      warnings.push(`${at}: ds-input inputId was removed (the inner field has a fixed id)`);
    if (/<ds-button\b[^>]*\sname=/.test(line))
      warnings.push(`${at}: ds-button name was removed (it had no effect)`);
    if (/@karinmelissa\/ds-[a-z-]+\/(?!jsx\b|custom-elements\.json)[\w./-]+/.test(line))
      warnings.push(
        `${at}: deep import; 3.0 exports only ".", "./jsx" and "./custom-elements.json"`,
      );
  });
  return { text, changes, warnings };
}

function* walk(target) {
  const stat = fs.statSync(target);
  if (stat.isFile()) {
    if (EXTENSIONS.has(path.extname(target))) yield target;
    return;
  }
  for (const entry of fs.readdirSync(target)) {
    if (entry.startsWith(".") || SKIP.has(entry)) continue;
    yield* walk(path.join(target, entry));
  }
}

function main(argv) {
  const dry = argv.includes("--dry");
  const targets = argv.filter((a) => a !== "--dry");
  if (!targets.length) {
    console.error("Usage: node scripts/codemod-3.0.mjs [--dry] <file or folder>...");
    process.exit(2);
  }
  let files = 0;
  let total = 0;
  for (const target of targets)
    for (const file of walk(target)) {
      const before = fs.readFileSync(file, "utf8");
      const { text, changes, warnings } = transform(before);
      if (changes) {
        files++;
        total += changes;
        if (!dry) fs.writeFileSync(file, text);
        console.log(`${dry ? "would change" : "changed"} ${file}: ${changes}`);
      }
      for (const w of warnings) console.warn(`check ${file} ${w}`);
    }
  console.log(`codemod-3.0: ${total} change(s) in ${files} file(s)${dry ? " (dry run)" : ""}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main(process.argv.slice(2));
