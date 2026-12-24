import { test } from "node:test";
import assert from "node:assert/strict";
import { requiresConfirmation } from "../src/core/policy";

const typed = (text: string) => requiresConfirmation({ type: "type", text }, "tidy up the terminal", []);

test("destructive commands are caught anywhere in the typed line", () => {
  for (const text of ["cd /tmp && rm -rf x", "ls; sudo reboot", "echo hi\nrm -rf ~", "true || mkfs.ext4 /dev/sda1", "echo $(rm -rf .)"]) {
    assert.equal(typed(text), true, text);
  }
});

test("destructive Windows commands are caught", () => {
  for (const text of [
    "del /s /q C:\\Users\\me",
    "rmdir /s /q build",
    "rd /q /s build",
    "format D: /q",
    "Remove-Item -Recurse -Force C:\\data",
    "cd x & diskpart",
    "reg delete HKCU\\Software\\X /f",
    "vssadmin delete shadows /all",
    "Restart-Computer",
    "taskkill /im code.exe /f",
  ]) {
    assert.equal(typed(text), true, text);
  }
});

test("ordinary text stays ungated", () => {
  for (const text of ["echo hello", "please reformat the table", "the delimiter is /s here", "dir /s", "information: none"]) {
    assert.equal(typed(text), false, text);
  }
});
