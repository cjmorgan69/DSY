/* Builds the private test page for /ar/course/ from the working copy: node .claude/tools/course-test/build.js <out.html>
   It inlines ar/course/app.js and course.css with mock.js in place of Supabase. Publish it as a private artifact only. */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "../../.."), rd = f => fs.readFileSync(path.join(R, f), "utf8");
const logo = "data:image/png;base64," + fs.readFileSync(path.join(R, "microlearning/shared/dsy-logo.png")).toString("base64");
const app = rd("ar/course/app.js").split("/microlearning/shared/dsy-logo.png").join(logo);
if (/<\/script/i.test(app)) throw Error("app.js would close the script tag");
fs.writeFileSync(process.argv[2], `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Course booking test</title>
<meta name="claude:search" content="A private test copy of an Ambulance Responder course booking page with made-up students. Switch between the leader and each student to try asking for availability, choosing one date per day and confirming. Green pages are bookings, blue pages are availability. Nothing is saved to the real site. A scheduling poll and booking prototype.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&display=swap">
<style>
:root { color-scheme: light; }
${rd("ar/course/course.css")}
/* test page only */
body { overflow-x: clip; }
#test { background: #2b2536; color: #fff; }
#test > div { width: min(760px, 100%); margin: 0 auto; padding: .8rem 1rem; display: flex; flex-direction: column; gap: .6rem; }
#test select { background: #fff; color: #1d2a24; font-size: 16px; }
#test label { font-weight: 700; }
#test button { min-height: 44px; padding: .4rem .9rem; border-radius: 10px; border: 1px solid #8d83a3; background: transparent; color: #fff; font-weight: 700; }
#test summary { min-height: 32px; cursor: pointer; font-weight: 700; }
#test ol { list-style: decimal; padding-left: 1.3rem; display: grid; gap: .3rem; }
#ask { width: min(430px, calc(100vw - 2rem)); border: 0; border-radius: 14px; padding: 1.25rem; color: var(--text); box-shadow: 0 20px 60px rgba(0,0,0,.35); }
#ask::backdrop { background: rgba(20,20,30,.5); }
#ask p { white-space: pre-line; max-height: 60vh; overflow: auto; }
#ask .row { margin-top: 1rem; }
</style></head><body>
<div id="test"><div>
  <div><b>Test page.</b> Nothing here is real, and nothing reaches the website. The students are made up.</div>
  <div><label for="t-who">You are looking as</label><select id="t-who"></select></div>
  <div class="row"><button id="t-fill" type="button">Fill in the other students' answers</button><button id="t-reset" type="button">Start again</button></div>
  <details><summary>What to try</summary><ol class="small">
    <li>As the leader, tap Build the course, then Ask for availability first. Your 2027 draft dates are already filled in: change any you like.</li>
    <li>Tap Open it and open the group to students.</li>
    <li>Switch to a student and tick some dates.</li>
    <li>Tap Fill in the other students' answers, then switch back to the leader.</li>
    <li>Close now, choose the dates and confirm. Switch to a student to see the result.</li>
  </ol></details>
</div></div>
<div id="app"></div>
<div id="toast" role="status" aria-live="polite" hidden></div>
<dialog id="ask"><p id="ask-text"></p><div class="row"><button class="btn" type="button" value="yes">Yes, go ahead</button><button class="btn ghost" type="button" value="no">Not now</button></div></dialog>
<script>
${rd("ar/saaslearn-groups.js")}
</script>
<script>
${rd(".claude/tools/course-test/mock.js")}
</script>
<script>
window.startCourseApp = function () {
${app}
};
window.startTest();
</script>
</body></html>
`);
