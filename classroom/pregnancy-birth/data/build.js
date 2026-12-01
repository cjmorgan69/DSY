// Pregnancy and birth case night: the settings for the shared builder /classroom/case-night/auto-build.js (DSY-written,
// owner to review). The slides themselves are built from /microlearning/pregnancy-birth/content.js and
// /modules/pregnancy-birth-ao/content.js when the deck opens. The last slide is the feedback QR (/feedback/?t=pregnancy-birth).
window.DECK_CFG = { id: "pregnancy-birth", module: "pregnancy-birth", title: "Pregnancy and birth", patient: "Emma, 29", place: "near Elliston", job: "an imminent birth at a farmhouse, two hours from the booked hospital", videoLength: "1.5 min",
  prep: "Have a birthing manikin (or a doll and a towel), a maternity kit and the newborn kit out for the practical break points. Births can bring up personal memories: say so at the start.",
  mdt: { page: "0355", summary: "Priority 1, labour, near Elliston", remarks: ["39 weeks, second baby, says she needs to push", "Waters broke about 0330, clear", "On her hands and knees in the lounge room"], remarksAsk: "Second baby, urge to push: what are you already thinking?", scene: "0410", hospital: "Port Lincoln Hospital (booked), as the EOC Clinician advises", mobileBefore: /^Transport/ },
  pcr: { job: "emma", name: "Emma", arJob: "emmaAR", points: ["The CTL-128 history: G, P, gestation, complications", "Every time: waters, head, birth, cord, placenta"] },
  stations: { url: "/stations/pregnancy-birth/", title: "Pregnancy and birth skills stations", items: ["Is it imminent? History and set-up", "The birth", "After the birth: baby, cord, placenta, bleeding", "When it isn't normal"] } };
