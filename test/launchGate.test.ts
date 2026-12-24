import { test } from "node:test";
import assert from "node:assert/strict";
import { launchNeedsApproval } from "../src/core/launchPolicy";
import { assessRisk } from "../src/core/policy";
import { assessSystemRisk } from "../src/core/systemTools";

test("Windows programs that are not known apps need approval before launch", () => {
  for (const target of ["logoff", "shutdown", "Shutdown.exe", "rundll32", "cmd /c x", "powershell", "diskpart", "C:\\Temp\\x.lnk"]) {
    assert.equal(launchNeedsApproval(target, "win32"), true, target);
  }
});

test("web addresses, everyday apps and Start Menu shortcuts launch directly", () => {
  const shortcut = "C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs\\Paint.lnk";
  for (const target of ["https://example.com", "github.com/x", "chrome", "Notepad", "calculator", "files", shortcut]) {
    assert.equal(launchNeedsApproval(target, "win32", { ProgramData: "C:\\ProgramData" }), false, target);
  }
  assert.equal(launchNeedsApproval("shutdown", "linux"), false);
});

test("both launch paths ask before running logoff on Windows", { skip: process.platform !== "win32" }, () => {
  assert.equal(assessSystemRisk({ op: "launch_app", target: "logoff" }).confirm, true);
  assert.equal(assessRisk({ type: "launch", target: "logoff" }, "tidy up", []).risky, true);
  assert.equal(assessRisk({ type: "launch", target: "chrome" }, "tidy up", []).risky, false);
});
