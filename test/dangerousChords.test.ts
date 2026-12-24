import { test } from "node:test";
import assert from "node:assert/strict";
import { requiresConfirmation } from "../src/core/policy";

const press = (keys: string[], task = "look around") => requiresConfirmation({ type: "key", keys }, task, []);

test("dangerous shortcuts are caught in any key order or spelling", () => {
  for (const keys of [["shift", "ctrl", "delete"], ["control", "alt", "del"], ["option", "f4"], ["meta", "delete"], ["shift+del"]]) {
    assert.equal(press(keys), true, keys.join("+"));
  }
});

test("close shortcuts are caught by alias too", () => {
  assert.equal(press(["control", "w"], "close the tab"), true);
  assert.equal(press(["win", "q"], "quit it"), true);
  assert.equal(press(["ctrl", "l"], "close the tab"), false);
});
