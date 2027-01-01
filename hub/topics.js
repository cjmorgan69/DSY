/* DSY topic list: one entry per topic, used by the hub pages (/hub/, /hub/learn/, /hub/run/).
   Add a topic here when a module, walk-through or MDT job is made, and it appears on every page.
   module: folder under /microlearning/   walk: walk-through page (add ?mode=student for students)
   pov: first-person playable version (/pov/), if any; shown on Learn as an optional extra step
   mdt: job id in /mdt/jobs.js   stations: practical skills stations page, if any
   custom: slug in the scenario customiser (/scenarios/), if it can be customised
   pcr: job id in /tools/pcr/jobs.js (PCR trainer: write the patient care record after the walk-through)
   slides: classroom case-night deck (video, walk-through, MDT, PCR in one slide show), if any; a full https link
           (e.g. a SAAS Google Slides deck) opens as it is
   group: id in DSY_GROUPS (the category tiles on Run a session)
   module may be left out when a topic has only stations (the hub pages then show it as not made yet) */
window.DSY_TOPICS = [
  { id:'pregnancy-birth', group:'birth', title:'Pregnancy and birth', protocol:'CPP-059-AO', patient:'Emma, 29: 39 weeks, second baby, needing to push near Elliston',
    module:'pregnancy-birth', walk:'/modules/pregnancy-birth-ao/', pov:'/pov/pregnancy-birth/', mdt:'pregnancy', custom:'pregnancy-birth-ao', stations:'/stations/pregnancy-birth/', pcr:'emma', slides:'/classroom/pregnancy-birth/' },
  { id:'newborn-care', group:'birth', title:'Newborn care and resuscitation', protocol:'CPP-012-AO', patient:'Lucy, 31, and her baby: a fast birth south of Arno Bay, and he doesn\'t breathe',
    module:'newborn-care', walk:'/modules/newborn-care-ao/', mdt:'newborn', custom:'newborn-care-ao', stations:'/stations/newborn-care/', pcr:'newborn', slides:'/classroom/newborn-care/' },
  { id:'pph', group:'birth', title:'Postpartum haemorrhage', protocol:'CPP-053-AO', patient:'Megan, 34: a quick fourth birth in Streaky Bay, then the bleeding won\'t stop',
    module:'pph', walk:'/modules/pph-ao/', mdt:'pph', custom:'pph-ao', stations:'/stations/pph/', pcr:'megan', slides:'/classroom/pph/' },
  { id:'cardiac-arrest', group:'heart', title:'Cardiac arrest (adult)', protocol:'CPP-002-AO', patient:'Ross, 66: collapsed on the green at the Streaky Bay bowls club',
    module:'cardiac-arrest', walk:'/modules/cardiac-arrest-ao/', mdt:'cardiac-arrest', custom:'cardiac-arrest-ao', stations:'/stations/cardiac-arrest/', pcr:'ross', slides:'/classroom/cardiac-arrest/' },
  { id:'cardiac-arrest-paeds', group:'heart', title:'Cardiac arrest (children)', protocol:'CPP-043-AO', patient:'Archie, 2: pulled from the toddler pool at the Cummins swimming pool',
    module:'cardiac-arrest-paeds', walk:'/modules/cardiac-arrest-paeds-ao/', mdt:'cardiac-arrest-paeds', custom:'cardiac-arrest-paeds-ao', stations:'/stations/cardiac-arrest-paeds/', pcr:'archie', slides:'/classroom/cardiac-arrest-paeds/' },
  { id:'not-starting-cpr', group:'heart', title:'Not starting CPR', protocol:'CPP-020-AO', patient:'Keith, 79: found unresponsive in bed by his wife, Wudinna',
    module:'not-starting-cpr', walk:'/modules/not-starting-cpr-ao/', mdt:'not-starting-cpr', custom:'not-starting-cpr-ao', stations:'/stations/not-starting-cpr/', pcr:'keith', slides:'/classroom/not-starting-cpr/' },
  { id:'chest-pain', group:'heart', title:'Chest pain', protocol:'CPP-007-AO', patient:'Graham, 62: chest pain not settling with his own GTN',
    module:'chest-pain', walk:'/modules/chest-pain/', pov:'/pov/chest-pain/', mdt:'chest-pain', custom:'chest-pain-ao', stations:'/stations/chest-pain-acpo/', pcr:'graham', slides:'/classroom/chest-pain/' },
  { id:'asthma', group:'heart', title:'Asthma', protocol:'CPP-050-AO', patient:'Karen, 45: more severe asthma at 2 am',
    module:'asthma', walk:'/modules/asthma-ao/', mdt:'asthma', custom:'asthma-ao', stations:'/stations/asthma/', pcr:'karen', slides:'/classroom/asthma/' },
  { id:'anaphylaxis', group:'heart', title:'Anaphylaxis', protocol:'CPP-003-AO', patient:'David, 54: bee sting and an expired EpiPen',
    module:'anaphylaxis', walk:'/modules/anaphylaxis/', mdt:'anaphylaxis', custom:'anaphylaxis-ao', stations:'/stations/anaphylaxis/', pcr:'david', slides:'/classroom/anaphylaxis/' },
  { id:'stroke', group:'brain', title:'Stroke', protocol:'CPP-016-AO', patient:'Frank, 78: weakness and slurred speech at morning tea',
    module:'stroke', walk:'/modules/stroke-AO/', mdt:'stroke', custom:'stroke-ao', stations:'/stations/stroke/', pcr:'frank', slides:'/classroom/stroke/' },
  { id:'envenomation', group:'medical', title:'Snake bite', protocol:'CPP-008-AO', patient:'Greg, 52: brown snake bite to the leg',
    module:'envenomation', walk:'/modules/envenomation/', mdt:'envenomation', custom:'envenomation-ao', stations:'/stations/envenomation/', pcr:'greg', slides:'/classroom/envenomation/' },
  { id:'hypoglycaemia', group:'medical', title:'Hypoglycaemia', protocol:'CPP-009-AO', patient:'Ron, 67: confused and sweaty in the shed',
    module:'hypoglycaemia', walk:'/modules/hypoglycaemia-ao/', mdt:'hypo', custom:'hypoglycaemia-ao', stations:'/stations/hypoglycaemia/', pcr:'ron', slides:'/classroom/hypoglycaemia/' },
  { id:'sepsis', group:'medical', title:'Sepsis', protocol:'CPP-062-AO', patient:'Robert, 71: hot, confused and hard to rouse',
    module:'sepsis', walk:'/modules/sepsis/', mdt:'sepsis', custom:'sepsis-ao', stations:'/stations/sepsis/', pcr:'robert', slides:'/classroom/sepsis/' },
  { id:'pain', group:'trauma', title:'Pain management', protocol:'CPP-013-AO', patient:'Gary, 58: fall from a shed roof at dusk',
    module:'pain', walk:'/modules/pain-management/', mdt:'pain', custom:'pain-ao', stations:'/stations/pain/', pcr:'gary', slides:'/classroom/pain/' },
  { id:'acpo', group:'heart', title:'ACPO', protocol:'CPP-001-AO', patient:'Kevin, 72: woke at 0215 gasping',
    module:'acpo', walk:'/modules/APO/', mdt:'acpo', custom:'acpo-ao', stations:'/stations/chest-pain-acpo/', pcr:'kevin', slides:'/classroom/acpo/' },
  { id:'headache', group:'brain', title:'Headache', protocol:'CPP-061-AO', patient:'Ian, 62: sudden severe headache at the caravan park',
    module:'headache', walk:'/modules/headache%20-ao/', mdt:'headache', custom:'headache-ao', stations:'/stations/headache-nausea/', pcr:'ian', slides:'/classroom/headache/' },
  { id:'nausea', group:'medical', title:'Nausea and vomiting', protocol:'CPP-047-AO', patient:'Helen, 62: eight hours of vomiting',
    module:'nausea', walk:'/modules/nausea-vomiting/', mdt:'nausea', custom:'nausea-ao', stations:'/stations/headache-nausea/', pcr:'helen', slides:'/classroom/nausea/' },
  { id:'falls', group:'trauma', title:'Falls', protocol:'CPP-045-AO', patient:'Mavis, 81: a long lie on the bathroom floor, Cummins',
    module:'falls', walk:'/modules/falls-ao/', mdt:'falls', custom:'falls-ao', stations:'/stations/falls/', pcr:'mavis', slides:'/classroom/falls/' },
  { id:'burns', group:'trauma', title:'Burns', protocol:'CPP-006-AO', patient:'Daniel, 42: diesel flash burn to the face',
    module:'burns', walk:'/modules/burns/', mdt:'burns', custom:'burns-ao', stations:'/stations/burns/', pcr:'daniel', slides:'/classroom/burns/' },
  { id:'mva-baseline', group:'trauma', title:'Baseline obs at a high-speed MVA', protocol:'CPP-063-AO', patient:'Jason, 34: rollover near Cummins, walking and "fine"',
    module:'mva-baseline', walk:'/modules/mva-ao/', mdt:'mva', custom:'mva-ao', stations:'/stations/mva/', pcr:'jason', slides:'/classroom/mva-baseline/' },
  { id:'spinal', group:'trauma', title:'Spinal precautions', protocol:'CPP-018-AO', patient:'Neil, 67: ladder fall, walked to the kitchen table',
    module:'spinal', walk:'/modules/spinal-ao/', mdt:'spinal', stations:'/stations/spinal/', pcr:'neil', slides:'/classroom/spinal/' },
  { id:'dementia', group:'brain', title:'Dementia and changed behaviours', protocol:'CPP-017-AO', patient:'Jo-Anne, 84: doesn\'t recognise her husband tonight',
    module:'dementia', walk:'/modules/dementia-ao/', mdt:'dementia', custom:'dementia-ao', stations:'/stations/dementia/', pcr:'joanne', slides:'/classroom/dementia/' },
  { id:'bushfire', group:'safety', title:'Bushfire and burnover', protocol:'PRO-239', patient:'Crew safety on a fire day, and the burnover drill',
    module:'bushfire', stations:'/stations/burnover/', slides:'https://docs.google.com/presentation/d/1SQdORJyJlNf7aV2fLu5gcXrDIkWu7eLa/edit?usp=sharing' },
  { id:'health-checks', group:'safety', title:'Health checks for emergency services', protocol:'PRO-384', patient:'Fire standby: checking the firefighters off the line',
    stations:'/stations/health-checks/' },
  { id:'refusal', group:'decisions', title:'Refusal against advice', protocol:'CPP-056-AO', patient:'Sam, 38: a hypo who tells the crew to get out, then still refuses',
    module:'refusal', walk:'/modules/refusal-ao/', mdt:'refusal', custom:'refusal-ao', stations:'/stations/refusal/', pcr:'sam', slides:'/classroom/refusal/' },
  { id:'seizures', group:'brain', title:'Seizures', protocol:'CPP-014-AO', patient:'Josh, 27: seizing again at a 21st in a shearing shed near Cleve',
    module:'seizures', walk:'/modules/seizures-ao/', mdt:'seizures', custom:'seizures-ao', stations:'/stations/seizures/', pcr:'josh', slides:'/classroom/seizures/' },
  { id:'amputation', group:'trauma', title:'Amputation and haemorrhage', protocol:'CPP-042-AO', patient:'Tom, 46: hand caught in a grain auger north of Kimba',
    module:'amputation', walk:'/modules/amputation-ao/', mdt:'amputation', custom:'amputation-ao', stations:'/stations/amputation/', pcr:'tom', slides:'/classroom/amputation/' },
  { id:'overdose', group:'medical', title:'Narcotic overdose', protocol:'CPP-011-AO', patient:'Dorothy, 74: hard to wake after a change to her pain patches',
    module:'overdose', walk:'/modules/overdose-ao/', mdt:'overdose', custom:'overdose-ao', stations:'/stations/overdose/', pcr:'dorothy', slides:'/classroom/overdose/' }
];

/* Categories on Run a session (11 Nov 2026, owner). */
window.DSY_GROUPS = [
  { id:'heart', title:'Cardiac and respiratory' },
  { id:'trauma', title:'Trauma and injury' },
  { id:'brain', title:'Brain and behaviour' },
  { id:'medical', title:'Medical' },
  { id:'birth', title:'Birth and newborns' },
  { id:'decisions', title:'Decisions' },
  { id:'safety', title:'Crew safety' }
];

/* AO protocols with no DSY topic yet, shown as "Coming soon" under their category.
   Move one into DSY_TOPICS (with its group) when its module or scenario is made.
   Full list of the 34 AO protocols: .claude/references/ao-protocols.md */
window.DSY_PLANNED = [
  { group:'trauma', title:'Chest trauma', protocol:'CPP-158-AO' },
  { group:'medical', title:'Hypothermia (severe and unresponsive)', protocol:'CPP-019-AO' },
  { group:'medical', title:'Button battery ingestion', protocol:'CPP-065-AO' },
  { group:'decisions', title:'Treat and refer', protocol:'CPP-055-AO' },
  { group:'decisions', title:'Prolonged care', protocol:'CPP-063-AO' },
  { group:'decisions', title:'Transfer of patients exceeding AO scope', protocol:'CPP-015-AO' }
];
