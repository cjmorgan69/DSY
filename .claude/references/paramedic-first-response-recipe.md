# Building a Paramedic First Response topic

For the theme in `.claude/status/paramedic-first-response.md` (owner, 15 Dec 2026). Lighter than the AO recipe
(`new-topic-recipe.md`): no facilitator version, no MDT job, no PCR case card, no AR version, no stations or deck
unless the owner asks.

## 1. Sources (before writing anything)

- The paramedic guideline `<Title> - P.pdf`, read in full with its version and review date. Say plainly if the review
  date has passed or the PDF is missing.
- The matching ICP guideline `<Title> - ICP.pdf` where one exists: for the ICP awareness box only.
- Doses from the SAAS app dose table in `main.*.js` (`scope.p`, `scope.icp`: "Y" or "Consult"). Name the source of
  every dose.
- The CPPROs and checklists (CTL) the guideline relies on.
- The owner's standing rules in CLAUDE.md. Resus Room podcast: only an episode found in the RSS feed.

## 2. The parts

| Part | Where | Notes |
|---|---|---|
| Microlearning module | `microlearning/<name>/` | The usual template and flow layout (one tile row, about three quick checks, full quiz). Pitched at paramedic level. A box "Where the paramedic adds value" and a box "In the regions: Paramedic First Response" (no clinical support: where the guideline says request it, say there is none; the EOC Clinician for advice on any job; travelling with the crew; before the crew arrives; guidelines overlap, so use each one the patient needs; the local hospital may want help with ongoing care and retrieval after handover). The key treatments with doses (guideline or SAAS app table, source named). A refresher, not background (owner). An ICP awareness box (see below). No `ar` block. Add to the module list the owner chooses (open question 1). |
| Intro video | `microlearning/<name>/video-src/` | Yes (owner, 15 Dec 2026), in Mark - Natural Conversations (`paramedic_first_response` in `voice.json`), NOT Lee. Same green as the AO videos (owner): start from `stroke-p/video-src/scene.html`. Raise Mark's narration about 6.5 dB with a limiter (see `voice.json`). Script centred on the key interventions and treatments (what the paramedic does and gives, when to consult). Same pipeline; one take per script, never regenerate without asking. Note the voice in `voice.json`. |
| Walk-through | `modules/<name>-p/` | Student version only: `studentOnly: true` with `scenario: true` (no Facilitator / Student switch; `check.js` then asks only for a related.js line). Start from `modules/stroke-p/`. A first-response paramedic in a regional town (Eyre Peninsula call signs and places), the AO or AR crew arriving for transport with the paramedic travelling with them, no clinical support, the EOC Clinician by phone for advice, other guidelines where the patient needs them, and (where it fits) helping the local hospital with ongoing care and retrieval after handover. Break points and decision tiles as in the AO walk-throughs; no facilitator notes. Story, people, obs and EOC Clinician lines are DSY-written and labelled. |
| Wiring | `microlearning/shared/related.js` (the P code) and the module list | `hub/topics.js` only if the owner wants these topics on the main page. Run `node .claude/tools/check.js`. |
| Lessons | Supabase `public.lessons` after the merge | Only if the owner says yes (open question 4). |

## 3. The ICP awareness box

- Title like "Intensive care paramedic scope (awareness)".
- What the ICP guideline adds, in a few lines, with its code and version.
- Always the line: treatment beyond paramedic scope happens only on consult with the EOC Clinician or a SAAS Medical
  Officer. Never show ICP medicines or procedures as something the paramedic does alone.

## 4. Checks before the PR

- `node --check` the content files; test any checker's `evaluate()` on every scenario and at the exact limits.
- `node .claude/tools/stamp.js`, `git add -A`, then `node .claude/tools/check.js`.
- Playwright at 390 px: no errors, no sideways scroll, no facilitator controls on the walk-through.
- List everything DSY-wrote (story, quiz, EOC Clinician lines, practicals) for the owner to review.

## Wording (owner, 15 Dec 2026)

Do not use "highest clinical level" or "where you add value" (or "your value is") on the pages or in the videos.
Use "Your role on this job" for the regional box title, and "the key parts are" in the walk-through's real-job line.
The rule itself (the paramedic is the highest clinical level, no clinical support) still shapes the content.
