import { test } from "node:test";
import assert from "node:assert/strict";
import { launchNeedsApproval } from "../src/core/launchPolicy";

const env = { APPDATA: "C:\\Users\\Me\\AppData\\Roaming", ProgramData: "C:\\ProgramData" };
const tail = "Microsoft\\Windows\\Start Menu\\Programs";
const needs = (target: string) => launchNeedsApproval(target, "win32", env);

test("shortcuts inside the real Start Menu folders launch directly", () => {
  for (const target of [`${env.APPDATA}\\${tail}\\Paint.lnk`, `c:\\programdata\\${tail.toLowerCase()}\\Tools\\A.LNK`]) {
    assert.equal(needs(target), false, target);
  }
});

test("look-alike Start Menu paths still need approval", () => {
  for (const target of [
    `\\\\evil\\share\\${tail}\\x.lnk`,
    `//evil/share/${tail.replace(/\\/g, "/")}/x.lnk`,
    `\\\\?\\C:\\ProgramData\\${tail}\\x.lnk`,
    `C:\\Users\\Me\\Downloads\\${tail}\\x.lnk`,
    `C:\\ProgramData\\${tail}\\..\\..\\..\\..\\..\\Temp\\x.lnk`,
    `C:\\ProgramData\\${tail} Evil\\x.lnk`,
    `\\ProgramData\\${tail}\\x.lnk`,
    `D:\\ProgramData\\${tail}\\x.lnk`,
  ]) {
    assert.equal(needs(target), true, target);
  }
});
