# Microlearning modules

Each module is a page built from the same template, so every module looks and works the same.
You only write the content.

```
microlearning/
  index.html             hub: one tile per group (AO, Paramedic, RN)
  ao/, paramedic/, rn/   group landing pages, each listing its modules (rn/ uses the navy theme)
  modules.js             MODULE_LISTS: the module folders shown on each group page
  shared/module.css      look (sits on top of /training/theme.css)
  shared/module.js       builds a module page from window.MODULE
  shared/landing.js      builds the hub and the group pages (configured by window.LANDING in each index.html)
  stroke/, envenomation/, hypoglycaemia/
                         one module each = index.html + content.js (+ intro.mp4 and video-src/ if it has a video)
  tools/video/           align.py, render.js and make.sh: build a narrated intro video from the narration audio;
                         voice.json says which ElevenLabs voice narrates (change it there)
.claude/skills/build-microlearning-module/   the saved instructions for building a module with Claude
```

## Adding a module

1. Copy `stroke/` to `microlearning/<name>/`.
2. Edit `index.html`: change the `<title>` only.
3. Rewrite `content.js` from the protocol text. Stick to what the protocol says.
4. Add `"<name>"` to the right group in `MODULE_LISTS` in `microlearning/modules.js` (`ao`, `paramedic` or `rn`) so it appears on that group page (`/microlearning/ao/` etc.) and is counted on the hub tile.
5. Open `/microlearning/<name>/` to check it. Nothing links to modules from the hub; share the link.

In a Claude Code session, ask for "a new microlearning module for <protocol>" with the protocol PDF attached:
the `build-microlearning-module` skill holds the rules and steps (including the video).

## Two ways to lay a module out

**Shorthand keys** (stroke): every section is optional except the introduction, in this fixed order.

| Key | Section |
| --- | --- |
| `session` | Facilitator guide for team-led sessions (collapsed, at the top) |
| `video`, `intro` | Introduction: video, then short paragraphs |
| `keyPoints` | Boxes of bullet points or numbered steps (`tone: "warn"` or `"no"` to colour) |
| `tool` | Decision aid: `fields` (`number`, `yesno` or `choice` with `options`; add `optional: true` to allow a blank), an `evaluate(values)` function, optional `scenarios` that fill the form |
| `reference`, `links` | Tables or lists, plus links out (for example the SAAS Clinical app) |
| `quiz` | Questions with `options`, `answer` (index) and a `why` line shown after answering |
| `practical` | Optional hands-on activity: equipment, steps, what good looks like |
| `furtherVideo`, `podcast`, `furtherLinks` | Optional further learning: an extra video (`{src, title, note}`), an audio file or episode link, and links |
| `next` | Optional card at the end pointing to the next module in a set: `{ href, title, eyebrow, text }` (used by the Team Leader modules) |

**Panels and blocks** (envenomation): set `panels` to your own ordered list. Each panel is
`{ title, open?, optional?, chip?, blocks: [...] }`, and a block is one of:

| Block | Shows |
| --- | --- |
| `{ text }` / `{ paragraphs }` | Paragraphs |
| `{ video: {src, title, poster} }` / `{ audio: {src} }` | Embedded media (YouTube embed URL, `.mp4` or `.mp3` file, or `link`) |
| `{ box: {title, text, items, steps, tone, video, note} }` / `{ boxes: [...] }` | Highlighted boxes |
| `{ checklist: {title, intro, items: [{t, text}]} }` | Tick-off list for practising a procedure |
| `{ chooser: {label, options, data} }` | Pick-one selector that shows boxes for the choice |
| `{ table: {title, text, table: {head, rows}, items} }` | Reference table or list |
| `{ tool: {...} }` | The same decision aid as above |
| `{ quiz: {intro, questions} }` | Quiz |
| `{ steps }`, `{ links }`, `{ note }` | Numbered steps, link buttons, small print |

Both support `protocol: { code, name, version, exported, also: [{code, name, version}] }` (shown in the header
and footer) and `footerNotes: [...]`.

Media slots take `src`: a YouTube embed URL, or an `.mp4` / `.mp3` file placed in the module folder. While
`draft: true`, empty slots show a "coming soon" box with your `notes`. Set `draft: false` before sharing and
empty slots are left out.

## Rules of thumb

- Take the content from the current protocol only, and record its code, version and export date in `protocol`.
- Prefer linking to the SAAS Clinical app over rebuilding a calculator. Only build a tool when the protocol itself is
  a decision pathway (like the stroke eligibility checker), and test `evaluate()` against every scenario.
- Do not copy protocol content you were not given (for example, the ROSIER items are not in CPP-016-AO, so the stroke
  module does not list them).
- Scenarios, practical activities and video outlines written by Claude are examples: label them and have them checked.


## Flow layout (all modules)

Every module sets `flow: true`. Sections are open and fade in as you scroll; the reference tables, practical and
further learning stay as toggles (`collapsed: true` on a panel; the shorthand keys do this for you).

Keep it light, as the user asked (14 Oct 2026):

- **Tiles: at most one row per module**, for a short sequence such as device or procedure steps. Mark a key-points box
  with `tiles: true`, or use `{ tiles: { title, numbered, items: [{ title, text }] } }` in `panels`. Never for criteria
  or doses that must all be seen at once.
- **Quick checks: about three single cards per module**, each straight after the part it tests. Add `check: { q, a }`
  to a key-points box or to `tool`, or use `{ cards: { quick: true, items: [{ q, a }] } }` in `panels`. One card each.
  The Knowledge check quiz stays at the end.

The fade-in works on small pieces (paragraphs, boxes, quiz and checker questions), so it continues down the whole page.

The header logo is `shared/dsy-logo.png`, the hub logo recoloured to the app green.

## Caching: bump the version tag

The site caches scripts and styles for about 4 hours (pages for 10 minutes), so phones can run an old `module.js`
with a new page. Every `index.html` under `/microlearning/` loads its CSS and JS with `?v=<tag>` (and the landing page
sets `window.ASSET_VERSION` for the content.js files it loads). **Whenever you change `shared/`, `training/theme.css`
or a module's `content.js`, run `node .claude/tools/stamp.js`**: it puts one new tag on every page of the site.
Do not edit tags by hand. New modules copy the current tag.

## Walk-through scenarios and related links

A scenario page (for example `/modules/asthma-ao/`) uses the same template: an `index.html` that loads
`/training/theme.css`, `/microlearning/shared/module.css`, its own `content.js`, `shared/related.js` and `shared/module.js`.
Set `scenario: true` for the Facilitator / Student switch at the top (the link keeps `?mode=student`). Blocks:

- `{ breakpoint: { title, type, prompts: [], expected: [], teaching: [], teachingNote, realJob,
  decisions: [{ q, options: [], answer, why }], cards: [{ q, a }] } }`. Facilitator view: prompts, expected
  reasoning and teaching points. Student view: the prompts as "Think about", then the decision tiles and flash cards.
  The real-job translation shows in both.
- Every scenario page has a **Print or save as PDF** button under the Facilitator / Student switch. It prints the
  version shown: all toggles open, no videos, buttons or flash cards, decision tiles as tick boxes (print styles at the end
  of `module.css`). The customiser's preview pages get it too.
- `{ decision: {...} }` on its own, and `only: "student"` or `only: "facilitator"` on any block.
- Self-directed walk-throughs (paramedic single responder): `studentOnly: true` drops the switch and shows the student
  view only; each break point gets a **Compare your thinking** button showing `expected` and `teaching`
  (`expectedTitle` names that box). First used on `/modules/severe-asthma-p/`. Leave out `expected` and `teaching` for no button; `studentOnlyNote` replaces the line under the title
  (the Paramedic First Response walk-throughs, `/modules/stroke-p/` and others, use both).

- Alternative endings: give a panel or block `ending: "a"` ("b", "c"...). With `?ending=b` in the link only that
  ending shows; without it all show. A `links` block can point at one with `href: "?ending=b"` (`"?ending="` for all):
  the link keeps the page, mode and scope. First used on `/modules/cardiac-arrest-ao/`.

`shared/related.js` maps a protocol code to every module and scenario built on it. Each page shows the others under
"Built on the same protocol" (by `protocol.code`, plus any codes in `relatedCodes`). **Add a line there whenever a
module or scenario is built or converted**, and add the `related.js` script tag to its `index.html`.

## Navy theme (nursing modules)

Modules for nursing staff use a navy colour theme instead of the green: add
`<link rel="stylesheet" href="../shared/theme-navy.css?v=...">` after `module.css` in `index.html`, set
`<meta name="theme-color" content="#1c3c6e">`, and set `logo: "dsy-logo-navy.png"` in `content.js`. `disclaimer`
in `content.js` replaces the footer's EOC Clinician line with wording for the audience. For the intro video, use a
navy background in `video-src/scene.html` (see `sepsis-nursing/video-src/scene.html`).

## Ambulance Responder (AR) version

Give a module (or walk-through) an `ar` object and it gets an **Officer (AO) / Responder (AR)** switch under the
headline (kept in the link as `?scope=ar`; the Facilitator / Student choice is kept too). In the AR version:

- every key in `ar` replaces the same key (for example `subtitle`, `protocol`, `intro`, `keyPoints`, `session`);
- anywhere in the content, an item with `scope: "ao"` or `scope: "ar"` shows only in that version (quiz questions,
  reference tables, links, steps, scenarios); in a list of strings use `{ text: "...", scope: "ao" }`;
- a checker's `evaluate()` can read `window.MODULE_SCOPE` (`"ao"` or `"ar"`) to follow the AR pathway;
- `videoNote: { title, text, tone }` shows a box under the intro video (use it to say what the AO video says that
  ARs don't do, instead of re-narrating);
- the "two rules in every protocol" box (request clinical support; consult the EOC Clinician before transport,
  CPP-025-AR) is added to the first section automatically (`arRules: false` turns it off);
- set `relatedCodes` to the AO code so the "Built on the same protocol" links still show; they carry `?scope=ar`.
  A related.js line can give `arHref` for the AR page (for example the AR PCR job `#job=ronAR`), and `arTitle` / `arText`
  for the card's wording in the AR version.
- the word swaps in `ar.replace` skip items marked `scope: "ar"`: write those in AR terms (they may name the AO protocol
  on purpose, e.g. "ibuprofen is in the AO protocol (CPP-013-AO)").

The AR vs AO differences for every protocol are in `.claude/references/ar-vs-ao-protocols.md`. Pilot: hypoglycaemia.
