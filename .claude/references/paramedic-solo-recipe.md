# Building a paramedic single-responder topic

> **Superseded (owner, 15 Dec 2026): this theme is now Paramedic First Response.** Read
> `.claude/status/paramedic-first-response.md` and `.claude/references/paramedic-first-response-recipe.md` and follow
> their rules: the paramedic may well travel with the transporting AO/AR crew, there is NO clinical support to request
> (the EOC Clinician for advice on any job), guidelines may overlap, the local hospital may want help with ongoing care
> and retrieval, ICP treatment only on consult, pages open (no sign-in), and do not write "on your own", "single
> responder", "highest clinical level" or "where you add value". The severe asthma and anaphylaxis pages below were
> brought into the theme on 15 Dec 2026 (PR #431). This file is kept for its build history.


For the theme in `.claude/status/paramedic-solo.md` (owner, 15 Dec 2026). Lighter than the AO recipe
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
| Microlearning module | `microlearning/<name>/` | The usual template and flow layout (one tile row, about three quick checks, full quiz). Pitched at paramedic level. A box "Working alone" where it matters: what to do before the AO/AR crew arrives, what to hand to the crew, transport with a volunteer crew. An ICP awareness box (see below). No `ar` block. Add to the module list the owner chooses (open question 1). |
| Intro video | `microlearning/<name>/video-src/` | Yes (owner, 15 Dec 2026), in Mark's voice ("Mark - Natural Conversations", `paramedic_solo` in `voice.json`), NOT Lee. Plan two takes; overrides from the ElevenLabs word timings. Script centred on the key interventions and treatments (what the paramedic does and gives, when to consult). Same pipeline; one take per script, never regenerate without asking. Note the voice in `voice.json`. |
| Walk-through | `modules/<name>-p/` | Student version only (no Facilitator / Student switch). A single paramedic in a regional town (Eyre Peninsula call signs and places), the AO or AR crew arriving for transport, the EOC Clinician by phone. Break points and decision tiles as in the AO walk-throughs; no facilitator notes. Story, people, obs and EOC Clinician lines are DSY-written and labelled. |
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
