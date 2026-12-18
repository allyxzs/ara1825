// grafico.ts — deterministic SVG chart of the demo (risk per segment).
import { analyze, DEMO } from "./core.ts";

export function chartSvg(): string {
  const res = analyze(DEMO);
  const max = Math.max(...res.rows.map((r) => r.risk));
  const parts: string[] = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 480">',
    '<rect width="920" height="480" fill="#0a1220"/>',
    '<text x="46" y="44" font-family="sans-serif" font-size="26" font-weight="bold" fill="#eef6ff">ARA 1825 — Risk index per segment</text>',
    '<line x1="46" y1="400" x2="880" y2="400" stroke="#ffffff" stroke-opacity=".35"/>',
  ];
  res.rows.forEach((r, i) => {
    const x = 70 + i * 200;
    const h = (r.risk / max) * 320;
    const y = 400 - h;
    parts.push('<rect x="' + x + '" y="' + y.toFixed(1) + '" width="120" height="' + h.toFixed(1) + '" rx="10" fill="#2dd4bf"/>');
    parts.push('<text x="' + (x + 60) + '" y="' + (y - 10).toFixed(1) + '" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#eef6ff">' + r.risk + "</text>");
    parts.push('<text x="' + (x + 60) + '" y="430" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#b9d2ea">' + r.name + "</text>");
  });
  parts.push("</svg>");
  return parts.join("\n") + "\n";
}
