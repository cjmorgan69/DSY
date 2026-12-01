// Run with: node scenarios/tools/convert-not-starting-cpr.js (writes the JSON files to /tmp/scenario-not-starting-cpr/).
// Keith stays a man (he/him); his wife Joan stays "wife" and she/her. An early morning call, so the page time is limited
// to 05:30 to 09:30 ("2215 last night" stays fixed). The drive stays about 5 minutes, so every clock time follows the
// page (the story's "34 minutes ago" stays true). All three endings and the AR version are in the template.
const C = require("./convert.js"), f = C.f;
// clock times, all page-relative: coughing 0600 (B), last seen 0630 (C), found 0655, page 0659, arrival 0704,
// CPR 0705 (C), consult 0709 (A, B) or 0715 (C), cease 0720 (C)
const T = [["0600", "{{t-59}}"], ["0630", "{{t-29}}"], ["0655", "{{t-4}}"], ["0659", "{{t+0}}"], ["0704", "{{t+5}}"], ["0705", "{{t+6}}"],
  ["0706", "{{t+7}}"], ["0708", "{{t+9}}"], ["0709", "{{t+10}}"], ["0710", "{{t+11}}"], ["0712", "{{t+13}}"], ["0714", "{{t+15}}"],
  ["0715", "{{t+16}}"], ["0720", "{{t+21}}"]];
C.run({
  slug: "not-starting-cpr-ao", src: "modules/not-starting-cpr-ao/content.js",
  swaps: [
    ["paged from home in Wudinna. Call sign WU181.", "paged from home in {{station}}. Call sign {{callsign}}."],
    [/paged from home in Wudinna/g, "paged from home in {{station}}"],
    ["Private house, Wudinna.", "Private house, {{town}}."],
    ["in bed by his wife, Wudinna,", "in bed by his wife, {{town}},"],
    ["his bed in Wudinna.", "his bed in {{town}}."],
    [/Keith, 79\b/g, "Keith, {{age}}"], [/a 79 year old man/g, "a {{age}} year old man"], [/79 year old male/g, "{{age}} year old male"],
    ...T.map(([a, b]) => [new RegExp("\\b" + a + "\\b", "g"), b]),
    ...C.crewSwaps,
    [/\bKeith\b/g, "{{patient}}"], [/\bJoan\b/g, "{{partner_name}}"]
  ],
  fields: [
    f.patient("Keith", "The patient stays a man (the story uses he and him)."), f.age(79, 50, 99),
    { key: "partner_name", label: "His wife's name", type: "text", default: "Joan", max: 20, group: "Patient", help: "She stays his wife (she and her), finds him and makes the call." },
    { key: "town", label: "Town", type: "text", default: "Wudinna", max: 30, group: "Place", help: "Keith and his wife live in this town." },
    f.station("Wudinna", "The town you're paged in."),
    { key: "callsign", label: "Call sign", type: "text", default: "WU181", max: 8, group: "Place", help: "The team letters, then 181 before 0800 or 81 from 0800 (e.g. CL181 for Cleve at night)." },
    f.dispatch("06:59", "05:30", "09:30", "An early morning call (05:30 to 09:30). The drive stays about 5 minutes."), ...f.crew()
  ],
  tries: [{ patient: "Ray", age: 88, partner_name: "Val", town: "Kimba", station: "Kimba", callsign: "KI81", dispatch: "08:10", clinician: "Jo" }]
});
