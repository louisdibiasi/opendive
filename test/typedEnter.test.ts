import { test } from "node:test";
import assert from "node:assert/strict";
import { assessRisk } from "../src/core/policy";

test("a newline inside typed text is treated like pressing Enter", () => {
  const risk = assessRisk({ type: "type", text: "see you at 5\n" }, "send a message to Sam", []);
  assert.equal(risk.kind, "risky-enter");
  assert.equal(risk.risky, true);
  assert.equal(assessRisk({ type: "type", text: "delete everything\r\n" }, "fill the box", []).risky, true);
});

test("typing without a newline, or in a harmless context, is not gated", () => {
  assert.equal(assessRisk({ type: "type", text: "see you at 5" }, "send a message to Sam", []).risky, false);
  assert.equal(assessRisk({ type: "type", text: "line one\nline two" }, "write a poem", []).risky, false);
});
