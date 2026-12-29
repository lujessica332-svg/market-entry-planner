// THE THINKING
// These functions hold the strategy. None of them touch the screen:
// answers go in, a result comes out. Change a rule here and the planner changes.

// 1. How big is the opportunity?
function marketSize(size) {
  const couldBuy = size.people * (size.fit / 100);
  const couldWin = couldBuy * (size.win / 100);
  return {
    couldBuy: Math.round(couldBuy),
    couldWin: Math.round(couldWin),
    sales: Math.round(couldWin * size.spend)
  };
}

// 2. Which audience comes first? Need counts double, because people
//    who don't need the product won't buy it however easy they are to reach.
function groupScore(group) {
  return group.need * 2 + Number(group.reach) + Number(group.pay);
}
function rankGroups(groups) {
  return [...groups].sort((a, b) => groupScore(b) - groupScore(a));
}

// 3. Which rival sits closest to us on the map?
function closestRival(you, rivals) {
  let closest = null;
  for (const rival of rivals) {
    const gap = Math.hypot(rival.x - you.x, rival.y - you.y);
    if (!closest || gap < closest.gap) closest = { name: rival.name, gap: Math.round(gap) };
  }
  return closest;
}

// 4. The positioning sentence, built from the answers.
function positioning(plan) {
  const top = rankGroups(plan.groups)[0];
  const rival = closestRival(plan.you, plan.rivals);
  const m = plan.message;
  const or = (text, blank) => text || `[${blank}]`;
  return `For ${or(top?.name, "audience")} who ${or(m.need, "need")}, ` +
    `${or(plan.brief.company, "company")} is the ${or(m.kind, "type of product")} that ${or(m.benefit, "benefit")}. ` +
    `Unlike ${or(rival?.name, "closest rival")}, ${or(m.proof, "proof")}.`;
}

// 5. Where is the plan weak? Each rule asks what a tough interviewer would.
function weakSpots(plan) {
  const spots = [];
  const flag = (step, text) => spots.push({ step, text });
  const num = n => Number(n).toLocaleString("en-US");
  const size = marketSize(plan.size);
  const { goal, budget } = plan.brief;

  if (!plan.brief.why) flag("brief", "Say why this market, and why now.");
  if (!size.couldWin) flag("size", "Fill in the market size so the goal can be tested.");
  else if (goal > size.couldWin)
    flag("size", `The goal is ${num(goal)} customers, but your own estimate says you can win ${num(size.couldWin)}.`);
  if (goal > 0 && budget > 0 && plan.size.spend > 0 && budget / goal > plan.size.spend)
    flag("brief", `Winning a customer costs $${num(Math.round(budget / goal))}, more than the $${num(plan.size.spend)} they spend in a year.`);
  if (!plan.size.source) flag("size", "Say where the market numbers come from.");

  const rival = closestRival(plan.you, plan.rivals);
  if (plan.rivals.length < 2) flag("rivals", "Add at least two rivals. Doing nothing counts as one.");
  if (rival && rival.gap < 20) flag("rivals", `You sit almost on top of ${rival.name || "a rival"}. What makes you different?`);

  const ranked = rankGroups(plan.groups);
  if (ranked.length < 2) flag("audience", "Compare at least two audiences before choosing one.");
  else if (groupScore(ranked[0]) === groupScore(ranked[1])) flag("audience", "Your top two audiences are tied. Pick one to go first.");

  if (Object.values(plan.message).some(answer => !answer)) flag("message", "The positioning sentence still has gaps.");

  const share = plan.channels.reduce((sum, c) => sum + Number(c.share), 0);
  if (share !== 100) flag("launch", `The budget split adds up to ${share}%, not 100%.`);
  if (!plan.steps.length || plan.steps.some(s => !s.measure)) flag("launch", "Give every launch step a number that says whether it worked.");
  if (!plan.risks.length) flag("launch", "Name at least one risk and what you would do about it.");
  return spots;
}

// Lets the automatic tests use these functions. Browsers skip this line.
if (typeof module !== "undefined") module.exports = { marketSize, groupScore, rankGroups, closestRival, positioning, weakSpots };
