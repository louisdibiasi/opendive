import { test } from "node:test";
import assert from "node:assert/strict";
import * as path from "node:path";
import { findRepoRoot } from "../src/config";

type Box = { clientHeight: number; scrollHeight: number; scrollTop: number };
const file = path.join(findRepoRoot(), "src", "electron", "renderer", "approveGate.js");
const load = () => (require(file) as { createApproveGate: (box: Box) => (id: number | null) => boolean }).createApproveGate;

test("a hidden card never enables Approve, and a stale scroll position is reset", () => {
  const box = { clientHeight: 0, scrollHeight: 0, scrollTop: 600 };
  const canApprove = load()(box);
  assert.equal(canApprove(1), false);
  Object.assign(box, { clientHeight: 150, scrollHeight: 750 });
  assert.equal(canApprove(1), false);
  assert.equal(box.scrollTop, 0);
  box.scrollTop = 600;
  assert.equal(canApprove(1), true);
});

test("having read one prompt does not unlock the next", () => {
  const box = { clientHeight: 150, scrollHeight: 750, scrollTop: 0 };
  const canApprove = load()(box);
  canApprove(1);
  box.scrollTop = 600;
  assert.equal(canApprove(1), true);
  assert.equal(canApprove(2), false);
  assert.equal(box.scrollTop, 0);
  assert.equal(canApprove(null), false);
});
