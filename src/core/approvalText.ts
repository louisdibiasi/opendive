/**
 * Text shown in approval prompts. Nothing is ever cut (the card scrolls), and
 * control, bidi, blank and invisible characters become visible escapes so they cannot
 * reorder or hide what the user is approving.
 */
const UNPRINTABLE_RE = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}\u2800]|(?! )\p{Zs}/gu;

export function approvalText(value: string): string {
  return value.replace(UNPRINTABLE_RE, (ch) => `\\u{${ch.codePointAt(0)!.toString(16).toUpperCase()}}`);
}
