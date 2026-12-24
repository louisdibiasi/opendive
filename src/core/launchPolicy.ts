/**
 * Which launches may run without asking. Windows `start` runs any program on
 * PATH by bare name ("logoff" signs the user out at once), so only web
 * addresses, everyday apps and installed Start Menu shortcuts skip approval.
 */
import * as path from "node:path";

const EVERYDAY_APPS = new Set([
  "brave",
  "browser",
  "calc",
  "calculator",
  "chrome",
  "chromium",
  "explorer",
  "files",
  "firefox",
  "google-chrome",
  "msedge",
  "mspaint",
  "nautilus",
  "notepad",
  "settings",
  "terminal",
  "text editor",
  "texteditor",
]);
const WEB_ADDRESS_RE = /^https?:\/\/|^[\w-]+(\.[\w-]+)+(\/\S*)?$/i;
const PROGRAM_FILE_RE = /^[^/]+\.(exe|msc|msi|cpl|bat|cmd|com|scr|lnk)$/i;

type Env = Record<string, string | undefined>;

/** A .lnk on a local drive that resolves to somewhere inside a real Start Menu folder. */
function isStartMenuShortcut(target: string, env: Env): boolean {
  // Drive-letter paths only: this rejects UNC, device and drive-relative forms.
  if (!/^[a-z]:[\\/]/i.test(target) || !/\.lnk$/i.test(target)) return false;
  const resolved = path.win32.resolve(target).toLowerCase();
  return [env.APPDATA, env.ProgramData].some((base) => {
    if (!base || !/^[a-z]:/i.test(base)) return false;
    const root = path.win32.join(base, "Microsoft", "Windows", "Start Menu", "Programs").toLowerCase();
    return resolved.startsWith(`${root}\\`);
  });
}

export function launchNeedsApproval(
  target: string,
  platform: NodeJS.Platform = process.platform,
  env: Env = process.env,
): boolean {
  if (platform !== "win32") return false;
  const clean = target.trim();
  if (EVERYDAY_APPS.has(clean.toLowerCase())) return false;
  if (isStartMenuShortcut(clean, env)) return false;
  return PROGRAM_FILE_RE.test(clean) || !WEB_ADDRESS_RE.test(clean);
}
