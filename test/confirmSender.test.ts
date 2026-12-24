import { test } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as path from "node:path";
import { findRepoRoot } from "../src/config";

test("only the island bar can answer an approval prompt", () => {
  const main = fs.readFileSync(path.join(findRepoRoot(), "src", "electron", "main.ts"), "utf8");
  const start = main.indexOf('ipcMain.on("opendive:confirm-response"');
  const handler = main.slice(start, main.indexOf("ipcMain.on(", start + 10));
  assert.match(handler, /isTrustedSender\(\w+\.sender, liveWindowContents\(\[bar\]\)\)\) return;/);
});
