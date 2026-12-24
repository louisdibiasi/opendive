import { test } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as path from "node:path";
import { findRepoRoot } from "../src/config";
import { approvalText } from "../src/core/approvalText";
import { assessRisk } from "../src/core/policy";
import { assessSystemRisk } from "../src/core/systemTools";

test("control, format and line separator characters are shown as escapes", () => {
  assert.equal(approvalText("a\u202Eb\u200Bc\u0007d\u2028e\u2029f\r\ng\th\u{E0041}"), "a\\u{202E}b\\u{200B}c\\u{7}d\\u{2028}e\\u{2029}f\\u{D}\\u{A}g\\u{9}h\\u{E0041}");
  assert.equal(approvalText("echo  'héllo 漢字'"), "echo  'héllo 漢字'");
});

test("every approval question is sanitized", () => {
  const bidi = "x\u202Ey";
  for (const question of [
    assessSystemRisk({ op: "run_command", command: bidi }).question,
    assessSystemRisk({ op: "delete_path", path: bidi }).question,
    assessSystemRisk({ op: "write_file", path: bidi, content: "" }).question,
    assessRisk({ type: "type", text: `sudo ${bidi}` }, "tidy", []).question,
  ]) {
    assert.ok(question.includes("x\\u{202E}y"), question);
  }
  // Questions from other sources (clicks, review labels) pass through the same filter.
  const main = fs.readFileSync(path.join(findRepoRoot(), "src", "electron", "main.ts"), "utf8");
  assert.match(main, /sendBar\(\{ type: "confirm", id, question: approvalText\(question\)/);
});
