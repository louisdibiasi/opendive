import { test } from "node:test";
import assert from "node:assert/strict";
import { approvalText } from "../src/core/approvalText";

test("blank and default-ignorable characters and odd spaces are shown as escapes", () => {
  assert.equal(approvalText("a\u3164b\u2800c\uFE0Fd\u034Fe\u00A0f g\u2003h"), "a\\u{3164}b\\u{2800}c\\u{FE0F}d\\u{34F}e\\u{A0}f g\\u{2003}h");
});
