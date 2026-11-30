# Prompts used

Everything here is either a prompt the page sends to an agent, or a prompt run in ChatGPT to capture a real answer for the demo.

## 1. Connect prompts (what the buttons send)

| Agent | Prompt |
|---|---|
| ChatGPT, Cursor, Codex, Claude Code | `Connect to Wix (install the Wix plugin if I don't have it) and show me what you can do for my business. Then ask me what to start with.` |
| Claude, Muse | `Connect to Wix (install the Wix connector if I don't have it) and show me what you can do for my business. Then ask me what to start with.` |
| Gemini, Grok, Copilot (copied to the clipboard) | `Connect to Wix and show me what you can do for my business. Then ask me what to start with.` |

"Plugin" or "connector" follows the word each agent uses, as in `ai-integrations.v3.launch.ts` of the AI Integrations page.

### Launch links

| Agent | Desktop app (tried first) | Web |
|---|---|---|
| ChatGPT | `codex://new?prompt=<prompt>` | `https://chatgpt.com/?q=<prompt>` |
| Claude | `claude://claude.ai/new?q=<prompt>` | `https://claude.ai/new?q=<prompt>` |
| Claude Code | `claude://code/new?q=<prompt>` | `https://code.claude.com/docs/en/desktop-quickstart` |
| Cursor | `cursor://anysphere.cursor-deeplink/prompt?text=<prompt>` | `https://cursor.com/link/prompt?text=<prompt>` |
| Codex | `codex://new?prompt=<prompt>` | `https://chatgpt.com/codex` (prompt on the clipboard) |
| Muse | none | `https://muse.ai/?prompt=<prompt>` |
| Gemini | none | `https://gemini.google.com/app` (prompt copied) |
| Grok | none | `https://grok.com/` (prompt copied) |
| Copilot | none | `https://m365.cloud.microsoft/chat` (prompt copied) |

The page encodes prompts with `encodeURIComponent`. If the app does not take over within 1.5 seconds (window blur or tab hidden), the web link opens.

## 2. Use-case card prompts

Each card sends: `Connect to Wix (install the Wix plugin if I don't have it) and open my site.` followed by a blank line and the task. ("connector" instead of "plugin" for Claude.)

| Card | Task |
|---|---|
| Create a site | `Build me a website for my business. Ask me a few questions first.` |
| Sell more | `Add a 20% sale on my best-selling products and show me the plan before you apply it.` |
| Fill your calendar | `Show me this week's bookings and tell me where I have open slots.` |
| Write and publish | `Write a blog post for my business and save it as a draft for me to review.` |
| Know what's working | `How did my site do over the last 30 days? Give me the key numbers and the 3 things I should do next.` |
| Get found | `Check my pages for search problems and suggest fixes. Ask before changing anything.` |

## 3. Prompts run in ChatGPT to capture real answers

Run in ChatGPT (Chrome, Wix plugin already connected) on the Wix demo site `fe251621-d12b-4704-9c30-332b5fc15cd7` (named "Ramat Gan Artisan Bakery"). The layout and wording of the answers in the demo follow what ChatGPT returned. The numbers, product names and bookings in the demo are example data.

1. **Analytics.** `On my Wix site fe251621-d12b-4704-9c30-332b5fc15cd7: how did my site do over the last 30 days? Give me the key numbers and the 3 things I should do next. Keep it short.`
   ChatGPT returned a stats card, a traffic chart, a "Bottom line" and three next steps with buttons. The site had 2 visitors, so the demo uses example numbers.
2. **Store, three turns.**
   - `On the same site, add 3 products to my store: a leather tote bag for $89, a canvas weekender bag for $120, and a card holder for $35. Write a short description for each. Show me what you plan to add first and ask before you create anything.` Answer: a product preview card with "Approve & add all 3 products", and "Nothing has been created yet."
   - Approve button (sent as): `Approve and create all three proposed products on my Wix site fe251621-d12b-4704-9c30-332b5fc15cd7 with the listed prices and descriptions.` Answer: "Wix Stores is not installed", with an install button.
   - Install button (sent as): `Install Wix Stores on site fe251621-d12b-4704-9c30-332b5fc15cd7 and create all three previously approved products with their prices and descriptions.` Each step needed an "Allow ChatGPT to use Wix?" approval. Result: "Wix Stores successfully installed", then 3/3 products created, all out of stock, no photos.
   The demo swaps the leather bags for bakery products (cinnamon babka $14, country sourdough loaf $9, weekend pastry box $32).
3. **Bookings.** `On my Wix site fe251621-d12b-4704-9c30-332b5fc15cd7: set up my site so people can book a 30-minute bakery tasting for $15. Show me the plan first and ask before you create anything.`
   Answer: a proposed "Bakery Tasting Experience" service card at $15, a change table, and two issues it found (free plan, timezone set to New York). Not approved. The demo shows a weekly bookings view with example data instead, with no install step.
4. **Blog.** `On my Wix site fe251621-d12b-4704-9c30-332b5fc15cd7: write a blog post about how to tell when sourdough is ready to bake. Show me the draft first and ask before you publish anything.` Answer: a draft post, blog settings, "Approve & publish", "Save as unpublished draft", "Request changes". Nothing published.
5. **Plan.** `On my Wix site fe251621-d12b-4704-9c30-332b5fc15cd7: what are the 5 most useful things you can do for my business this week? Look at my site first. Keep it short and practical.` Answer: five prioritised actions with buttons. No changes.
6. **Announcement.** `On my Wix site fe251621-d12b-4704-9c30-332b5fc15cd7: I'm running a weekend special, free coffee with any pastry box. Draft a short announcement for my customers. Show me the draft and ask before you send or publish anything.` Answer: a draft plus "Email campaign / Website banner / Social media post". Nothing sent.
7. **Site creation** (from a screen recording of ChatGPT, not run by the build session): `@Wix create a site for my bakery, we sell high end sourdough bread and croissants. We also sell coffee and cold brew.` Flow: "Thinking", "I'll use Wix to set up a premium bakery website, with an editorial design focused on the bread, pastries and coffee.", permission prompt, "Creating Premium Bakery Website", "Uploading Files to Wix Media Manager", then "Published on Wix: Your bakery website, Flour & Fold" and a site preview. The hero and card photos in `photos/` are cropped from that recording.

One run (an audit prompt about AI agent readiness) was garbled because ChatGPT's composer held an old draft that merged with the typed text. It stopped at a permission prompt and was not used.
