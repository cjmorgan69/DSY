// Run with: node scenarios/tools/convert-pph.js (writes the JSON files to /tmp/scenario-pph/).
// Megan stays a woman at 38 weeks with her fourth baby (she/her); Rhys stays her partner (he/him); the baby stays a
// girl. She lives in town, about 6 minutes from where the crew is paged, and the hospital stays about 5 minutes away,
// so every clock time follows the page. An afternoon call: page 12:00 to 17:00. All three endings and the AR version
// are in the template.
const C = require("./convert.js"), f = C.f;
const T = [["1500", "{{t-10}}"], ["1510", "{{t+0}}"], ["1516", "{{t+6}}"], ["1524", "{{t+14}}"], ["1541", "{{t+31}}"],
  ["1546", "{{t+36}}"], ["1548", "{{t+38}}"], ["1550", "{{t+40}}"], ["1552", "{{t+42}}"], ["1553", "{{t+43}}"],
  ["1554", "{{t+44}}"], ["1556", "{{t+46}}"], ["1601", "{{t+51}}"]];
C.run({
  slug: "pph-ao", src: "modules/pph-ao/content.js",
  swaps: [
    ["paged from home in Streaky Bay. Call sign SB81.", "paged from home in {{town}}. Call sign {{callsign}}."],
    [/Streaky Bay Hospital/g, "{{hospital}}"], [/Port Lincoln Hospital/g, "{{booked}}"],
    [/Streaky Bay/g, "{{town}}"],
    [/Megan, 34\b/g, "Megan, {{age}}"], [/A 34 year old woman/g, "A {{age}} year old woman"], [/34 year old female/g, "{{age}} year old female"],
    [/"34 year old, birth/g, "\"{{age}} year old, birth"],
    ...T.map(([a, b]) => [new RegExp("\\b" + a + "\\b", "g"), b]),
    ...C.crewSwaps,
    [/\bMegan\b/g, "{{patient}}"], [/\bRhys\b/g, "{{partner_name}}"]
  ],
  fields: [
    f.patient("Megan", "She stays at 38 weeks with her fourth baby (she and her); the baby is a girl."), f.age(34, 18, 45),
    { key: "partner_name", label: "Her partner's name", type: "text", default: "Rhys", max: 20, group: "Patient", help: "He stays her partner (he and him), and makes the call." },
    { key: "town", label: "Town", type: "text", default: "Streaky Bay", max: 30, group: "Place", help: "She lives in town; the crew is paged from home, about 6 minutes away." },
    { key: "callsign", label: "Call sign", type: "text", default: "SB81", max: 8, group: "Place", help: "The team letters and 81 for a day job (e.g. CL81 for Cleve)." },
    { key: "hospital", label: "Closest hospital", type: "text", default: "Streaky Bay Hospital", max: 35, group: "Place", help: "The story has it about 5 minutes away." },
    { key: "booked", label: "Booked birthing hospital", type: "text", default: "Port Lincoln Hospital", max: 35, group: "Place", help: "Where the birth was booked (not where she goes)." },
    f.dispatch("15:10", "12:00", "17:00", "An afternoon call (12:00 to 17:00)."), ...f.crew()
  ],
  tries: [{ patient: "Jen", age: 27, partner_name: "Luke", town: "Cowell", callsign: "CW81", hospital: "Cowell Hospital", booked: "Whyalla Hospital", dispatch: "13:20", clinician: "Jo" }]
});
