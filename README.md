# MCP marketing page mock

A mock of a marketing page for the Wix MCP, written for people who use AI assistants like ChatGPT, Claude and Gemini, not for developers. It shows what they can do with Wix inside the assistant they already use, and lets them connect it from the page.

This is a design and copy exploration, not a shipped page. It is meant to be read, borrowed from and rewritten.

![Hero](screenshots/01-hero.png)

## Look at it
Open `index.html` in a browser (double-click it). It is one self-contained file and works offline except for the web fonts. The demo in the middle plays by itself; click a request to jump to it. The full page is also in [`screenshots/02-full-page.png`](screenshots/02-full-page.png).

## The idea
- **One message:** Wix is connected to the AI you already use, so you can run your business by asking in plain words.
- **No jargon:** the page never says MCP, API, plugin setup or code. Visitors see results, not tools.
- **Every agent, not just two:** the headline, the logo strip and the final banner show all the assistants Wix works with. The two big buttons (ChatGPT and Claude) are the quick start, like the Wix Headless page.
- **Proof, not promises:** the demo replays what a real assistant did on a real Wix site, so visitors see the actual answer shape.

## The page, top to bottom
| Section | What it does | Why it is there |
|---|---|---|
| **Hero** | Headline "Run your business from [agent]" cycles through every assistant. Connect ChatGPT and Connect Claude buttons. | Says in one line that Wix lives inside the assistants people already use. |
| **Logo strip** | Running strip of all agents. Every logo is clickable and opens that agent with the connect request, desktop app first, web if there is no app. | Shows how wide the list is and makes connecting one click for any agent. |
| **Demo** | A chat that plays seven real requests: create a site, analytics, store, bookings, blog, plan, announcement. Rotates by itself, stops when you click. | The "what can I do" answer, shown instead of explained. |
| **Ask for anything** | Six use-case cards. Each opens the chosen agent (ChatGPT or Claude) with a ready request. | Gives hesitant visitors a first thing to try. |
| **Getting started** | Three steps, then three reassurances (you stay in charge, it is your real site, any agent). | Removes the "is this hard or risky" worry. |
| **Final banner** | Running banner of all agents, each clickable, under "Wix is ready wherever you are." | Last chance to connect. |

| Hero | Demo: create a site |
|---|---|
| ![](screenshots/01-hero.png) | ![](screenshots/03-demo-site-creation.png) |

| Demo: analytics | Demo: store |
|---|---|
| ![](screenshots/04-demo-analytics.png) | ![](screenshots/05-demo-store.png) |

| Demo: bookings | Final banner |
|---|---|
| ![](screenshots/06-demo-bookings.png) | ![](screenshots/07-final-banner.png) |

## Pieces you can take
Everything is in [`src.html`](src.html) (one file: styles, markup and script). Search for the name in the last column.

| Piece | What it is | Look for |
|---|---|---|
| Rotating-agent headline | The agent name and logo swap every 2 seconds inside the headline. | `.rot`, `rotAgents` |
| Running logo strip / banner | Endless scrolling row of clickable logos, pauses on hover, stops for people who prefer reduced motion. | `.marquee`, `.track`, `pill()` |
| One-click connect | Opens an agent's desktop app with a prefilled request, falls back to the web. Per-agent links are in [PROMPTS.md](PROMPTS.md). | `launchAgent()`, `AGENTS` |
| Chat demo frame | A ChatGPT-style conversation that plays scenarios, scrolls slowly on its own and rotates. | `SCEN`, `addTurn()`, `autoScroll()` |
| Site-creation scene | The request types out, the reply streams, status lines shimmer, then a scaled preview of the new site scrolls inside the chat. | `createRun()`, `sitePreview()` |
| Answer cards | The building blocks of the answers: stat grid, traffic chart, product list, booking slots, next-step rows, draft post. | `.stats`, `chartSVG`, `.prods`, `.days`, `.nexts`, `.post` |
| Use-case cards | Six cards with an icon, one line and a "Try in ChatGPT / Claude" link. | `CARDS` |
| Steps and reassurances | Three steps and three trust statements. | `.steps`, `.trust` |

Copy for every section is collected in [COPY.md](COPY.md) so you can rewrite the words without opening the code.

## What is real and what is example
- **Real:** the shape and wording of the assistant answers, the connect requests, the app and web links, and the site-creation flow. They come from real ChatGPT sessions on a Wix demo site ([PROMPTS.md](PROMPTS.md) lists every prompt).
- **Example:** every number (visitors, sales, bookings), product name, price, customer name and booking in the demo. The demo site had almost no data, so these were invented to look like a business in use. The page says "Business data is example data".
- **Photos:** the site preview uses images from a site ChatGPT created for the demo (a bakery called Flour & Fold). They are stock photos from that run.

## Before you reuse it
- Agent names and logos belong to their owners. Check brand rules before publishing with them.
- The page makes no claims about price, free plans or speed, on purpose, because none were verified.
- The "opens the desktop app first" behavior needs a real page; some embeds block app links.
- Gemini, Grok and Copilot take no prefilled link, so their logos copy the request and open the assistant.
- Light theme only.

## Change it
Edit `src.html`, then run `node build.js` (Node 18 or newer, no packages). It writes `index.html` (the standalone page) and `dist/artifact.html` (same page without the document wrapper).

## Files
| Path | What it is |
|---|---|
| `index.html` | The built page. Open this. |
| `src.html` | The source. Edit this. |
| `build.js` | Builds `index.html` from `src.html`, the logos, photos and Wix wordmark. |
| `COPY.md` | All page copy in one place. |
| `PROMPTS.md` | Every prompt: connect requests, launch links, card prompts, the ChatGPT runs behind the demo. |
| `screenshots/` | Pictures of the page and each demo scene. |
| `logos.json`, `photos/`, `assets/` | Inputs the build inlines. |
