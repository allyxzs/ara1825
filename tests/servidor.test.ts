import { test } from "node:test";
import assert from "node:assert/strict";
import { createAppServer } from "../src/servidor.ts";
import { DEMO } from "../src/core.ts";

test("health, demo and plan API", async () => {
  const server = createAppServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const base = "http://127.0.0.1:" + (typeof addr === "object" && addr ? addr.port : 0);
  try {
    const health = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(health, { ok: true, agente: "ara1825", porta: 18250 });
    const demo = await (await fetch(base + "/api/demo")).json();
    assert.equal(demo.agent, "ara1825");
    const plan = await (await fetch(base + "/api/plan", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify(DEMO),
    })).json();
    assert.equal(plan.verdict, "no_go");
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes("ara1825-lang"));
  } finally {
    server.close();
  }
});
