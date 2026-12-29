// THE DATA
// A plan is just a set of labelled answers. Everything else reads from here.
// The company, its rivals and its numbers are made up.

const EXAMPLE = {
  brief: {
    company: "Pocket Kettle",
    product: "single-cup loose-leaf tea that brews in one minute",
    market: "Chicago",
    why: "Two Canadian cities are already profitable, and online orders from Chicago are growing without any advertising.",
    goal: 4000,
    budget: 40000
  },
  size: {
    people: 2700000,
    fit: 12,
    win: 1,
    spend: 60,
    source: "City population is about 2.7 million. The 12% is a guess, so survey 100 office workers before spending."
  },
  axes: { left: "Cheap", right: "Premium", bottom: "Slow to make", top: "Quick to make" },
  you: { x: 58, y: 80 },
  rivals: [
    { name: "Big Leaf teabags", x: 14, y: 70, weakness: "Quick and cheap, but people describe it as dusty" },
    { name: "Steep Street", x: 80, y: 22, weakness: "Lovely tea, but needs a pot and five minutes" },
    { name: "Café takeaway", x: 90, y: 42, weakness: "Costs the most and means leaving your desk" }
  ],
  groups: [
    { name: "office workers cutting back on coffee", need: 5, reach: 4, pay: 4 },
    { name: "students in shared housing", need: 3, reach: 5, pay: 2 },
    { name: "tea hobbyists", need: 2, reach: 3, pay: 5 }
  ],
  message: {
    need: "want a proper cup of tea without leaving their desk",
    kind: "loose-leaf tea",
    benefit: "is ready in one minute",
    proof: "every cup is brewed from whole leaves"
  },
  channels: [
    { name: "Office sampling days", share: 45, why: "The one-minute claim has to be seen" },
    { name: "Partnerships with co-working spaces", share: 35, why: "Many office workers in one place" },
    { name: "LinkedIn and Instagram posts", share: 20, why: "Reminds people after they have tasted it" }
  ],
  steps: [
    { when: "Days 1 to 30", what: "Survey 100 office workers and test two prices", measure: "At least 40 say they would buy" },
    { when: "Days 31 to 60", what: "Run sampling days in five offices", measure: "15% of tasters order" },
    { when: "Days 61 to 90", what: "Expand to 20 offices, or stop and rethink", measure: "Cost per customer stays under $15" }
  ],
  risks: [
    { risk: "Big Leaf launches its own quick loose-leaf cup", response: "Sign co-working partners to one-year deals early" }
  ]
};

const BLANK = {
  brief: { company: "", product: "", market: "", why: "", goal: "", budget: "" },
  size: { people: "", fit: "", win: "", spend: "", source: "" },
  axes: { left: "Cheap", right: "Premium", bottom: "Basic", top: "Full service" },
  you: { x: 50, y: 50 },
  rivals: [],
  groups: [],
  message: { need: "", kind: "", benefit: "", proof: "" },
  channels: [],
  steps: [],
  risks: []
};
