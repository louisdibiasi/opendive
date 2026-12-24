/**
 * Which launches may run without asking. Windows `start` runs any program on
 * PATH by bare name ("logoff" signs the user out at once), so only web
 * addresses, everyday apps and installed Start Menu shortcuts skip approval.
 */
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
const START_MENU_SHORTCUT_RE = /\\microsoft\\windows\\start menu\\programs\\.+\.lnk$/i;

export function launchNeedsApproval(target: string, platform: NodeJS.Platform = process.platform): boolean {
  if (platform !== "win32") return false;
  const clean = target.trim();
  if (EVERYDAY_APPS.has(clean.toLowerCase())) return false;
  if (START_MENU_SHORTCUT_RE.test(clean) && !clean.includes("..")) return false;
  return PROGRAM_FILE_RE.test(clean) || !WEB_ADDRESS_RE.test(clean);
}
