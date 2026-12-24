/** Text shown in approval prompts: never silently cut, and the end is always kept. */
const HEAD_CHARS = 260;
const TAIL_CHARS = 140;

export function approvalText(value: string): string {
  const clean = value.trim().replace(/\r\n?|\n/g, " ⏎ ").replace(/\s+/g, " ");
  if (clean.length <= HEAD_CHARS + TAIL_CHARS) return clean;
  const hidden = clean.length - HEAD_CHARS - TAIL_CHARS;
  return `${clean.slice(0, HEAD_CHARS)} [... ${hidden} characters hidden ...] ${clean.slice(-TAIL_CHARS)}`;
}
