import test from "node:test";
import assert from "node:assert/strict";
import { estimateCommission } from "../lib/commission.ts";

function estimate(orders, average = "3500", shipping = "250", success = 80) {
  return estimateCommission(orders, average, shipping, success, 0.05);
}
test("only merchandise on completed orders contributes to the estimate", () => {
  for (const [args, commission] of [
    [["300"], 42000],
    [["300", "3,500", "2,500"], 42000],
    [["0"], 0],
    [["300", "3500", "0", 0], 0],
    [["1,000", "12.50", "0", 100], 625],
  ]) {
    const result = estimate(...args);
    assert.equal(result.valid, true);
    assert.equal(result.commission, commission);
  }
});
test("malformed, negative and out-of-range amounts prevent an estimate", () => {
  for (const args of [
    ["-3"],
    ["1,000,001"],
    ["20.5"],
    ["3abc"],
    ["12", "1.2.3"],
    [""],
    ["2", "-5"],
    ["2", "3", "100001"],
    ["1,00"],
    ["12", "10,000,001"],
  ]) {
    assert.equal(estimate(...args).valid, false, args.join(" / "));
  }
});
