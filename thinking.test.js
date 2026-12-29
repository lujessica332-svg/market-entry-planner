// Checks the strategy rules. Run with: node --test
const test = require("node:test");
const assert = require("node:assert");
const t = require("./thinking.js");
const { EXAMPLE, BLANK } = new Function(
  require("node:fs").readFileSync(__dirname + "/example.js", "utf8") + ";return{EXAMPLE,BLANK}")();
const MY_PLAN = new Function(
  require("node:fs").readFileSync(__dirname + "/my-plan.js", "utf8") + ";return MY_PLAN")();
const example = () => structuredClone(EXAMPLE);

test("market size multiplies through", () => {
  assert.deepEqual(t.marketSize(EXAMPLE.size), { couldBuy: 324000, couldWin: 3240, sales: 194400 });
});
test("need counts double, also when sliders give text", () => {
  assert.equal(t.groupScore({ need: "5", reach: "4", pay: "4" }), 18);
});
test("finds the closest rival", () => {
  assert.equal(t.closestRival(EXAMPLE.you, EXAMPLE.rivals).name, "Big Leaf teabags");
});
test("the example has one weak spot, and lowering the goal fixes it", () => {
  const plan = example();
  assert.equal(t.weakSpots(plan).length, 1);
  plan.brief.goal = "3000";
  assert.equal(t.weakSpots(plan).length, 0);
});
test("flags customers who cost more than they spend", () => {
  const plan = example();
  plan.brief.goal = 500;
  assert.match(t.weakSpots(plan)[0].text, /\$80, more than the \$60/);
});
test("flags a budget that doesn't reach 100%", () => {
  const plan = example();
  plan.channels.pop();
  assert.ok(t.weakSpots(plan).some(spot => spot.text.includes("80%")));
});
test("a blank plan doesn't break", () => {
  assert.ok(t.weakSpots(BLANK).length > 5);
  assert.match(t.positioning(BLANK), /\[company\]/);
});
test("the Toronto plan adds up and has no weak spots", () => {
  assert.deepEqual(t.marketSize(MY_PLAN.size), { couldBuy: 4697, couldWin: 141, sales: 211378 });
  assert.deepEqual(t.weakSpots(MY_PLAN), []);
  assert.equal(t.closestRival(MY_PLAN.you, MY_PLAN.rivals).name, "word of mouth");
});
