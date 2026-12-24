import { test } from "node:test";
import assert from "node:assert/strict";
import { assessSystemRisk } from "../src/core/systemTools";

test("run_command approvals name the working directory", () => {
  for (const command of ["npm install", "rm -rf build"]) {
    assert.ok(assessSystemRisk({ op: "run_command", command, cwd: "C:\\Temp\\x" }).question.includes('in "C:\\Temp\\x"'));
    assert.ok(assessSystemRisk({ op: "run_command", command }).question.includes('in "~"'));
  }
  assert.ok(assessSystemRisk({ op: "run_command", command: "ls", cwd: "projects" }).question.includes('in "~/projects"'));
  assert.ok(assessSystemRisk({ op: "run_command", command: "ls", cwd: "a\u202Eb" }).question.includes("a\\u{202E}b"));
});
