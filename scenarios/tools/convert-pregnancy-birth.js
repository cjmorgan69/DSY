// Run with: node scenarios/tools/convert-pregnancy-birth.js (writes the JSON files to /tmp/scenario-pregnancy-birth/).
// Emma stays a woman at 39 weeks with her second baby (she/her); Ben stays her partner (he/him). The booked hospital
// stays about 2 hours away and the drive from home about 15 minutes, so every clock time follows the page. An early-hours
// call: page 00:30 to 05:30. All three endings and the AR version are in the template.
const C = require("./convert.js"), f = C.f;
const T = [["0330", "{{t-25}}"], ["0355", "{{t+0}}"], ["0410", "{{t+15}}"], ["0413", "{{t+18}}"], ["0414", "{{t+19}}"], ["0420", "{{t+25}}"],
  ["0421", "{{t+26}}"], ["0424", "{{t+29}}"], ["0426", "{{t+31}}"], ["0427", "{{t+32}}"], ["0428", "{{t+33}}"], ["0429", "{{t+34}}"],
  ["0431", "{{t+36}}"], ["0446", "{{t+51}}"], ["0450", "{{t+55}}"]];
C.run({
  slug: "pregnancy-birth-ao", src: "modules/pregnancy-birth-ao/content.js",
  swaps: [
    ["paged from home in Elliston. Call sign EL181.", "paged from home in {{station}}. Call sign {{callsign}}."],
    [/paged from home in Elliston/g, "paged from home in {{station}}"],
    [/about 20 km from Elliston/g, "about 20 km from {{town}}"], ["near Elliston, 0355", "near {{town}}, 0355"],
    ["Her birth is booked at Port Lincoln Hospital, about 2 hours away.", "Her birth is booked at {{hospital}}, about 2 hours away."],
    ["\"Port Lincoln Hospital (booked): about 2 hours\"", "\"{{hospital}} (booked): about 2 hours\""],
    ["We're 2 hours from Port Lincoln Hospital, where she's booked.", "We're 2 hours from {{hospital}}, where she's booked."],
    ["Ambulance Officer from Elliston", "Ambulance Officer from {{station}}"],
    ["\"Load and go to Port Lincoln Hospital\"", "\"Load and go to {{hospital}}\""],
    [/Emma, 29\b/g, "Emma, {{age}}"], [/a 29 year old woman/g, "a {{age}} year old woman"], [/29 year old female/g, "{{age}} year old female"], [/"29 year old, 39 weeks/g, "\"{{age}} year old, 39 weeks"],
    ...T.map(([a, b]) => [new RegExp("\\b" + a + "\\b", "g"), b]),
    ...C.crewSwaps,
    [/\bEmma\b/g, "{{patient}}"], [/\bBen\b/g, "{{partner_name}}"]
  ],
  fields: [
    f.patient("Emma", "She stays at 39 weeks with her second baby (she and her)."), f.age(29, 18, 45),
    { key: "partner_name", label: "Her partner's name", type: "text", default: "Ben", max: 20, group: "Patient", help: "He stays her partner (he and him), and makes the call." },
    { key: "town", label: "Near which town", type: "text", default: "Elliston", max: 30, group: "Place", help: "The farmhouse is about 20 km from this town." },
    f.station("Elliston", "The town you're paged in, about 15 minutes away."),
    { key: "callsign", label: "Call sign", type: "text", default: "EL181", max: 8, group: "Place", help: "The team letters and 181 for a night job (e.g. LK181 for Lock)." },
    { key: "hospital", label: "Booked birthing hospital", type: "text", default: "Port Lincoln Hospital", max: 35, group: "Place", help: "The story has it about 2 hours away: that is why the birth happens at home." },
    f.dispatch("03:55", "00:30", "05:30", "An early-hours call (00:30 to 05:30)."), ...f.crew()
  ],
  tries: [{ patient: "Kate", age: 34, partner_name: "Sam", town: "Lock", station: "Lock", callsign: "LK181", hospital: "Port Lincoln Hospital", dispatch: "01:20", clinician: "Jo" }]
});
