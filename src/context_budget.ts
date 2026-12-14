export interface ThreadTurn {
  role: "system" | "user" | "assistant" | "tool";
  tokens: number;
  pinned?: boolean;
}

export function trimThreadToBudget(turns: ThreadTurn[], limit = 1_000_000): ThreadTurn[] {
  const pinned = turns.filter((t) => t.role === "system" || t.pinned);
  const used = pinned.reduce((acc, t) => acc + t.tokens, 0);
  let remaining = Math.max(0, limit - used);
  const tail: ThreadTurn[] = [];
  for (let i = turns.length - 1; i >= 0; i--) {
    const t = turns[i];
    if (t.role === "system" || t.pinned) continue;
    if (t.tokens <= remaining) {
      tail.unshift(t);
      remaining -= t.tokens;
    }
  }
  return [...pinned, ...tail];
}
