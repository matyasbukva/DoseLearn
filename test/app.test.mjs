// Runs assets/app.js in a minimal DOM stub and checks its predictions against
// the synthetic reference cases computed by R's predict() (model.json).
//   npm test
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("..", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const model = JSON.parse(read("model/model.json"));

function loadApp() {
  const ctx = { window: {}, document: { addEventListener() {} }, console };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(read("model/model.js"), ctx);
  vm.runInContext(read("assets/i18n.js"), ctx);
  vm.runInContext(read("assets/app.js"), ctx);
  return ctx.DoseLearn;
}
const app = loadApp();
const toX = (c) => ({ age: c.age_months, weight: c.weight_kg, sed: c.sedation_days, benzo: c.benzo_mg_kg,
  opioid: c.opioid_mg_kg, clon: c.clonidine_mg_kg, risk: c.risk_category });

test("model.js is generated from model.json", () => {
  const ctx = { window: {} }; vm.createContext(ctx);
  vm.runInContext(read("model/model.js"), ctx);
  assert.deepEqual(JSON.parse(JSON.stringify(ctx.window.DOSELEARN_MODEL)), model);
});

test("PLS predictions match R predict() on synthetic reference cases", () => {
  const cases = model.reference_cases_synthetic;
  assert.ok(cases.length >= 5);
  for (const c of cases) for (const [id, v] of Object.entries(c.pred_raw)) {
    const p = app.predict(id, toX(c));
    assert.ok(Math.abs(p.raw - v) < 1e-9, `${id}: ${p.raw} vs ${v}`);
    assert.ok(Math.abs(p.point - Math.max(0, v)) < 1e-9);
  }
});

test("exploratory AFT medians match R", () => {
  for (const c of model.reference_cases_synthetic) for (const [k, v] of Object.entries(c.aft_median)) {
    assert.ok(Math.abs(app.aftMedian(k, toX(c)) - v) < 1e-9, k);
  }
});

test("80% interval is ordered, non-negative, and uses the heteroscedastic split", () => {
  for (const c of model.reference_cases_synthetic) for (const id of Object.keys(model.models)) {
    const p = app.predict(id, toX(c));
    assert.ok(p.lo >= 0 && p.lo <= p.point && p.point <= p.hi, `${id} ${JSON.stringify(p)}`);
  }
  const h = model.models.total.uncertainty.heteroscedasticity;
  const big = app.predict("total", { age: 48, weight: 16, sed: 10, benzo: 15, opioid: 0.5, clon: 0.3, risk: 3 });
  assert.ok(big.point >= h.split_at_predicted_median_days);
  assert.ok(Math.abs(big.hi - (big.point + h.residual_quantiles_pred_at_or_above_median.q90)) < 1e-9);
});

test("model file holds no patient-level fields", () => {
  const s = JSON.stringify(model).toLowerCase();
  for (const banned of ["patient_id", "\"id\":\"p", "admission_date", "birth"]) assert.ok(!s.includes(banned), banned);
});
