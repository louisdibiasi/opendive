import { test } from "node:test";
import assert from "node:assert/strict";
import { nativeInputSize } from "../src/platform/native";

test("native input uses physical pixels on Windows and points on macOS", () => {
  const display = { size: { width: 1707, height: 960 }, scaleFactor: 1.5 };
  assert.deepEqual(nativeInputSize("win32", display), { width: 2561, height: 1440 });
  assert.deepEqual(nativeInputSize("darwin", { size: { width: 1512, height: 982 }, scaleFactor: 2 }), { width: 1512, height: 982 });
});
