// Run with: node scenarios/tools/convert-newborn-care.js (writes the JSON files to /tmp/scenario-newborn-care/).
// Lucy stays a woman at 39 weeks with her third baby (she/her); Mark stays her partner (he/him); the baby stays a boy
// (he/him). The closest ED stays about 35 minutes away, the booked hospital about an hour and a quarter, and the drive
// from home about 15 minutes, so every clock time follows the page. A night call: page 18:00 to 23:30. All three endings
// and the AR version are in the template.
const C = require("./convert.js"), f = C.f;
const T = [["2140", "{{t+0}}"], ["2155", "{{t+15}}"], ["2158", "{{t+18}}"], ["2159", "{{t+19}}"], ["2200", "{{t+20}}"],
  ["2201", "{{t+21}}"], ["2203", "{{t+23}}"], ["2215", "{{t+35}}"]];
C.run({
  slug: "newborn-care-ao", src: "modules/newborn-care-ao/content.js",
  swaps: [
    ["paged from home in Port Neill. Call sign PT181.", "paged from home in {{station}}. Call sign {{callsign}}."],
    [/paged from home in Port Neill/g, "paged from home in {{station}}"],
    [/south of Arno Bay/g, "south of {{town}}"],
    [/Cleve Hospital/g, "{{closest}}"], [/Port Lincoln Hospital/g, "{{hospital}}"],
    [/Lucy, 31\b/g, "Lucy, {{age}}"], [/A 31 year old woman/g, "A {{age}} year old woman"], [/31 year old female/g, "{{age}} year old female"],
    ...T.map(([a, b]) => [new RegExp("\\b" + a + "\\b", "g"), b]),
    ...C.crewSwaps,
    [/\bLucy\b/g, "{{patient}}"], [/\bMark\b/g, "{{partner_name}}"]
  ],
  fields: [
    f.patient("Lucy", "She stays at 39 weeks with her third baby (she and her); the baby is a boy."), f.age(31, 18, 45),
    { key: "partner_name", label: "Her partner's name", type: "text", default: "Mark", max: 20, group: "Patient", help: "He stays her partner (he and him), and makes the call." },
    { key: "town", label: "South of which town", type: "text", default: "Arno Bay", max: 30, group: "Place", help: "The farmhouse is on the coast road south of this town." },
    f.station("Port Neill", "The town you're paged in, about 15 minutes away."),
    { key: "callsign", label: "Call sign", type: "text", default: "PT181", max: 8, group: "Place", help: "The team letters and 181 for a night job (e.g. CL181 for Cleve)." },
    { key: "closest", label: "Closest ED", type: "text", default: "Cleve Hospital", max: 35, group: "Place", help: "The story has it about 35 minutes away." },
    { key: "hospital", label: "Booked birthing hospital", type: "text", default: "Port Lincoln Hospital", max: 35, group: "Place", help: "The story has it about an hour and a quarter away." },
    f.dispatch("21:40", "18:00", "23:30", "A night call (18:00 to 23:30)."), ...f.crew()
  ],
  tries: [{ patient: "Jen", age: 27, partner_name: "Luke", town: "Cowell", station: "Cowell", callsign: "CW181", closest: "Cowell Hospital", hospital: "Whyalla Hospital", dispatch: "19:10", clinician: "Jo" }]
});
