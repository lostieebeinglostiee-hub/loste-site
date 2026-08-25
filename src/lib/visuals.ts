const PLACEHOLDER_GRADIENTS = [
  "linear-gradient(135deg,#E8A33D,#7A3B22)",
  "linear-gradient(135deg,#7C8B6E,#22301F)",
  "linear-gradient(135deg,#9A7BC4,#2C2040)",
  "linear-gradient(135deg,#4C8285,#0F2624)",
  "linear-gradient(135deg,#C1503F,#2A1510)",
];

export function gradientFor(seed: string) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) % 997;
  return PLACEHOLDER_GRADIENTS[h % PLACEHOLDER_GRADIENTS.length];
}

export function fmtTime(s: number) {
  if (!isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}
