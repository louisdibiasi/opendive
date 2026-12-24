/** How user and model supplied paths are resolved, shared by the approval text and the backend. */
import * as os from "node:os";
import * as path from "node:path";

export function resolveUserPath(input: string, home: string = os.homedir()): string {
  const trimmed = input.trim();
  if (trimmed === "~") return home;
  if (trimmed.startsWith("~/") || (process.platform === "win32" && trimmed.startsWith("~\\"))) return path.join(home, trimmed.slice(2));
  return path.isAbsolute(trimmed) ? path.normalize(trimmed) : path.resolve(home, trimmed);
}
