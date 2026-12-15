# DSY Training: notes for Claude

DSY Training (dsytraining.com, GitHub Pages from `main` of `cjmorgan69/DSY`) builds training for volunteer
Ambulance Officers (AOs) of SA Ambulance Service (SAAS) on the Eyre Peninsula, plus rural ED and GP clinic material.
The owner is the lead instructor. They usually work from an iPhone (Claude app), so they cannot see permission
settings or play files you leave in the container: send files with the file tool and keep explanations short.

## What lives where

- `/index.html` - the main page (since 17 Oct 2026): two doors, Learn on your own (`/hub/learn/`) and Run a session
  (`/hub/run/`), over one topic list `hub/topics.js`. The old dark Clinical Training Hub is at `/classic/`; `/hub/`
  forwards to `/`. `/ao/index.html` lists the AO walk-through scenarios in `/modules/<name>/`.
- `/microlearning/` - hub with AO, Paramedic and RN tiles; group pages `/microlearning/ao/`, `/paramedic/`, `/rn/`
  (navy theme for RN) list the modules from `MODULE_LISTS` in `modules.js`. The microlearning modules use one template for all. Read `microlearning/README.md` (content keys,
  flow layout, scenario pages, related links, cache tag) before changing anything there.
- `/microlearning/shared/` - `module.js`, `module.css`, `landing.js`, `related.js` (pages on the same protocol link to
  each other), `dsy-logo.png`. `/training/theme.css` is the shared colour and type theme.
- `/microlearning/tools/video/` - the narrated intro-video pipeline (`make.sh`, `align.py`, `render.js`, `voice.json`).
- `/modules/` - walk-through scenarios. 24 are rebuilt (16 converted plus the new refusal, seizures, amputation, overdose, cardiac arrest, not-starting-CPR, children's cardiac arrest, pregnancy and birth, and newborn care ones; 2 Dec 2026) on the microlearning template with facilitator and student
  versions (their `index.html` loads `microlearning/shared/module.js`); the rest are the old standalone style.
- `/scenarios/` - trial scenario customiser: pick a walk-through and change its local details (names, places, times).
  Templates are in Supabase `public.scenarios`. Read `scenarios/README.md`. 24 templates (every rebuilt walk-through except spinal), all published (6 Dec 2026).
- `/training/` - the training-session app (Supabase). `/teams/`, `/region/` - team and region pages. A session can
  have several lessons (`sessions.lesson_ids`, in order; a trigger keeps `lesson_id` = the first one).
- `/userguides/` - user guides: home, Team Leaders (`leaders/`, source for the dashboard's Ask DSY helper), rosters, MDT.
- `/vehicle-check/` - the crew's ambulance check (FRM-384, Mercedes VS30) with a stock-to-order list (Supabase).
- `/.claude/tools/` - `stamp.js` (cache tag) and `check.js` (site check). `/.claude/status/` - notes per area.

## Owner's monthly vehicle log

Not part of the website. When the owner pastes a month of travel rows, pastes an "End of month" message from the Travel
Diary, or asks for a month's vehicle log / log book sheets ("print November's log book sheets": read that month's trips from the
Travel Diary page, URL in the README), read `.claude/vehicle-log/README.md`, run
`make.js` and send the PDF (serials run on; update the README).

## Skills

- `build-microlearning-module` - build or update a microlearning module from a SAAS protocol.
- `convert-walkthrough-scenario` - check an old `/modules/` walk-through against its protocol and rebuild it on the
  template with facilitator and student versions.

## How the owner likes to work

- **Protocol only.** Every clinical statement comes from the SAAS protocol, table or procedure (CPPRO). Anything
  written by Claude (scenarios, quiz, flash cards, practicals, EOC Clinician replies in a story) is labelled and the
  owner is asked to review it. Say plainly when a document's review date has passed or the documents disagree.
- **List clinical changes before making them** when correcting existing content, so the owner can approve them.
- **Light layout.** Flow layout on every module. At most one swipe-tile row and about three single quick-check cards
  per module. Keep the full quiz. Do not add more tiles or cards without asking.
- **Narration.** Lee (ElevenLabs, `eleven_v4`, `[calmly]` prefix, short conversational sentences). See `voice.json`. Paramedic single responder videos use Mark instead (`paramedic_solo` in `voice.json`).
  Generation costs credits: one take per script, never regenerate without asking.
- **Going live.** Work on the session branch, open a PR, and merge only when the owner says so ("merge it"). Then
  wait for the live site to update and check it in a fresh browser.
- **Database lesson.** After a module or scenario is live, the owner usually asks to add it as a lesson: insert into
  Supabase project `ekaodnbnpsuayvmxvxbm` ("training-sessions"), table `public.lessons`, columns `title`, `summary`,
  `resources` (the live URL). Do not create sessions. Use `where not exists` to avoid duplicates, then select it back.
- **Cache tag.** Scripts are cached for about 4 hours. Whenever any script, stylesheet or content file changes, run
  `node .claude/tools/stamp.js` before the PR: it puts one new tag on every page (and the classroom manifests). Do
  not edit `?v=` tags by hand. Video tags such as `intro.mp4?v=2` are the exception: bump those by hand on a re-render.
- **Check before a PR.** Run `node .claude/tools/check.js` (cache tags, broken links, sign-in gates, hub topics,
  walk-through wiring, module lists, case-night feedback slides). Fix anything under PROBLEMS. A new page that should
  be open to everyone goes on the OPEN list in that file, only when the owner says so.
- **Keep the notes true.** When work is done, update the matching file in `.claude/status/` and the Open work list
  below. Write "on a branch, not merged" only while that is true, and correct it when the PR merges.
- **Supabase tools are pre-approved** (owner, 17 Nov 2026: `.claude/settings.json` allows every `mcp__Supabase` tool, so
  SQL, migrations and function deploys run without a prompt). Still list changes to people's data in chat first, and
  never delete rows without the owner's say-so.
- **Names.** Avoid real local surnames for invented patients (Pedler is a common Cummins-district name).

## SAAS clinical site

- Protocol PDFs: `https://clinical.saambulance.sa.gov.au/assets/pdf/home/<Name - AO>.pdf` (spaces as `%20`).
- Severity and treatment tables (checklists): `.../assets/pdf/checklists/<Title>.pdf` (for example
  `AO%20Asthma%20Severity%20and%20Treatment.pdf`). These are images: render with `pdftoppm` and read the picture.
- Procedures: `.../assets/files/<CPPRO-0xx Name>.pdf`. Names and section codes are listed in the site's `main.*.js`.
- Do not click the site's disclaimer button. The menu data server (`bundles.media4learning.com`) refuses access:
  ask the owner for a link or PDF instead.
- Paramedic guidelines: `.../assets/pdf/home/<Title> - P.pdf`, with any "/" in the title dropped (e.g.
  `Chest%20PainAcute%20Coronary%20Syndromes%20-%20P.pdf`). Titles are in `main.*.js`. Postpartum Haemorrhage - P and
  Severe Head Injury - P have no PDF ("Missing doc"). Most P PDFs have no doses: those are in the app.
- SAAS app dose tables: `main.*.js` holds the dose calculator data as one `JSON.parse('[...]')` array (find
  `"monograph":"DMO-`): 371 rows, 38 medicines (31 Aug 2026), each with medicine, indication, route, age group, formula,
  presentation, doses by age and weight, repeat, info, `scope` per level (aa, ar, ao, aoext = authorised AO, p, icp, ecp:
  "Y" or "Consult") and the linked guideline per level (`cpg`). Use it for doses the protocol PDFs leave out.
- GTN for AO chest pain: the app lists it as "Consult", but the owner confirmed (8 Nov 2026) that the AO crew may still
  give the FIRST dose without a consult if SBP and HR are within the protocol limits, then consult for further doses.
  Only when the patient's own GTN is prescribed; not prescribed = consult first (owner, 22 Nov 2026).
- Salbutamol MDI for AO asthma: give without a consult, as CPP-050-AO says (owner, 22 Nov 2026; the app lists Consult).
- Benzylpenicillin: follow CPP-062-AO Sepsis (ceftriaxone); benzylpenicillin is to be changed over for ceftriaxone
  (owner, 22 Nov 2026).
- Co-Phenylcaine Forte: AOs may use it to insert an NPA (owner, 22 Nov 2026; the app lists paramedic and above).
- Ipratropium MDI for AO asthma: on EOC Clinician consult, doses as per the paramedic guideline (owner, 22 Nov 2026).
- Nasal cannula: AOs may use it, up to 4 L/min, whenever a protocol says oxygen may be needed (owner, 22 Nov 2026).
  ARs may use it too (owner, 28 Nov 2026), for example the O2 at 4 L/min with the MDI and spacer in CTL-083.
  CPP-004-AO lists face mask, NRB or IPPV; where a protocol says high-flow oxygen, the mask it names is used.
  ACPO GTN stays consult-first.
- SAM Pelvic Sling (CPPRO-045) and the CT-6 traction splint (CPPRO-028): ARs may use both (owner, 29 Nov 2026).
- Carbetocin for PPH (owner, 6 Dec 2026): AOs may give it on EOC Clinician consult (100 microg IM, single dose, adult
  16 or more, SAAS app DMO-040; the app lists paramedics). ARs do not; CPPRO-023 fundal massage is AO and above.
- Not starting CPR (owner, 1 Dec 2026): AO crews consult the EOC Clinician when CPR is not started (CPP-020-AO has no
  consult line; CPP-040-AR does) and do not declare life extinct. Then the crew requests SAPOL; SAPOL take over the scene,
  contact the GP about a cause of death and organise the funeral director with the family.
- i-gel (CPPRO-020) in cardiac arrest: ARs use it too (owner, 29 Nov 2026: an AR course skill; CPPRO-020 lists ARs in its
  application, though CPP-028-AR does not mention an SGA). Adults only: NO i-gel for ARs in children (owner, 1 Dec 2026;
  CPP-043-AR has basic care including an OPA and BVM breaths).
- CPP-043-AO (children's cardiac arrest) exports blank: read from the owner's app screenshots (1 Dec 2026). In children a
  pause for breaths is still needed once an SGA is in (unlike adults).
- Eyre Peninsula call signs (owner, 11 Nov 2026): XX81 for jobs between 0800 and 1800, XX181 between 1800 and 0800
  (Tumby Bay TB81 / TB181, Cleve CL81 / CL181, Port Neill PT181 at night). Use them in MDT screenshots and jobs.
  Team letters (owner, 16 Nov 2026): TB Tumby Bay, CU Cummins, PT Port Neill, CF Coffin Bay, CL Cleve, CW Cowell,
  KI Kimba, LK Lock, SB Streaky Bay, PK Port Kenny, WU Wudinna, EL Elliston. CO is the team leader call sign (the
  number is the person), not Cowell.
- Resus Room podcast RSS: `https://theresusroom.libsyn.com/rss` (follow redirects). Link only episodes found there.

## Where the detail is

History, sources and the owner's decisions for each area are in `.claude/status/`. Read the file for the area you are
working in before changing anything there; do not load them all.

| File | Covers |
|---|---|
| `microlearning.md` | Every module under `/microlearning/` (AO, paramedic, RN), the Protocol Chase game, bushfire and burnover |
| `walkthroughs.md` | The converted walk-throughs under `/modules/`: patient, setting, owner's clinical choices |
| `stations.md` | Skills stations under `/stations/` |
| `mdt.md` | MDT simulator, job library, saved jobs, queue, GPS, user guide |
| `customiser.md` | Scenario customiser and its Supabase templates |
| `pcr.md` | PCR trainer, job builder, the owner's scenario writer |
| `classroom.md` | Case-night slide decks |
| `hub.md` | Main page, Learn, Run a session, glossaries, topic categories, feedback |
| `access.md` | Sign-in, gates, roles, Grant access, password rules |
| `dashboard.md` | Lead instructor dashboard, tasks, Siri quick add, volunteer contribution |
| `rosters.md` | Roster Apps Script backend and the decisions for the Supabase roster move |
| `ar-course.md` | Ambulance Responder course page, bookings, Day 6 stations and slides |
| `tools.md` | Obstetric companion, treatment simulator |
| `paramedic-first-response.md` | Paramedic First Response (regional) theme: rules, open questions, suggested order |
| `vehicle-check.md` | Vehicle check app (`/vehicle-check/`), FRM-384 checklist data, stock-to-order list, Supabase tables |

What exists for each topic (module, walk-through, MDT job, customiser, stations, PCR job, slides) is listed in
`hub/topics.js`; the check script confirms each entry points at something real. The 34 AO protocols, what is covered
and the suggested build order are in `.claude/references/ao-protocols.md`.

For a new topic follow `.claude/references/new-topic-recipe.md` (every part, AO and AR). For a new walk-through, wire up all of: a topic in `hub/topics.js`, a line in `microlearning/shared/related.js`, a card
on `/ao/`, an MDT job in `mdt/jobs.js`, a PCR job in `tools/pcr/jobs.js` (and `pcr:` on the topic), a customiser
template, and a feedback slide if it gets a case-night deck. The check script lists what is missing.

## Health check (15 Nov 2026)

A whole-repo and Supabase review was done on 15 Nov 2026. Done from it: one cache tag and the stamp script, the check
script, this file split into `.claude/status/`, PR #87 closed, two dead links on `/gp-clinic/` turned into "In
Development" cards. Raised with the owner and NOT yet decided or done:

- 44 active accounts (38 students, 6 facilitators) are still on the shared starter password; "must change password" is
  enforced by the pages only.
- Pager copy in Supabase (`paging_jobs`): fed by the claude.ai scheduled task "DSY pager capture" at 5:35 am, 11:35 am
  and 5:35 pm Adelaide (19 Nov 2026); not in this repo. It no longer copies rosters (see `rosters.md`).
- Supabase advisor tidy-up: leaked-password protection off; `protect_profile_fields()` and `require_allowed_id()`
  callable by anon (trigger functions, harmless); `norm_id`, `course_today`, `course_starts_at` have no fixed search
  path; anon holds full grants on most tables, so RLS is the only barrier. The `upcoming_sessions` view is security
  definer on purpose (members see lesson titles through it).
- `.claude/vehicle-log/` (rego, odometer, private diary link) sits in this public repo.
- Roster pages are open to anyone with the address (planned to close with the Supabase roster move).
- 17 old pages (`/ao/`, `/classic/`, `/paramedic/`, `/rural-ed/`, `/gp-clinic/` and old `/modules/*`) load pictures from
  `cdn.simtheory.ai`.
- Not linked from anywhere, owner to say which can go: `/LOGO files/`, `/modules/asthma/`, `/modules/rural-ed/`,
  `/tools/roster-share/`, `/modules/rosters/lowereyre/test/`.
  `/modules/hypoglycaemia/` is an old page replaced by the new module and walk-through.
- Old branches: 50 are fully merged into main and safe to delete, 41 more hold one or two commits that never reached
  main (mostly notes or superseded roster work). Claude's session is not allowed to delete branches: the owner
  deletes them on GitHub (Branches page), or turns on "Automatically delete head branches" in the repo settings.
- The test row in `public.feedback` (id 1, source `test`) is still there: the delete needs the owner's approval prompt.

## Open work

- PRs #155 (more than one lesson per session), #133 (sepsis skills stations) and #119 (NSW ECAT protocols in the
  rural ED asthma/COPD module) were folded into the health check PR #236 on 15 Nov 2026 (owner: merge them as long
  as nothing newer is overwritten). The rural ED module's intro video was narrated before the ECAT additions.
- Team Leader microlearning (`/microlearning/leaders/`, started 21 Nov 2026): module 1 Your dashboard live
  (PR #305, merged 21 Nov 2026). Module 3 Training nights live
  (PR #306, merged 21 Nov 2026). Modules 4 People and passwords and 6 Your team page live (21 Nov 2026).
  Modules 2 Crewing gaps and 5 Relief cover live (on main). All six are linked from the user guides.
  Learning order for a new Team Leader (23 Nov 2026): dashboard, people, gaps, training nights, relief, team page,
  with Next links, a Start here card on `/userguides/` and the guide in the same order (PR #339, merged 23 Nov 2026).
- One People page (25 Nov 2026): `/access/` (People button on the dashboard) replaces Grant access and the training
  app's People tab (now a Courses tab); relief Team Leaders add only; database rules `people_page_rules` applied.
  Live (PR #362, merged 25 Nov 2026). People and passwords module re-shot and re-narrated (PR #363, merged 25 Nov 2026).
- Volunteer Team Leader level (22 Nov 2026): one per team, facilitator + roster manager for their team, team dashboard
  `/dashboard/team/`, set on the People page `/access/` (see `access.md`). Live (PR #320, merged 22 Nov 2026). Owner to name the VTLs.
- Refusal against advice (Decisions topic, 26 Nov 2026): module `/microlearning/refusal/`, walk-through
  `/modules/refusal-ao/` (Sam, 38), MDT job, PCR job `sam` with a case card, stations `/stations/refusal/`, case-night
  deck `/classroom/refusal/`, intro video, customiser template `refusal-ao` (published). Live (PR #377, merged
  26 Nov 2026); lessons added for the module, walk-through, stations and deck (not yet the PCR job `sam`).
- AR version (26 Nov 2026): AO / AR switch on modules (`ar` in content.js, `?scope=ar`); pilot on the hypoglycaemia
  module, Ron's walk-through and an AR PCR job (`ronAR`); gap analysis in `.claude/references/ar-vs-ao-protocols.md`. Live (PR #378, merged
  26 Nov 2026; the three AR lessons added in Supabase). Snake bite AR version live (PR #391, 28 Nov 2026). Asthma AR version (module, Karen's walk-through, PCR `karenAR`) live (PR #394, 28 Nov 2026; the three AR lessons added in Supabase). Chest pain AR version (module, Graham's walk-through, PCR `grahamAR`) live (PR #396, 28 Nov 2026; three AR lessons added). Pain AR version (module, Gary's walk-through, PCR `garyAR`) live (PR #397, 28 Nov 2026; three AR lessons added). Seizures built AO and AR (PR #398). Stroke AR version (module, Frank's walk-through with an RV, PCR `frankAR`) live (PR #404, 28 Nov 2026; three AR lessons added). Dementia (ABD) and refusal AR versions (modules, Jo-Anne's and Sam's walk-throughs, PCR `joanneAR`/`samAR`) live (PR #406, 28 Nov 2026; six AR lessons added). All the big-difference AR topics are done. Smaller AR versions (anaphylaxis, falls, burns, spinal, MVA baseline: modules and walk-throughs, PCR `danielAR`/`neilAR`; customiser templates updated) live (PR #407, merged 29 Nov 2026; twelve AR lessons added). Short AR versions (sepsis, ACPO, headache, nausea: modules, walk-throughs, PCR `robertAR`/`kevinAR`/`ianAR`/`helenAR`; customiser templates updated) live (PR #409, merged 29 Nov 2026). Every topic now has an AR version.
- Dashboard search box (27 Nov 2026): one box on `/dashboard/`, `/dashboard/wide/` and `/dashboard/team/` finds topics,
  AO protocols, people, sessions, lessons and pages (see `dashboard.md`). Live (PR #384, merged 27 Nov 2026).
- Weekly sign-in check email (28 Nov 2026): Mondays to Campbell and Dave, listing team members not signed up
  (edge function `signin-nudge`, cron job `signin-nudge`; see `access.md`). Live (PR #426, merged 9 Dec 2026).
- Roster digest (9 Dec 2026): the area manager gets one email a day listing the roster changes instead of an alert per
  change (Resend 100 a day limit); see `rosters.md`. Live (PR #426, merged 9 Dec 2026).
- Country Rostering summary (14 Dec 2026): one email per cluster at about 07:00 and 19:00, grouped by team
  then person; urgent changes still straight away; compact wording with IDs (see `rosters.md`). Switched on
  14 Dec 2026 (function version 13; secret `CR_SUMMARY=off` switches it off). Name and ID in bold (HTML part) since 15 Dec 2026, version 14; manager alerts and the digest bold the name too (version 15). Guide and crew wording live (PR #427, merged 14 Dec 2026).
- Larger case-night slide text (28 Nov 2026): bigger dot points, busy slides split in two (see `classroom.md`).
  Live (PR #388, merged 28 Nov 2026). Same for drive mindset, manual tasks and medical conditions:
  live (PR #389, merged 28 Nov 2026).
- Plan to complete every topic with AO and AR versions (28 Nov 2026): `.claude/references/completion-plan.md`
  (what each topic still needs, the AR work per protocol, order of work, four questions for the owner).
- Snake bite topic completed (28 Nov 2026): stations `/stations/envenomation/`, case-night deck `/classroom/envenomation/`,
  AR versions of the module and Greg's walk-through, AR PCR job `gregAR`; shared fix for story text on AR pages.
  Live (PR #391, merged 28 Nov 2026); the five lessons added in Supabase, Envenomation lesson link tidied.
- Pain stations `/stations/pain/` live (PR #424, merged 6 Dec 2026; lesson added). Every topic now has stations. The sepsis stations are not a lesson yet.
- MDT jobs for burns and spinal added (live, PR #414, merged 2 Dec 2026). No customiser yet: spinal.
- Seizures topic (28 Nov 2026), the first built AO and AR from the start with every part: module + video, walk-through
  (Josh, 27), MDT, PCR `josh`/`joshAR`, customiser `seizures-ao` (published), stations, case-night deck.
  Live (PR #398, merged 28 Nov 2026); eight lessons added in Supabase. Standard for every new topic from now on: `.claude/references/new-topic-recipe.md`.
- Amputation and haemorrhage topic (28 Nov 2026), AO and AR, every part: module + video, walk-through (Tom, 46, grain
  auger near Kimba), MDT, PCR `tom`/`tomAR`, customiser `amputation-ao` (published), stations, case-night
  deck. Live (PR #400, merged 28 Nov 2026); eight lessons added in Supabase.
- Narcotic overdose topic (28 Nov 2026), AO and a short AR version (no AR protocol; owner's choice): module + video,
  walk-through (Dorothy, 74, prescribed opioids, Cowell), MDT, PCR `dorothy`/`dorothyAR`, customiser `overdose-ao`
  (published), stations, case-night deck. Live (PR #402, merged 28 Nov 2026); eight lessons added in Supabase.
- Cardiac arrest (adult) topic (29 Nov 2026), AO and AR, every part: module + video, walk-through (Ross, 66, bystander CPR
  at the Streaky Bay bowls club) with three endings (`?ending=a|b|c`: Dave arrives / ceased / ROSC and transport), MDT,
  PCR `ross`/`rossAR`, customiser `cardiac-arrest-ao` (published), stations, case-night deck.
  Live (PR #410, merged 29 Nov 2026); eight lessons added in Supabase.
- Not starting CPR topic (1 Dec 2026), AO and AR, every part: module + video, walk-through (Keith, 79, found in bed by his
  wife in Wudinna) with three endings (obvious death / ACD / CPR started), MDT, PCR `keith`/`keithAR`, customiser
  `not-starting-cpr-ao` (published), stations, case-night deck. AOs consult and do not declare life
  extinct; SAPOL take over (owner). Live (PR #411, merged 1 Dec 2026); eight lessons added in Supabase.
- Children's cardiac arrest topic (1 Dec 2026), AO and AR, every part: module + video, walk-through (Archie, 2, drowning
  at the Cummins swimming pool) with three endings (signs of life / transport under CPR / re-arrest en route), MDT, PCR
  `archie`/`archieAR`, customiser `cardiac-arrest-paeds-ao` (published), stations, case-night deck.
  Live (PR #412, merged 1 Dec 2026); eight lessons added in Supabase.
- Case-night decks for the 12 topics that had none (anaphylaxis, stroke, hypoglycaemia, sepsis, pain, headache, nausea,
  falls, burns, MVA baseline, spinal, dementia), 1 Dec 2026, on one shared builder `classroom/case-night/auto-build.js`
  (see `classroom.md`). Every topic now has a deck. Live (PR #413, merged 1 Dec 2026); 12 lessons added.
- Pregnancy and birth topic (2 Dec 2026), AO and AR, every part: module + video, walk-through (Emma, 29, near Elliston)
  with three endings (uncomplicated / shoulder dystocia / breech), MDT, PCR `emma`/`emmaAR`, customiser
  `pregnancy-birth-ao` (published), stations, case-night deck. Live (PR #414, merged 2 Dec 2026); eight lessons added.
- Newborn care topic (2 Dec 2026), AO and AR, every part: module + video, walk-through (Lucy, 31, and her baby, south of
  Arno Bay, PT181) with three endings by heart rate (above 100 / 60 to 100 / below 60), MDT, PCR `newborn`/`newbornAR`,
  customiser `newborn-care-ao` (published), stations, case-night deck. Live (PR #415, merged 6 Dec 2026); eight lessons added.
- Postpartum haemorrhage topic (6 Dec 2026), AO and AR, every part: module + video, walk-through (Megan, 34, Streaky
  Bay, SB81) with three endings (soft fundus / bleeding tear / severe with carbetocin on consult), MDT, PCR
  `megan`/`meganAR`, customiser `pph-ao` (published), stations, case-night deck. Live (PR #424, merged 6 Dec 2026); eight lessons added (with the pain stations).
  Owner: PPH story and station cards OK (7 Dec 2026); ending C carbetocin given under consult, and the module and
  stations keep teaching it (15 Dec 2026; live, PR #429). Owner approved (6 Dec 2026): surnames Westbrook, Marlowe, Whitfield, Ashdown; the "ARs likewise" wording; crew
  plans in the ambulance endings, newborn DSY content, Cleve as closest ED, the CPP-035-AR BGL flag, cardiac arrest scope.
- Paramedic First Response theme (15 Dec 2026; first called "single responder"): paramedic guidelines brought into the
  regional context, self-directed (student pages only), no MDT or case cards. Owner's rules: the paramedic is the
  highest clinical level, may well travel with the transporting AO/AR crew, there is NO clinical support to request,
  the EOC Clinician can be used for advice on any job, guidelines may overlap, the local hospital may want help with ongoing care and retrieval, ICP treatment only on EOC Clinician / SAAS Medical Officer
  consult; each topic is a refresher of the key interventions and treatments. Notes
  `.claude/status/paramedic-first-response.md`, recipe `.claude/references/paramedic-first-response-recipe.md`. Intro
  videos in Mark - Natural Conversations (`UgBBYS2sOqTuMpoF3BR0`, `paramedic_first_response` in `voice.json`), AO green.
  First topic Stroke (15 Dec 2026): module `/microlearning/stroke-p/` with video, student-only walk-through
  `/modules/stroke-p/` (Heather, 67, Cleve). Second topic Nausea, vomiting and dehydration (15 Dec 2026): module
  `/microlearning/dehydration-p/` with video, walk-through `/modules/dehydration-p/` (Val, 78, near Wudinna, 44 degrees).
  Third topic Acute pulmonary oedema with CPAP on consult (15 Dec 2026): module `/microlearning/acpo-p/` with video,
  walk-through `/modules/acpo-p/` (Barry, 74, Tumby Bay). All three on a branch, not merged (PR #431). Owner (15 Dec 2026): open, no sign-in;
  a heading on `/microlearning/paramedic/`, a "Paramedics and nurses" tile on the main page and an "Other clinicians"
  row on Learn on your own; RN modules to follow the same way. Lessons added (15 Dec 2026, before the merge).
  Severe asthma (module + walk-through, Nadia) and the anaphylaxis walk-through (Leah), first built by other sessions as
  "single responder" (next bullet), brought into the theme with the same rules and opened (owner, 15 Dec 2026; PR #431);
  multi-trauma (merged from PR #434) brought in the same way (lessons added; its MedSTAR clinical support kept, owner asked whether to align). The old notes `paramedic-solo.md` and its recipe point here now.
- Paramedic single responder theme (15 Dec 2026; now part of Paramedic First Response, above): paramedic guidelines, regional single responder with AO/AR crew
  backup for transport, self-directed (student pages only), no MDT or case cards, ICP awareness with treatment only on
  EOC Clinician / SAAS Medical Officer consult. Notes `.claude/status/paramedic-solo.md`, recipe
  `.claude/references/paramedic-solo-recipe.md`. Intro videos in Mark - Natural Conversations (owner, 15 Dec 2026;
  `voice.json` `paramedic_solo`), centred on key interventions and treatments. Two questions open for the owner.
  Severe asthma: module `/microlearning/severe-asthma/` and student-only walk-through `/modules/severe-asthma-p/`
  (live, PR #432); intro video narrated by Mark (live, PR #433); both added as lessons. Anaphylaxis: student-only walk-through `/modules/anaphylaxis-p/`
  (Leah, 43; live, PR #435, merged 15 Dec 2026); no module yet.
  Multi-trauma, motorcycle v tree: module `/microlearning/motorcycle-trauma/` and student-only walk-through
  `/modules/motorcycle-trauma-p/` (Matt, 29, west of Tumby Bay; the only paramedic for the whole job, TB81 AO/AR crew);
  intro video by Mark. Live (PR #434, merged 15 Dec 2026); brought into Paramedic First Response on PR #431 (video re-cut, lessons added).
- Next new topic: owner to pick from the completion plan. The MVA hypo scenario
  (`/modules/hypo/`) is to be converted when asked.
- Tap-to-book 7-day roster sheet (2 Dec 2026): tap the first and last hour on the 7-day sheet to fill in Book a shift;
  Summer Bay trial first (`tapToBook` in teams.js; see `rosters.md`). Live (PR #416, merged 2 Dec 2026).
  One screen (both views tappable, booking form slides up, one Home button): live (PR #418, merged 3 Dec 2026).
  7-day sheet in the printable layout (3 Dec 2026): live (PR #419, merged 3 Dec 2026).
  Two Home buttons again, View to Book and Book a Shift (3 Dec 2026): live (PR #420, merged 3 Dec 2026).
  Every team, with the roster user guide updated (3 Dec 2026): live (PR #421, merged).
- Roster pages always show Adelaide time, whatever the phone's time zone (2 Dec 2026; `adelaide-time.js`, see
  `rosters.md`). Live (PR #417, merged 3 Dec 2026).
- Retire `/course/` (Google Sheet app) once the current AR group finishes; `/ar/course/` replaces it.
- Planned: a request portal (`/request/`) with an inbox panel on the dashboard; the Supabase roster (see `rosters.md`; stages 1 to 6 done by 18 Nov 2026 (database, people, emails, new roster page on the Summer Bay test roster, import rehearsal, dashboards); all 12 teams on the new roster: Lower Eyre and Central Eyre since 18 Nov 2026, West Coast since 19 Nov 2026 (stage 7); stage 8 tidy up done 28 Nov 2026 (Apps Scripts archived, sheets view-only): the move is complete).

- User guide (17 Nov 2026): Team Leader section, roster guide Part 3, Getting started and Running a session done;
  still to write: Learning on your own. Ask DSY on the dashboard: live, on Claude since 18 Nov 2026 (key `ANTHROPIC_API_KEY` in
  Supabase secrets); working (owner, 18 Nov 2026).
- Crewing gaps for Team Leaders (`/dashboard/coverage/`, own rules per leader; see `rosters.md`): live (PR #252,
  merged 16 Nov 2026); owner to try it with a real sign-in. Reads each team from the Apps Script or, once the team has moved, Supabase (stage 6, 18 Nov 2026).

Update this list as work is done.
