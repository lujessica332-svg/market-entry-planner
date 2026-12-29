// THE SCREEN
// Draws the questions and the plan, and listens for typing.
{
  const $ = id => document.getElementById(id);
  const copyOf = data => JSON.parse(JSON.stringify(data));
  const num = n => Number(n || 0).toLocaleString("en-US");
  // Typed text is always shown as text, never run as code.
  const safe = t => String(t ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  const STEPS = [["brief", "Brief"], ["size", "Market size"], ["rivals", "Rivals"],
    ["audience", "Audience"], ["message", "Message"], ["launch", "Launch"]];
  // What a new empty row looks like in each list.
  const NEW_ROW = {
    rivals: { name: "", x: 50, y: 50, weakness: "" },
    groups: { name: "", need: 3, reach: 3, pay: 3 },
    channels: { name: "", share: 0, why: "" },
    steps: { when: "", what: "", measure: "" },
    risks: { risk: "", response: "" }
  };

  // The new name makes the Toronto plan open first, not a plan saved by the older version.
  const SAVED_AS = "market-entry-plan-2";
  let plan = copyOf(MY_PLAN);
  let before = null; // the plan as it was, for Undo

  // ---- Building blocks. "path" says which answer a box belongs to, like "brief.company".
  const find = path => path.split(".").reduce((part, key) => part[key], plan);
  const id = path => path.replaceAll(".", "-");
  const box = (path, label, hint = "") => `<label for="${id(path)}">${label}${hint && `<small>${hint}</small>`}
    <textarea id="${id(path)}" data-path="${path}" rows="1">${safe(find(path))}</textarea></label>`;
  const number = (path, label, hint = "") => `<label for="${id(path)}">${label}${hint && `<small>${hint}</small>`}
    <input type="number" min="0" step="any" inputmode="decimal" id="${id(path)}" data-path="${path}" value="${safe(find(path))}"></label>`;
  const slider = (path, label, min, max) => `<label for="${id(path)}"><span>${label} <output>${safe(find(path))}</output></span>
    <input type="range" min="${min}" max="${max}" id="${id(path)}" data-path="${path}" value="${safe(find(path))}"></label>`;
  const list = (name, thing, row) => plan[name].map((_, i) => `<fieldset>${row(`${name}.${i}`)}
    <button data-remove="${name}.${i}" aria-label="Remove ${thing} ${i + 1}">Remove</button></fieldset>`).join("") +
    `<button class="add" data-add="${name}">Add ${thing}</button>`;

  // ---- The six sets of questions.
  const FORMS = {
    brief: () => `<h2>What are you launching, and where?</h2>
      ${box("brief.company", "Company")}
      ${box("brief.product", "What it sells", "In plain words, as you'd tell a friend")}
      ${box("brief.market", "Target market", "A place or a type of customer")}
      ${box("brief.why", "Why this market, and why now?")}
      <div class="pair">${number("brief.goal", "Customers wanted in year one")}${number("brief.budget", "Launch budget ($)")}</div>`,
    size: () => `<h2>How big is the opportunity?</h2>
      ${number("size.people", "People in the market")}
      <div class="pair">${number("size.fit", "% who might buy")}${number("size.win", "% of those you could win in year one")}</div>
      ${number("size.spend", "What one customer spends in a year ($)")}
      ${box("size.source", "Where do these numbers come from?", "Say which ones are guesses")}`,
    rivals: () => `<h2>Who else could they choose?</h2>
      <p>Name the two things customers care about most, then place everyone on the map.</p>
      <div class="pair">${box("axes.left", "Left end")}${box("axes.right", "Right end")}${box("axes.bottom", "Bottom end")}${box("axes.top", "Top end")}</div>
      <fieldset class="you"><legend>You</legend>${slider("you.x", "Left to right", 0, 100)}${slider("you.y", "Bottom to top", 0, 100)}</fieldset>
      ${list("rivals", "rival", p => box(`${p}.name`, "Rival") + slider(`${p}.x`, "Left to right", 0, 100) +
        slider(`${p}.y`, "Bottom to top", 0, 100) + box(`${p}.weakness`, "Where they fall short"))}`,
    audience: () => `<h2>Who do you win first?</h2>
      <p>Score each group from 1 to 5. Need counts double.</p>
      ${list("groups", "audience", p => box(`${p}.name`, "Audience") + slider(`${p}.need`, "How much they need it", 1, 5) +
        slider(`${p}.reach`, "How easy they are to reach", 1, 5) + slider(`${p}.pay`, "How able they are to pay", 1, 5))}`,
    message: () => `<h2>What should they remember?</h2>
      <p>These four answers finish the positioning sentence.</p>
      ${box("message.need", "Your audience are people who…")}
      ${box("message.kind", "You are the…", "The type of product")}
      ${box("message.benefit", "…that…", "The one benefit that matters most")}
      ${box("message.proof", "Unlike the closest rival…", "The proof")}`,
    launch: () => `<h2>How do you launch it?</h2>
      <h3>Where the budget goes</h3>
      ${list("channels", "channel", p => box(`${p}.name`, "Channel") + number(`${p}.share`, "% of budget") + box(`${p}.why`, "Why this one?"))}
      <h3>The first 90 days</h3>
      ${list("steps", "step", p => box(`${p}.when`, "When") + box(`${p}.what`, "What happens") + box(`${p}.measure`, "How you'll know it worked"))}
      <h3>What could go wrong</h3>
      ${list("risks", "risk", p => box(`${p}.risk`, "Risk") + box(`${p}.response`, "What you'd do"))}`
  };

  const currentStep = () => FORMS[location.hash.slice(1)] ? location.hash.slice(1) : "brief";

  function drawForm() {
    const step = currentStep();
    const at = STEPS.findIndex(s => s[0] === step);
    $("steps").innerHTML = STEPS.map(([key, name]) =>
      `<a href="#${key}"${key === step ? ' aria-current="step"' : ""}>${name}</a>`).join("");
    const next = STEPS[at + 1];
    $("form").innerHTML = FORMS[step]() + (next ? `<a class="next" href="#${next[0]}">Next: ${next[1]}</a>` : "") +
      `<button id="jump">See the plan so far</button>`;
  }

  const dot = (x, y, name, mine) => `<i class="${mine ? "mine" : ""}${x > 60 ? " flip" : ""}"
    style="left:${Number(x)}%;bottom:${Number(y)}%"><b>${safe(name)}</b></i>`;

  function drawPlan() {
    const { brief, axes, you } = plan;
    const size = marketSize(plan.size);
    const spots = weakSpots(plan);
    const ranked = rankGroups(plan.groups);
    $("plan").innerHTML = `
      <h2>${safe(brief.company || "Your company")} into ${safe(brief.market || "a new market")}</h2>
      <p class="say">${safe(positioning(plan))}</p>
      <figure>
        <figcaption>${safe(axes.top)}</figcaption>
        <div class="map">${plan.rivals.map(r => dot(r.x, r.y, r.name || "Rival")).join("")}${dot(you.x, you.y, brief.company || "You", true)}</div>
        <figcaption class="ends"><span>${safe(axes.left)}</span><span>${safe(axes.bottom)}</span><span>${safe(axes.right)}</span></figcaption>
      </figure>
      <div class="spots"><h3>${spots.length ? `${spots.length} weak ${spots.length === 1 ? "spot" : "spots"} to fix` : "No weak spots found"}</h3>
        ${spots.length ? `<ul>${spots.map(s => `<li><a href="#${s.step}">${safe(s.text)}</a></li>`).join("")}</ul>`
          : "<p>The checks can't tell whether your answers are true. Test your guesses with real customers.</p>"}</div>
      <dl><div><dt>People who might buy</dt><dd>${num(size.couldBuy)}</dd></div>
        <div><dt>Customers you could win</dt><dd>${num(size.couldWin)}</dd></div>
        <div><dt>Year-one sales</dt><dd>$${num(size.sales)}</dd></div></dl>
      ${ranked.length ? `<h3>Audiences, best first</h3><ol>${ranked.map(g => `<li>${safe(g.name || "Unnamed audience")}
        <span class="bar"><s style="width:${groupScore(g) * 5}%"></s></span> ${groupScore(g)} out of 20</li>`).join("")}</ol>` : ""}
      ${plan.channels.length ? `<h3>Budget</h3><ul class="plain">${plan.channels.map(c => `<li><strong>$${num(Math.round(brief.budget * c.share / 100))}</strong>
        ${safe(c.name)}</li>`).join("")}</ul>` : ""}
      ${plan.steps.length ? `<h3>First 90 days</h3><ul class="plain">${plan.steps.map(s => `<li><strong>${safe(s.when)}</strong>
        ${safe(s.what)}<br><small>Success: ${safe(s.measure || "not set")}</small></li>`).join("")}</ul>` : ""}
      ${plan.risks.length ? `<h3>Risks</h3><ul class="plain">${plan.risks.map(r => `<li>${safe(r.risk)}<br><small>Response: ${safe(r.response || "not set")}</small></li>`).join("")}</ul>` : ""}
      <button id="copy">Copy the plan as text</button>`;
  }

  // ---- The plan as plain text, for pasting into a doc or a deck.
  function planText() {
    const { brief, size: s } = plan, size = marketSize(s);
    const lines = (title, rows) => rows.length ? `\n${title}\n${rows.map(r => `- ${r}`).join("\n")}\n` : "";
    return `${brief.company} into ${brief.market}\n\n${brief.product}\n\n${positioning(plan)}\n` +
      lines("Why this market", [brief.why]) +
      lines("Market size", [`${num(size.couldBuy)} people might buy`, `${num(size.couldWin)} customers in year one`, `$${num(size.sales)} in year-one sales`, `Goal: ${num(brief.goal)} customers on a $${num(brief.budget)} budget`, `Source: ${s.source}`]) +
      lines("Rivals", plan.rivals.map(r => `${r.name}: ${r.weakness}`)) +
      lines("Audiences, best first", rankGroups(plan.groups).map(g => `${g.name} (${groupScore(g)}/20)`)) +
      lines("Budget", plan.channels.map(c => `${c.share}% ${c.name}: ${c.why}`)) +
      lines("First 90 days", plan.steps.map(x => `${x.when}: ${x.what}. Success: ${x.measure}`)) +
      lines("Risks", plan.risks.map(r => `${r.risk}. Response: ${r.response}`)) +
      lines("Still to fix", weakSpots(plan).map(w => w.text));
  }

  // ---- Saving, in this browser only.
  const save = () => { try { localStorage.setItem(SAVED_AS, JSON.stringify(plan)); } catch {} };
  const drawAll = () => { drawForm(); drawPlan(); save(); };
  function replacePlan(next) {
    before = plan;
    plan = copyOf(next);
    $("undo").hidden = false;
    drawAll();
  }

  // ---- Listening.
  document.addEventListener("input", e => {
    const path = e.target.dataset.path;
    if (!path) return;
    const keys = path.split("."), last = keys.pop();
    keys.reduce((part, key) => part[key], plan)[last] = e.target.value;
    const shown = e.target.parentElement.querySelector("output");
    if (shown) shown.textContent = e.target.value;
    drawPlan(); // only the plan, so the box you're typing in keeps its cursor
    save();
  });
  document.addEventListener("click", async e => {
    const button = e.target.closest("button");
    if (!button) return;
    const { add, remove } = button.dataset;
    if (add) {
      plan[add].push({ ...NEW_ROW[add] });
      drawAll();
      $(`${add}-${plan[add].length - 1}-${Object.keys(NEW_ROW[add])[0]}`).focus();
    }
    if (remove) {
      const [name, i] = remove.split(".");
      const next = copyOf(plan);
      next[name].splice(i, 1);
      replacePlan(next);
    }
    if (button.id === "blank") { replacePlan(BLANK); location.hash = "brief"; }
    if (button.id === "mine") replacePlan(MY_PLAN);
    if (button.id === "example") replacePlan(EXAMPLE);
    if (button.id === "undo") { plan = before; button.hidden = true; drawAll(); }
    if (button.id === "jump") $("plan").scrollIntoView();
    if (button.id === "copy") {
      try { await navigator.clipboard.writeText(planText()); button.textContent = "Copied"; }
      catch { button.textContent = "Your browser blocked copying"; }
    }
  });
  addEventListener("hashchange", () => { drawForm(); $("steps").scrollIntoView(); });

  // ---- Starting up: use the saved plan if there is one, otherwise the Toronto plan.
  function start(kept) {
    try { plan = kept?.[SAVED_AS] || JSON.parse(localStorage.getItem(SAVED_AS)) || plan; } catch {}
    drawAll();
  }
  const hot = window.claude?.hot; // only exists when the page is hosted on claude.ai
  hot?.snapshot?.(() => ({ [SAVED_AS]: plan }));
  if (hot?.ready) hot.ready(start); else start();
}
