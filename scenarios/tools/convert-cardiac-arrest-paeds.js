// Run with: node scenarios/tools/convert-cardiac-arrest-paeds.js (writes the JSON files to /tmp/scenario-cardiac-arrest-paeds/).
// Archie stays a 2 year old boy (about 12 kg: the i-gel size, the pads and the CPR depend on it), so his age is fixed.
// His mother Jess stays his mother (she/her). The town has a swimming pool and a hospital about 3 minutes away; the drive
// from home stays about 5 minutes, so every clock time follows the page. A summer pool day: page 10:00 to 18:30. All
// three endings and the AR version are in the template.
const C = require("./convert.js"), f = C.f;
const HOSP = "{{hospital}}";
// clock times, all page-relative: found 1510, page 1512, pool AED 1513, arrival 1517 ... re-arrest 1528, hospital 1529-1532
const T = [["1510", "{{t-2}}"], ["1512", "{{t+0}}"], ["1517", "{{t+5}}"], ["1518", "{{t+6}}"], ["1519", "{{t+7}}"], ["1520", "{{t+8}}"],
  ["1521", "{{t+9}}"], ["1523", "{{t+11}}"], ["1524", "{{t+12}}"], ["1525", "{{t+13}}"], ["1526", "{{t+14}}"], ["1527", "{{t+15}}"],
  ["1528", "{{t+16}}"], ["1529", "{{t+17}}"], ["1530", "{{t+18}}"], ["1532", "{{t+20}}"]];
C.run({
  slug: "cardiac-arrest-paeds-ao", src: "modules/cardiac-arrest-paeds-ao/content.js",
  swaps: [
    ["paged from home in Cummins. Call sign CU81.", "paged from home in {{station}}. Call sign {{callsign}}."],
    [/paged from home in Cummins/g, "paged from home in {{station}}"],
    [/Cummins Hospital/g, HOSP],
    [/the Cummins swimming pool/g, "the {{town}} swimming pool"], [/Cummins swimming pool\./g, "{{town}} swimming pool."],
    [/the Cummins pool/g, "the {{town}} pool"],
    [/Port Lincoln/g, "{{backup_from}}"],
    ...T.map(([a, b]) => [new RegExp("\\b" + a + "\\b", "g"), b]),
    ...C.crewSwaps,
    [/\bArchie\b/g, "{{patient}}"], [/\bJess\b/g, "{{partner_name}}"], [/\bMia\b/g, "{{lifeguard}}"]
  ],
  fields: [
    f.patient("Archie", "He stays a 2 year old boy (about 12 kg): the airway size and the pads depend on it."),
    { key: "partner_name", label: "His mother's name", type: "text", default: "Jess", max: 20, group: "Patient", help: "She stays his mother (she and her)." },
    { key: "lifeguard", label: "The lifeguard's name", type: "text", default: "Mia", max: 20, group: "Patient", help: "She stays a 17 year old lifeguard (she and her)." },
    { key: "town", label: "Town with the swimming pool", type: "text", default: "Cummins", max: 30, group: "Place" },
    f.station("Cummins", "The town you're paged in, about 5 minutes from the pool."),
    { key: "callsign", label: "Call sign", type: "text", default: "CU81", max: 8, group: "Place", help: "The team letters and 81 for a day job (e.g. TB81 for Tumby Bay)." },
    { key: "hospital", label: "Hospital", type: "text", default: "Cummins Hospital", max: 35, group: "Place", help: "The story has it about 3 minutes from the pool." },
    { key: "backup_from", label: "Paramedic crew comes from", type: "text", default: "Port Lincoln", max: 30, group: "Place" },
    f.dispatch("15:12", "10:00", "18:30", "A pool day (10:00 to 18:30)."), ...f.crew()
  ],
  tries: [{ patient: "Leo", partner_name: "Kate", lifeguard: "Zoe", town: "Tumby Bay", station: "Tumby Bay", callsign: "TB81", hospital: "Tumby Bay Hospital", backup_from: "Port Lincoln", dispatch: "11:05", clinician: "Jo" }]
});
