import { test } from "node:test";
import assert from "node:assert/strict";
import { executeSystemCall, type SystemBackend } from "../src/core/systemTools";

test("workflow act steps do not run without a confirmation channel", async () => {
  let acted = false;
  const result = await executeSystemCall(
    { op: "workflow_run", steps: [{ act: ["key ctrl+a"] }] },
    {
      mode: "drive",
      backend: {} as SystemBackend,
      act: async () => {
        acted = true;
        return "done";
      },
    },
  );
  assert.equal(acted, false);
  assert.equal(result.ok, false);
  assert.equal(result.error, "confirmation unavailable");
});
