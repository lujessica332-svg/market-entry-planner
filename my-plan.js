// THE TORONTO PLAN
// A made-up service that connects people who want to sell
// a business with people who want to buy one.
// The CFIB and City of Toronto figures are real. Every other number is an assumption.

const MY_PLAN = {
  brief: {
    company: "Second Shopkeeper",
    product: "A matching service that connects small business owners who want to sell with people who want to buy, and checks the buyers first",
    market: "Toronto",
    why: "Many owners are getting ready to leave. Across Canada, 63% of small business owners plan to go within ten years, only 6% have a formal succession plan, and 47% say finding a buyer or successor is the biggest obstacle (CFIB, October 2026).",
    goal: 100,
    budget: 40000
  },
  size: {
    people: 74560,
    fit: 6.3,
    win: 3,
    spend: 1500,
    source: "Real: Toronto had 74,560 business locations in 2025 (Toronto Employment Survey). That includes branches and large employers, so it runs high. Assumptions: 6.3% selling in a year is the 63% above spread evenly over ten years. The 3% and the $1,500 fee are guesses to test with owners."
  },
  axes: { left: "Low cost", right: "High cost", bottom: "Little help", top: "Lots of help" },
  you: { x: 38, y: 72 },
  rivals: [
    { name: "word of mouth", x: 12, y: 40, weakness: "Free and private, but reaches few buyers and nobody checks them" },
    { name: "online listing sites", x: 26, y: 14, weakness: "Reach many people, but owners sort the serious buyers from the rest" },
    { name: "business brokers", x: 88, y: 88, weakness: "Handle the whole sale, but can cost too much for a very small business" }
  ],
  groups: [
    { name: "owners close to retirement with no one to take over", need: 5, reach: 3, pay: 4 },
    { name: "first-time buyers who want to run a business", need: 4, reach: 4, pay: 2 },
    { name: "owners who want to move on to something new", need: 3, reach: 3, pay: 3 }
  ],
  message: {
    need: "need a buyer they can trust",
    kind: "matching service",
    benefit: "privately introduces them to serious buyers",
    proof: "it checks every buyer's identity and funding before the first meeting"
  },
  channels: [
    { name: "Referrals from accountants and lawyers", share: 45, why: "Owners often ask them first about selling" },
    { name: "Free workshops with local business groups", share: 30, why: "Owners can ask questions in person before they trust a new service" },
    { name: "LinkedIn posts and guides for buyers", share: 25, why: "Sellers will only join if buyers are already there" }
  ],
  steps: [
    { when: "Days 1 to 30", what: "Get legal advice on licensing, then interview 30 owners and 20 buyers", measure: "At least 10 owners say they would pay $1,500" },
    { when: "Days 31 to 60", what: "Sign up 10 accountants or lawyers as partners and run two workshops", measure: "15 owners and 40 checked buyers join" },
    { when: "Days 61 to 90", what: "Make the first introductions, then expand, or stop and rethink", measure: "10 owners meet a serious buyer, at under $400 per paying owner" }
  ],
  risks: [
    { risk: "Ontario may require a licence to help sell businesses for a fee", response: "Ask a lawyer before taking any money, and partner with a registered brokerage if needed" },
    { risk: "Owners join but there are too few buyers", response: "Sign up and check buyers first, starting with one type of business" },
    { risk: "Staff or customers find out about a sale too early", response: "Hide business names until the buyer is checked and signs a confidentiality agreement" }
  ]
};
