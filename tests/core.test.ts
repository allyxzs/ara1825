import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, DEMO, difficulty, riskIndex, PlanError } from "../src/core.ts";
import { chartSvg } from "../src/grafico.ts";

test("demo verdict and totals", () => {
  const r = analyze(structuredClone(DEMO));
  assert.equal(r.agent, "ara1825");
  assert.equal(r.verdict, "no_go");
  const m = Object.fromEntries(r.metrics.map((x) => [x.key, x.value]));
  assert.equal(m.total_km, 18.5);
  assert.equal(m.max_class, 4);
  assert.equal(m.portages, 3);
  assert.ok(r.warnings.includes("w_above_skill"));
  assert.ok(r.safety.length >= 5);
});

test("skilled paddler clears the demo", () => {
  const input = structuredClone(DEMO);
  input.skill_level = 5;
  assert.notEqual(analyze(input).verdict, "no_go");
});

test("difficulty and risk helpers", () => {
  assert.equal(difficulty({ name: "x", distance_km: 1, flow_m3s: 90, class_level: 3, portages: 0 }), 4);
  assert.equal(riskIndex({ name: "x", distance_km: 1, flow_m3s: 25, class_level: 2, portages: 1 }), 6);
});

test("errors", () => {
  assert.throws(() => analyze({}), PlanError);
  assert.throws(() => analyze(null), PlanError);
  const bad = structuredClone(DEMO);
  bad.segments[0].class_level = 9;
  assert.throws(() => analyze(bad), PlanError);
});

test("chart deterministic", () => {
  assert.equal(chartSvg(), chartSvg());
  assert.ok(chartSvg().includes("ARA 1825"));
});

test("example file", () => {
  const data = JSON.parse(readFileSync(new URL("../exemplo/rio.json", import.meta.url), "utf-8"));
  assert.equal(analyze(data).rows.length, 4);
});
