// Run with: node scenarios/tools/convert-overdose.js (writes the JSON files to /tmp/scenario-overdose/).
// Dorothy stays a woman (she/her); her husband Bill stays "husband" and he/him. A morning call, so the page time is
// limited to 08:00 to 16:00 (the night-time tablets at 0300 stay fixed). The template carries the AO and AR versions.
const C = require("./convert.js"), f = C.f;
const HOSP = "{{hospital}}";
// clock times: found and the page are dispatch-relative; everything on scene is arrival-relative;
// the en-route obs and the handover are hospital-relative (arrival 1046, leave 1105, hospital 1110).
const T = [["1035", "{{t-5}}"], ["1040", "{{t+0}}"], ["1043", "{{t+3}}"], ["1046", "{{a+0}}"], ["1048", "{{a+2}}"], ["1050", "{{a+4}}"],
  ["1052", "{{a+6}}"], ["1053", "{{a+7}}"], ["1054", "{{a+8}}"], ["1058", "{{a+12}}"], ["1059", "{{a+13}}"], ["1100", "{{a+14}}"],
  ["1107", "{{h-3}}"], ["1110", "{{h+0}}"]];
C.run({
  slug: "overdose-ao", src: "modules/overdose-ao/content.js", sceneMinutes: 19,
  swaps: [
    ["Cowell Hospital is 5 minutes away; paramedic backup is about 70 minutes.", HOSP + " is {{transport}} minutes away; paramedic backup is about {{backup_mins}} minutes."],
    ["\"Cowell Hospital: about 5 minutes\"", "\"" + HOSP + ": about {{transport}} minutes\""],
    ["\"Paramedic backup: about 70 minutes\"", "\"Paramedic backup: about {{backup_mins}} minutes\""],
    ["Clinical support is 70 minutes away and the hospital 5.", "Clinical support is {{backup_mins}} minutes away and the hospital {{transport}}."],
    [/Clinical support is 70 minutes:/g, "Clinical support is {{backup_mins}} minutes:"],
    ["Cowell Hospital is 5 minutes and the paramedics are 70:", HOSP + " is {{transport}} minutes and the paramedics are {{backup_mins}}:"],
    ["paged in Cowell to a house in Cowell: about 6 minutes.", "paged in {{station}} to a house in {{town}}: about {{response}} minutes."],
    ["in their home in Cowell.", "in their home in {{town}}."],
    ["after a change to her pain patches, Cowell, 1040", "after a change to her pain patches, {{town}}, 1040"],
    [/from Cowell\. This is Dorothy Ainsby/g, "from {{station}}. This is Dorothy Ainsby"],
    [/Dorothy, 74\b/g, "Dorothy, {{age}}"], [/Dorothy Ainsby, 74\./g, "Dorothy Ainsby, {{age}}."], ["A 74 year old woman", "A {{age}} year old woman"], ["74 year old female", "{{age}} year old female"],
    ["What could cause a 74 year old", "What could cause a {{age}} year old"],
    ["the hospital is 5 minutes away and the paramedics 70, so", "the hospital is {{transport}} minutes away and the paramedics {{backup_mins}}, so"],
    [/Cowell Hospital/g, HOSP],
    ...T.map(([a, b]) => [new RegExp("\\b" + a + "\\b", "g"), b]),
    ...C.crewSwaps,
    [/\bDorothy\b/g, "{{patient}}"], [/\bBill\b/g, "{{partner_name}}"]
  ],
  fields: [
    f.patient("Dorothy", "The patient stays a woman (the story uses she and her)."), f.age(74, 60, 95),
    { key: "partner_name", label: "Her husband's name", type: "text", default: "Bill", max: 20, group: "Patient", help: "He stays her husband (he and him), and makes the call." },
    { key: "town", label: "Town", type: "text", default: "Cowell", max: 30, group: "Place", help: "The patient and her husband live in this town." },
    f.station("Cowell", "The town you're paged in."),
    { key: "hospital", label: "Hospital", type: "text", default: "Cowell Hospital", max: 35, group: "Place" },
    f.transport(5), f.backup(70),
    f.dispatch("10:40", "08:00", "16:00", "A morning or afternoon call (08:00 to 16:00)."), f.response(6), ...f.crew()
  ],
  tries: [{ patient: "Joyce", age: 81, partner_name: "Alan", town: "Elliston", station: "Elliston", hospital: "Wudinna Hospital", transport: 45, backup_mins: 90, dispatch: "14:20", response: 9, clinician: "Pat" }]
});
