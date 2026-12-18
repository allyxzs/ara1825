// core.ts — ARA 1825 Kayak Trip Planner domain core (zero dependencies).
export interface Segment {
  name: string; distance_km: number; flow_m3s: number;
  class_level: number; portages: number;
}
export interface PlanInput { skill_level: number; base_speed_kmh: number; segments: Segment[] }
export interface Metric { key: string; value: number; unit: string }
export interface Row {
  name: string; distance_km: number; class_level: number; flow_m3s: number;
  hours: number; risk: number; status: string;
}
export interface Result {
  agent: string; verdict: string; metrics: Metric[]; warnings: string[]; rows: Row[];
  safety: string[];
}
export class PlanError extends Error {}

export const DEMO: PlanInput = {
  skill_level: 2, base_speed_kmh: 4.0,
  segments: [
    { name: "Ponte Velha", distance_km: 6, flow_m3s: 22, class_level: 1, portages: 0 },
    { name: "Correderas do Moinho", distance_km: 4.5, flow_m3s: 38, class_level: 2, portages: 1 },
    { name: "Cânion Estreito", distance_km: 3, flow_m3s: 85, class_level: 4, portages: 2 },
    { name: "Remanso Final", distance_km: 5, flow_m3s: 30, class_level: 1, portages: 0 },
  ],
};

const round2 = (v: number): number => Math.round(v * 100) / 100;

function num(obj: Record<string, unknown>, key: string): number {
  const v = Number(obj[key]);
  if (!Number.isFinite(v)) throw new PlanError("missing or invalid number: " + key);
  return v;
}

/** Difficulty of a segment: class plus a flow bonus. */
export function difficulty(seg: Segment): number {
  return seg.class_level + (seg.flow_m3s > 80 ? 1 : seg.flow_m3s > 40 ? 0.5 : 0);
}

/** Risk index: class weight + flow pressure + portage load. */
export function riskIndex(seg: Segment): number {
  return round2(seg.class_level * 2 + seg.flow_m3s / 25 + seg.portages);
}

export function analyze(input: unknown): Result {
  if (typeof input !== "object" || input === null) throw new PlanError("input must be a JSON object");
  const data = input as Record<string, unknown>;
  const skill = num(data, "skill_level");
  const baseSpeed = num(data, "base_speed_kmh");
  if (skill < 1 || skill > 5) throw new PlanError("skill_level must be 1..5");
  if (baseSpeed <= 0) throw new PlanError("base_speed_kmh must be positive");
  if (!Array.isArray(data.segments) || data.segments.length === 0)
    throw new PlanError("segments must be a non-empty list");
  const warnings: string[] = [];
  const warn = (c: string) => { if (!warnings.includes(c)) warnings.push(c); };
  const rows: Row[] = [];
  let totalKm = 0, totalHours = 0, maxClass = 0, portages = 0, riskSum = 0;
  for (const raw of data.segments as Record<string, unknown>[]) {
    const seg: Segment = {
      name: String(raw.name ?? "?"), distance_km: num(raw, "distance_km"),
      flow_m3s: num(raw, "flow_m3s"), class_level: num(raw, "class_level"),
      portages: num(raw, "portages"),
    };
    if (seg.distance_km <= 0 || seg.flow_m3s < 0 || seg.portages < 0 ||
        seg.class_level < 1 || seg.class_level > 5)
      throw new PlanError("segment values out of range: " + seg.name);
    const speed = Math.max(1, baseSpeed * (1 - 0.08 * (seg.class_level - 1)));
    const hours = seg.distance_km / speed + seg.portages * 0.25;
    const risk = riskIndex(seg);
    let status = "ok";
    if (difficulty(seg) > skill + 0.5) { status = "above_skill"; warn("w_above_skill"); }
    if (seg.flow_m3s > 80) { warn("w_high_flow"); if (status === "ok") status = "caution"; }
    totalKm += seg.distance_km; totalHours += hours;
    maxClass = Math.max(maxClass, seg.class_level);
    portages += seg.portages; riskSum += risk;
    rows.push({ name: seg.name, distance_km: seg.distance_km, class_level: seg.class_level,
      flow_m3s: seg.flow_m3s, hours: round2(hours), risk, status });
  }
  if (portages >= 3) warn("w_many_portages");
  const verdict = warnings.includes("w_above_skill") ? "no_go" : warnings.length ? "caution" : "go";
  const safety = ["PFD for everyone", "helmet on class II+", "throw bag", "spare paddle",
    "dry bag with phone + first aid", "tell someone your take-out time"];
  return {
    agent: "ara1825", verdict, warnings, rows, safety,
    metrics: [
      { key: "total_km", value: round2(totalKm), unit: "km" },
      { key: "total_hours", value: round2(totalHours), unit: "h" },
      { key: "max_class", value: maxClass, unit: "" },
      { key: "portages", value: portages, unit: "" },
      { key: "risk_index", value: round2(riskSum / rows.length), unit: "" },
    ],
  };
}
