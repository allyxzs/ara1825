// main.ts — CLI of ARA 1825 Kayak Trip Planner.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyze, DEMO, PlanError } from "./core.ts";
import type { Result } from "./core.ts";
import { chartSvg } from "./grafico.ts";
import { serve, PORT, VERSION } from "./servidor.ts";

const TITLES: Record<string, string> = {
  en: "ARA 1825 — Kayak Trip Planner (demo, 2026-12-18)",
  pt: "ARA 1825 — Planejador de Descida de Caiaque (demo, 2026-12-18)",
  es: "ARA 1825 — Planificador de Ruta en Kayak (demo, 2026-12-18)",
};

function show(res: Result, lang: string): void {
  console.log(TITLES[lang] ?? TITLES.en);
  for (const r of res.rows)
    console.log("- " + r.name + " · " + r.distance_km + " km · class " + r.class_level +
      " · flow " + r.flow_m3s + " m3/s · " + r.hours + " h · risk " + r.risk + " · " + r.status);
  console.log(res.metrics.map((m) => m.key + "=" + m.value + m.unit).join(" · "));
  console.log("verdict=" + res.verdict + " warnings=" + (res.warnings.join(",") || "none"));
  console.log("safety: " + res.safety.join("; "));
}

export function main(argv: string[]): number {
  const args = [...argv];
  let lang = "en";
  const li = args.indexOf("--lang");
  if (li >= 0 && TITLES[args[li + 1]]) { lang = args[li + 1]; args.splice(li, 2); }
  const [cmd, ...rest] = args;
  try {
    if (cmd === "--version" || cmd === "version") console.log("ara1825 " + VERSION);
    else if (cmd === undefined || cmd === "demo") show(analyze(DEMO), lang);
    else if (cmd === "plan") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new PlanError("usage: ara1825 plan exemplo/rio.json");
      show(analyze(JSON.parse(readFileSync(file, "utf-8"))), lang);
    } else if (cmd === "grafico") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, chartSvg()); console.log("wrote " + file); }
      else process.stdout.write(chartSvg());
    } else if (cmd === "serve") serve(PORT);
    else {
      console.error("commands: demo | plan <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]");
      return 2;
    }
    return 0;
  } catch (e) {
    console.error("error: " + (e instanceof Error ? e.message : String(e)));
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
