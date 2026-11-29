// Run with: node scenarios/tools/convert-cardiac-arrest.js (writes the JSON files to /tmp/scenario-cardiac-arrest/).
// Ross stays a man (he/him); his wife Carol stays "wife" and she/her. A Saturday afternoon game of bowls, so the page
// time is limited to 12:00 to 17:30. The drive stays about 8 minutes, so every clock time follows the page (the story's
// "28 minutes since the collapse" stays true). Dave, the Regional Team Leader, keeps his name. The three endings and the
// AR version are all in the template (the swaps apply to all of them).
const C = require("./convert.js"), f = C.f;
const HOSP = "{{hospital}}";
// clock times, all page-relative: collapse 1408, page 1411, arrival 1419, consult 1426, cease 1436, ROSC 1429, en route 1440
const T = [["1408", "{{t-3}}"], ["1409", "{{t-2}}"], ["1411", "{{t+0}}"], ["1412", "{{t+1}}"], ["1419", "{{t+8}}"], ["1420", "{{t+9}}"],
  ["1421", "{{t+10}}"], ["1424", "{{t+13}}"], ["1425", "{{t+14}}"], ["1426", "{{t+15}}"], ["1427", "{{t+16}}"], ["1429", "{{t+18}}"],
  ["1431", "{{t+20}}"], ["1432", "{{t+21}}"], ["1434", "{{t+23}}"], ["1435", "{{t+24}}"], ["1436", "{{t+25}}"], ["1440", "{{t+29}}"]];
C.run({
  slug: "cardiac-arrest-ao", src: "modules/cardiac-arrest-ao/content.js",
  swaps: [
    ["Streaky Bay Hospital: about 5 minutes from the club", HOSP + ": about {{transport}} minutes from the club"],
    ["Paramedic crew from Ceduna: about 50 minutes.", "Paramedic crew from {{backup_from}}: about {{backup_mins}} minutes."],
    ["The paramedic crew from Ceduna is about 50 minutes away.", "The paramedic crew from {{backup_from}} is about {{backup_mins}} minutes away."],
    [/The Ceduna crew is also coming, about 50 minutes/g, "The {{backup_from}} crew is also coming, about {{backup_mins}} minutes"],
    ["paged from home in Streaky Bay. Call sign SB81.", "paged from home in {{station}}. Call sign {{callsign}}."],
    [/paged from home in Streaky Bay/g, "paged from home in {{station}}"],
    [/a second Streaky Bay crew/g, "a second {{station}} crew"],
    [/is in Streaky Bay: he's on his way/g, "is in {{town}}: he's on his way"],
    [/Streaky Bay Hospital/g, HOSP],
    [/Streaky Bay bowls club/g, "{{town}} bowls club"],
    [/Ross, 66\b/g, "Ross, {{age}}"], [/A 66 year old man/g, "A {{age}} year old man"], [/66 year old male/g, "{{age}} year old male"],
    [/\bCeduna\b/g, "{{backup_from}}"],
    ...T.map(([a, b]) => [new RegExp("\\b" + a + "\\b", "g"), b]),
    ...C.crewSwaps,
    [/\bRoss\b/g, "{{patient}}"], [/\bCarol\b/g, "{{partner_name}}"]
  ],
  fields: [
    f.patient("Ross", "The patient stays a man (the story uses he and him)."), f.age(66, 45, 85),
    { key: "partner_name", label: "His wife's name", type: "text", default: "Carol", max: 20, group: "Patient", help: "She stays his wife (she and her)." },
    { key: "town", label: "Town", type: "text", default: "Streaky Bay", max: 30, group: "Place", help: "The bowls club is in this town." },
    f.station("Streaky Bay", "The town you're paged in."),
    { key: "callsign", label: "Call sign", type: "text", default: "SB81", max: 8, group: "Place", help: "Day call sign: the team letters and 81 (e.g. CL81 for Cleve)." },
    { key: "hospital", label: "Hospital", type: "text", default: "Streaky Bay Hospital", max: 35, group: "Place" },
    f.transport(5),
    { key: "backup_from", label: "Paramedic crew comes from", type: "text", default: "Ceduna", max: 30, group: "Place" },
    Object.assign(f.backup(50), { min: 40, help: "At least 40: the story has them still more than half an hour away at the consult." }),
    f.dispatch("14:11", "12:00", "17:30", "A Saturday afternoon game (12:00 to 17:30). The drive stays about 8 minutes."), ...f.crew()
  ],
  tries: [{ patient: "Keith", age: 72, partner_name: "Ann", town: "Cleve", station: "Cleve", callsign: "CL81", hospital: "Cleve Hospital", transport: 10, backup_from: "Port Lincoln", backup_mins: 75, dispatch: "13:05", clinician: "Jo" }]
});
