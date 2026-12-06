// Postpartum haemorrhage case night: the settings for the shared builder /classroom/case-night/auto-build.js (DSY-written,
// owner to review). The slides themselves are built from /microlearning/pph/content.js and /modules/pph-ao/content.js
// when the deck opens. The last slide is the feedback QR (/feedback/?t=pph).
window.DECK_CFG = { id: "pph", module: "pph", title: "Postpartum haemorrhage", patient: "Megan, 34", place: "Streaky Bay", job: "a quick birth at home, then bleeding that won't stop", videoLength: "1.5 min",
  prep: "Have a birthing manikin (or a balloon under a towel for the fundus), soaked pads with set amounts of fake blood, and a phone out for the practical break points. A birth that goes wrong can bring up personal memories: say so at the start.",
  mdt: { page: "1510", summary: "Priority 1, labour, Streaky Bay", remarks: ["38 weeks, fourth baby, last birth under 2 hours", "Contractions every 2 minutes", "Waters broke at 1500: clear"], remarksAsk: "Fourth baby, fast labours: what could go wrong after the birth?", scene: "1516", hospital: "Streaky Bay Hospital, about 5 minutes", mobileBefore: /^Debrief/ },
  pcr: { job: "megan", name: "Megan", arJob: "meganAR", points: ["Every time: birth, placenta, the first heavy loss, each consult", "The fundus each time you check it; the pulse and skin, not just BP"] },
  stations: { url: "/stations/pph/", title: "Postpartum haemorrhage skills stations", items: ["Is it PPH? Counting the blood", "The fundus", "The four Ts, the tear and the bladder", "The call, carbetocin, and going now"] } };
