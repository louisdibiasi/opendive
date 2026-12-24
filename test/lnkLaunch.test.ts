import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { nativeLaunchCommand } from "../src/platform/native";

const skip = process.platform !== "win32" && "Windows shortcuts";

test("a shortcut path is never parsed by cmd.exe", { skip }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "opendive-lnk-"));
  for (const name of ["a&whoami.lnk", "with space, comma & more.lnk"]) {
    const link = path.join(dir, name);
    const marker = path.join(dir, `${name}.ran`);
    // A minimized (never focused) shortcut that only writes a marker file.
    const make = [
      `$s = (New-Object -ComObject WScript.Shell).CreateShortcut('${path.join(dir, "tmp.lnk")}')`,
      "$s.TargetPath = $env:ComSpec",
      `$s.Arguments = '/c echo ok > "${marker}"'`,
      "$s.WindowStyle = 7",
      "$s.Save()",
    ].join("; ");
    execFileSync("powershell.exe", ["-NoProfile", "-Command", make]);
    fs.renameSync(path.join(dir, "tmp.lnk"), link);

    const { bin, args } = nativeLaunchCommand("win32", link);
    assert.notEqual(bin, "cmd");
    spawn(bin, args, { stdio: "ignore", detached: true, windowsHide: true }).unref();
    for (let i = 0; i < 100 && !fs.existsSync(marker); i += 1) await new Promise((r) => setTimeout(r, 100));
    assert.ok(fs.existsSync(marker), `${name} did not launch`);
  }
  await new Promise((r) => setTimeout(r, 300));
  fs.rmSync(dir, { recursive: true, force: true });
});
