# Market entry planner

A small web tool that turns the big questions behind entering a new market into a plan on one page. You answer six sets of questions, and it draws a positioning map, sizes the opportunity, ranks audiences and points out weak spots in the plan.

## Try it

**[Open the planner](https://lujessica332-svg.github.io/market-entry-planner/)** on a phone or computer. There is nothing to install. You can also download the files and open `index.html` in a browser. It opens with a plan for Second Shopkeeper, a made-up service that matches people selling a small business in Toronto with people who want to buy one. A second example, Pocket Kettle, plans a tea launch in Chicago.

## The strategy rules

- **Opportunity:** people in the market × % who might buy × % you could win × yearly spend.
- **Audience:** each group is scored on need, reach and ability to pay. Need counts double.
- **Positioning:** the closest rival on the map becomes the one your message has to beat.
- **Weak spots:** the plan is checked for problems such as a goal bigger than the market estimate, customers who cost more than they spend, or numbers with no source.

The rules check whether a plan agrees with itself. They can't tell whether the guesses in it are true.

## How it's organized

| File | What it does |
| --- | --- |
| `my-plan.js` | The data: the Toronto plan |
| `example.js` | More data: the tea example and a blank plan |
| `thinking.js` | The strategy rules |
| `screen.js` | Draws the page and listens for typing |
| `index.html`, `style.css` | The page and its look |
| `thinking.test.js` | Tests for the rules. Run `node --test` |

Built with Claude Code. Both companies are fictional. In the Toronto plan, the CFIB survey results and the City of Toronto count of business locations are real, and the other numbers are assumptions. In the tea example, only Chicago's approximate population is real.
