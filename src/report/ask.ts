import { createInterface } from "node:readline/promises";
import pc from "picocolors";
import type { Messages } from "../i18n/index.js";

export interface Extras {
  pdf: boolean;
  card: boolean;
}

/** "1" → PDF, "2" → card, "3" → both, anything else (Enter) → nothing. Words work too. */
export function parseExtrasAnswer(answer: string): Extras {
  const a = answer.trim().toLowerCase();
  if (a === "1" || a === "pdf") return { pdf: true, card: false };
  if (a === "2" || a === "card" || a === "kart") return { pdf: false, card: true };
  if (a === "3" || a === "both" || a === "ikisi") return { pdf: true, card: true };
  return { pdf: false, card: false };
}

/**
 * Asked once after the result, only in an interactive terminal (the caller checks).
 * Only offers what the user didn't already ask for with --pdf / --card.
 */
export async function askExtras(t: Messages, already: Extras): Promise<Extras> {
  if (already.pdf && already.card) return already;
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    let prompt: string;
    if (!already.pdf && !already.card) {
      prompt = `  ${pc.bold(t.ask.question)}  ${pc.cyan("[1]")} ${t.ask.pdf}  ${pc.cyan("[2]")} ${t.ask.card}  ${pc.cyan("[3]")} ${t.ask.both}  ${pc.dim(`[Enter] ${t.ask.none}`)}\n  › `;
      return parseExtrasAnswer(await rl.question(prompt));
    }
    // One of them was already requested: a simple yes/no for the other.
    const other = already.pdf ? t.ask.card : t.ask.pdf;
    prompt = `  ${pc.bold(t.ask.question)}  ${pc.cyan("[1]")} ${other}  ${pc.dim(`[Enter] ${t.ask.none}`)}\n  › `;
    const yes = (await rl.question(prompt)).trim() === "1";
    return { pdf: already.pdf || (yes && !already.pdf), card: already.card || (yes && !already.card) };
  } finally {
    rl.close();
  }
}
