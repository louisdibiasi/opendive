import { test } from "node:test";
import assert from "node:assert/strict";
import * as path from "node:path";
import { assessSystemRisk, executeSystemCall, type SystemBackend } from "../src/core/systemTools";

const home = path.resolve("/home/tester");

async function approveAndRun(cwd: string | undefined): Promise<{ question: string; ranIn: string | undefined }> {
  let question = "";
  let ranIn: string | undefined;
  const backend = {
    home,
    runCommand: async (_command: string, dir?: string) => {
      ranIn = dir;
      return { code: 0, stdout: "", stderr: "" };
    },
  } as unknown as SystemBackend;
  await executeSystemCall(
    { op: "run_command", command: "npm install", cwd },
    {
      mode: "drive",
      backend,
      requestConfirmation: async (q) => {
        question = q;
        return true;
      },
    },
  );
  return { question, ranIn };
}

test("the directory in the approval is exactly the one the command runs in", async () => {
  const cases: Array<[string | undefined, string]> = [
    [undefined, home],
    ["~", home],
    ["projects/../app", path.join(home, "app")],
    ["~/a/../../other", path.resolve(home, "..", "other")],
  ];
  for (const [cwd, expected] of cases) {
    const { question, ranIn } = await approveAndRun(cwd);
    assert.equal(ranIn, expected);
    assert.ok(question.includes(`in ${JSON.stringify(expected)}`), question);
  }
});

test("run_command approvals escape hidden characters in the directory", () => {
  assert.ok(assessSystemRisk({ op: "run_command", command: "ls", cwd: "a\u202Eb" }).question.includes("a\\u{202E}b"));
});
