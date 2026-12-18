import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

test("trilingual page: selector, storage, dictionaries", () => {
  for (const needle of ['"en":', '"pt":', '"es":', "localStorage", "ara1825-lang",
    'data-lang="en"', 'data-lang="pt"', 'data-lang="es"'])
    assert.ok(PAGE.includes(needle), needle);
  for (const key of ["title", "subtitle", "analyze", "demo", "results", "limits"]) {
    const count = PAGE.split('"' + key + '":').length - 1;
    assert.equal(count, 3, key);
  }
});

test("i18n dictionaries share the same keys", () => {
  const m = PAGE.match(/const I18N=(\{.*?\});const DEMO/s);
  assert.ok(m);
  const i18n = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(i18n.en).sort(), Object.keys(i18n.pt).sort());
  assert.deepEqual(Object.keys(i18n.en).sort(), Object.keys(i18n.es).sort());
});

test("readmes exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png"])
      assert.ok(txt.includes(link), f + " missing " + link);
  }
});
