// One Emoji for the Market Today: writes exactly one emoji to /output/entry.txt.
// The pick: a white flag. On 2026-12-05 the crypto market capitulated
// (BTC -12.5% in 24h, -27% in a week, Fear & Greed at 9), and after a
// week of bleeding the market today is not fighting back, it surrendered.
import { mkdirSync, writeFileSync } from "node:fs";

const emoji = "🏳️";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", emoji, "utf8");
