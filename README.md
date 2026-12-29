# Market entry planner

A small web tool that turns the big questions behind entering a new market into a plan on one page. You answer six sets of questions, and it draws a positioning map, sizes the opportunity, ranks audiences and points out weak spots in the plan.

## Try it

Download the files and open `index.html` in a browser. There is nothing to install. It opens with a made-up company, Pocket Kettle, planning a launch in Chicago.

## The strategy rules

- **Opportunity:** people in the market × % who might buy × % you could win × yearly spend.
- **Audience:** each group is scored on need, reach and ability to pay. Need counts double.
- **Positioning:** the closest rival on the map becomes the one your message has to beat.
- **Weak spots:** the plan is checked for problems such as a goal bigger than the market estimate, customers who cost more than they spend, or numbers with no source.

The rules check whether a plan agrees with itself. They can't tell whether the guesses in it are true.

## How it's organized

| File | What it does |
| --- | --- |
| `example.js` | The data: the example plan and a blank one |
| `thinking.js` | The strategy rules |
| `screen.js` | Draws the page and listens for typing |
| `index.html`, `style.css` | The page and its look |
| `thinking.test.js` | Tests for the rules. Run `node --test` |

Built with Claude Code. All companies and figures in the example are fictional, apart from Chicago's approximate population.
