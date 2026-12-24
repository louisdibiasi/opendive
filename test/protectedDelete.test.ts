import { test } from "node:test";
import assert from "node:assert/strict";
import { parseSystemCall } from "../src/core/systemTools";

const allowed = (path: string, home: string) => parseSystemCall({ op: "delete_path", path }, { home }).ok;

test("delete_path refuses home and system folders however they are spelled", () => {
  for (const path of [".", "..", "~/..", "~/Documents/..", "./", "/home/tester/../tester", "/home//tester", "//usr", "/etc/."]) {
    assert.equal(allowed(path, "/home/tester"), false, path);
  }
});

test("delete_path refuses Windows drive, system and profile folders", () => {
  for (const path of ["C:\\", "D:", "C:\\Windows", "C:\\Users", "C:\\Users\\Me\\", "c:/users/me", "C:\\Program Files", "~\\"]) {
    assert.equal(allowed(path, "C:\\Users\\Me"), false, path);
  }
});

test("ordinary files and subfolders can still be deleted", () => {
  for (const path of ["notes.txt", "~/Downloads/old.zip", "/home/tester/project/build", "../tester/project"]) {
    assert.equal(allowed(path, "/home/tester"), true, path);
  }
  assert.equal(allowed("C:\\Users\\Me\\Downloads\\old.zip", "C:\\Users\\Me"), true);
});
