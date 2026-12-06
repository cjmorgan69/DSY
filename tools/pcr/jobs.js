/* Jobs for the PCR trainer (/tools/pcr/): one per DSY walk-through, written up as a crew might write it. The student
   works through the walk-through first, then writes the card. sections = the free-text parts (pc, phx, medn, hx, oa, cns,
   skin, cvs, resp, pain, survey, care); text = the other boxes; reveal = what the help sheet shows for boxes that are
   ticks or blank; tips = a note under a section's possible entry. The scenarios are DSY-written training material, not real patients.
   Free text layout (owner, 6 Nov 2026, from the PCR guide card): presenting complaint, then PHx, Med'n, Hx, O/A, each
   followed by a blank line; O/E with CNS, SKIN, CVS, RESP and PAIN each on its own line, normal findings written too
   (e.g. 'nil resp distress'); 2* SURVEY only when trauma is involved. */
window.PCR_JOBS = {
  mavis: {
    label: 'Mavis, 81: falls (AO)',
    short: 'Mavis',
    walk: '/modules/falls-ao/',
    note: 'Main path: she is transported to Cummins Hospital.',
    // From /modules/falls-ao/ (main path: transport to Cummins Hospital). Times 0640, 0710 and 0715 are filled in by DSY
    // between the times the walk-through gives (arrival 0638, obs 0646, Raizer 0702, sitting obs 0704, lying 0708, handover 0728).
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Fall with long lie (~3.5 hrs). ?Medical cause: dizzy with BP drop on sitting up, perindopril increased last week.',
      recommendation:
        'Transported to Cummins Hospital. Nil injury found. Became dizzy + pale sitting up (BP 132 lying, 104 sitting), ' +
        'same feeling as just before the fall. Temp 35.4 on the floor. Needs review of cause of fall, warming + pressure care ' +
        '(Braden 14, red skin sacrum + heels). Handed over to nurse in charge 0728 (ISBAR).',
      braden: '14',
      ground: '~3.5 hrs'
    },
    sections: {
      pc: 'Fall at home ~0300, long lie ~3.5 hrs, unable to get up.',
      phx: 'HTN, high cholesterol, OA knees. 2nd fall this year (garden, March, nil injury). Walking frame indoors. Lives alone.',
      medn: 'Perindopril (dose increased by GP last week), atorvastatin, paracetamol. Nil anticoagulants (med box checked).',
      hx: 'Got up to toilet ~0300, "my feet went from under me". Denies head strike. Unable to get up. Pressed pendant 0624.',
      oa: '81F lying on her back on bathroom floor between toilet and bath, nightie + towel over her, shivering. House cold. Incontinent of urine, nightie damp. Alert, talking, apologetic, wants to get up.',
      cns: 'A on AVPU, GCS 15, oriented, recalls events. PEARL. Moves all 4 limbs.',
      skin: 'Cool, normal colour, hands + feet cold. Red skin over sacrum + both heels.',
      cvs: 'Pulse 82 regular, strong. BP 132/78. Peripheral pulses present. Nil blood loss.',
      resp: 'RR 16, nil resp distress, normal effort, chest rise equal L + R. SpO2 95% RA.',
      pain: 'Nil pain, 0/10.',
      survey: 'Head/neck NAD, nil neck pain. Chest/back NAD, nil spinal pain. Abdo NAD. Hips/pelvis NAD, legs straight. Limbs NAD.',
      care: 'Mobility (CPPRO-001) lying: SLR yes, head lift yes, rolls with help, unable to bridge. Raizer lift to sitting 0702. ~1 min later pale, dizzy ("swimmy"), BP 104/66 P 98. States same feeling getting off the toilet just before the fall. Raizer lowered, sx settled. 0708 BP 126/76 P 86. Not stood. Transport.\n\nBraden 14 (medium risk). Wet nightie off, skin dried, dry clothes + fresh pad. Slide sheet to stretcher, kept warm. Med box, glasses + frame with pt. Daughter Sue (Port Lincoln) informed.'
    },
    tips: {
      oa: 'Subjective: any words that paint the same picture are right.',
      survey: 'A fall counts as trauma, so the head to toe goes in, even with nil found.',
      care: 'Times and wording will differ. The key facts: the mobility result, the BP drop and dizziness sitting up, her comment about the fall, and the skin care.',
      provisional: 'Other fair answers: "Fall, ?postural hypotension", "Fall with long lie, ?medication related". Keep the "?" when you can\'t confirm it.'
    },
    reveal: {
      pi: 'Braden score 14. PI risk: Medium (13 to 14 on CTL-010). Prevention in the clinical text: dry clothes, fresh pad, slide sheet, small position changes.',
      falls: 'Length of time on the ground: ~3.5 hrs. Mobility assessment completed: Y. Falls risk and referral: left blank: she is transported, so the FROP screen and referral are for the hospital (the stay-home variation does them).',
      body: 'PI on the back figure: sacrum and both heels (red skin).',
      ecg: 'Nothing: no ECG on this job.',
      info: 'Not ticked: she is transported.',
      consult: 'Not ticked: no EOC Clinician consult on the main path.'
    },
    ticks: ['medsHanded', 'piMed', 'mobY'],
    obs: [
      { time: '0646', rr: 16, o2: 'RA', spo2: 95, bp: '132/78', hr: 82, temp: 35.4, gcs: 15, evm: [4, 5, 6], pupils: ['+', '+'], pain: 0, bgl: 5.6 },
      { time: '0704', rr: 18, o2: 'RA', spo2: 95, bp: '104/66', hr: 98, temp: 35.5, gcs: 15, evm: [4, 5, 6] },
      { time: '0708', bp: '126/76', hr: 86 }
    ],
    drugs: [
      ['0640', 'Blankets, warming'],
      ['0646', 'Obs + BGL (on floor)'],
      ['0652', 'Mobility assessment (lying)'],
      ['0702', 'Raizer lift to sitting'],
      ['0704', 'Dizzy: Raizer lowered'],
      ['0710', 'Dry clothes, fresh pad'],
      ['0715', 'Slide sheet to stretcher'],
      ['0728', 'Handover Cummins Hosp']
    ],
    marks: [['back', 50, 112, 'PI', 7], ['back', 43, 242, 'PI', -6], ['back', 57, 242, 'PI', 7]]
  },

  graham: {
    label: 'Graham, 62: chest pain (AO)',
    short: 'Graham',
    walk: '/modules/chest-pain/',
    // From /modules/chest-pain/. Times 2137 (oxygen) and 2155 (depart) are DSY's; the rest are the walk-through's.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: '?Acute coronary syndrome (suspected cardiac ischaemia): chest pain not settling with own GTN.',
      recommendation: 'Transported to Cleve Hospital ED. Aspirin 300 mg 2136, GTN 2138 (3 doses incl. 2 own sprays). Pain 8/10 to 5/10, not resolved. EOC Clinician consulted 2144: nil further GTN, transport. Headache since GTN. Needs ongoing cardiac monitoring + review. Handed over 2210 (ISBAR).',
      ecg: 'Sinus rhythm (4-lead), unchanged throughout. 12-lead not available.'
    },
    sections: {
      pc: 'Central chest pressure ~45 min, radiating to L arm + jaw, not settling with own GTN.',
      phx: 'Angina (4 yrs), HTN, high cholesterol.',
      medn: 'Aspirin 100 mg daily, atorvastatin, metoprolol, perindopril, own GTN spray. Nil PDE-5 inhibitors (pt + wife).',
      hx: 'Watching TV ~2050, onset of heavy, weight-like central chest pressure at rest. "Worse than my usual angina." Own GTN spray x2 over 30 min: little relief, then pain returned. Nausea (nil vomiting), sweating, mildly SOB. Wife called SAAS. Last meal 1830.',
      oa: '62M sitting upright in a recliner in a well-lit lounge, pale and still, one hand flat on his sternum. Own GTN spray on the armrest. Wife at the door, anxious.',
      cns: 'A on AVPU, GCS 15, oriented, recalls events. Speech normal.',
      skin: 'Pale, sweaty (diaphoretic).',
      cvs: 'Pulse 92 regular. BP 138/86. ECG sinus rhythm. Nil blood loss.',
      resp: 'RR 20, mildly SOB, speaking full sentences, nil resp distress. SpO2 94% RA, 96% on NC.',
      pain: 'Central heavy pressure, radiating to L arm + jaw, onset at rest ~2045, 8/10. After GTN 6/10, on arrival at hospital 5/10.',
      survey: '',
      care: 'Aspirin 300 mg chewed 2136. NC O2 for SpO2 94%. GTN limits checked aloud (SBP 138, HR 92, nil PDE-5): GTN 400 microg SL spray 2138. 2142 BP 118/74, HR 88, pain 6/10, mild headache.\nEOC Clinician 2144: counted 3 GTN doses, nil further GTN, transport now, call back if BP/HR outside limits or pain changes. Carry chair (stand + pivot), stretcher, monitor + O2 on, kept warm. Obs every 3-5 min en route, stable.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      care: 'GTN: a 300 microg tablet SL is also right (lead instructor: either while SAAS changes back to the spray). Your oxygen flow may differ: the walk-through only says "nasal cannula to bring SpO2 above 94%".',
      provisional: 'Also fair: "Chest pain, ?cardiac ischaemia". Keep the "?".'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'P on the front of the chest, centre (pain), with the radiation to the left arm and jaw described in the text.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 2144.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '2135', rr: 20, o2: 'RA', spo2: 94, bp: '138/86', hr: 92, temp: 36.4, gcs: 15, evm: [4, 5, 6], pain: 8, bgl: 7.2 },
      { time: '2142', rr: 18, o2: 'NC', spo2: 96, bp: '118/74', hr: 88, pain: 6 },
      { time: '2208', rr: 16, o2: 'NC', spo2: 97, bp: '122/76', hr: 84, pain: 5 }
    ],
    drugs: [
      ['2135', 'Monitor, 4-lead ECG: sinus'],
      ['2136', 'Aspirin (chewed)', '300', 'mg', 'Oral'],
      ['2137', 'Oxygen', '', '', 'Nasal cannula'],
      ['2138', 'GTN spray', '400', 'microg', 'Sublingual'],
      ['2144', 'EOC Clinician consult'],
      ['2155', 'Carry chair to stretcher'],
      ['2210', 'Handover regional ED']
    ],
    marks: [['front', 50, 50, 'P', 6]]
  },

  grahamAR: {
    label: 'Graham, 62: chest pain (AR)',
    short: 'Graham (AR)',
    walk: '/modules/chest-pain/?scope=ar',
    walkStudent: '/modules/chest-pain/?scope=ar&mode=student',
    // The Ambulance Responder version of Graham (CPP-029-AR): clinical support requested 2136, EOC Clinician 2137 advises one
    // GTN dose (three with his two sprays), updated 2144: no further GTN, transport to Cleve, clinical support cancelled.
    // Times 2137 (oxygen) and 2155 (depart) are DSY's; the rest are the AR walk-through's.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: '?Acute coronary syndrome (suspected cardiac ischaemia): chest pain not settling with own GTN.',
      recommendation: 'Transported to Cleve Hospital ED on EOC Clinician advice (2144, clinical support cancelled). Aspirin 300 mg 2136, GTN 2138 on EOC Clinician advice (2137; 3 doses incl. 2 own sprays). Pain 8/10 to 5/10, not resolved. Headache since GTN. Needs ongoing cardiac monitoring + review. Handed over 2210 (ISBAR).',
      ecg: 'Sinus rhythm (4-lead), unchanged throughout. 12-lead not available.'
    },
    sections: {
      pc: 'Central chest pressure ~45 min, radiating to L arm + jaw, not settling with own GTN.',
      phx: 'Angina (4 yrs), HTN, high cholesterol.',
      medn: 'Aspirin 100 mg daily, atorvastatin, metoprolol, perindopril, own GTN spray. Nil PDE-5 inhibitors (pt + wife).',
      hx: 'Watching TV ~2050, onset of heavy, weight-like central chest pressure at rest. "Worse than my usual angina." Own GTN spray x2 over 30 min: little relief, then pain returned. Nausea (nil vomiting), sweating, mildly SOB. Wife called SAAS. Last meal 1830.',
      oa: '62M sitting upright in a recliner in a well-lit lounge, pale and still, one hand flat on his sternum. Own GTN spray on the armrest. Wife at the door, anxious.',
      cns: 'A on AVPU, GCS 15, oriented, recalls events. Speech normal.',
      skin: 'Pale, sweaty (diaphoretic).',
      cvs: 'Pulse 92 regular. BP 138/86. ECG sinus rhythm. Nil blood loss.',
      resp: 'RR 20, mildly SOB, speaking full sentences, nil resp distress. SpO2 94% RA, 96% on NC.',
      pain: 'Central heavy pressure, radiating to L arm + jaw, onset at rest ~2045, 8/10. After GTN 6/10, on arrival at hospital 5/10.',
      survey: '',
      care: 'Aspirin 300 mg chewed 2136. Clinical support requested 2136. NC O2 for SpO2 94%. EOC Clinician 2137 (own sprays x2, obs, nil PDE-5): one GTN dose advised, repeated back. GTN limits checked aloud (SBP 138, HR 92, nil PDE-5): GTN 400 microg SL spray 2138. 2142 BP 118/74, HR 88, pain 6/10, mild headache.\nEOC Clinician updated 2144: 3 GTN doses in total, nil further GTN, transport to Cleve Hospital, clinical support cancelled, call back if BP/HR outside limits or pain changes. Carry chair (stand + pivot), stretcher, monitor + O2 on, kept warm. Obs every 3-5 min en route, stable.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      care: 'At AR level every GTN dose is on EOC Clinician advice: write the consult time and what was advised before the dose. GTN: a 300 microg tablet SL is also right (lead instructor: either while SAAS changes back to the spray). Your oxygen flow may differ: the walk-through only says "nasal cannula to bring SpO2 above 94%".',
      provisional: 'Also fair: "Chest pain, ?cardiac ischaemia". Keep the "?".'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'P on the front of the chest, centre (pain), with the radiation to the left arm and jaw described in the text.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 2137 and updated at 2144.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '2135', rr: 20, o2: 'RA', spo2: 94, bp: '138/86', hr: 92, temp: 36.4, gcs: 15, evm: [4, 5, 6], pain: 8, bgl: 7.2 },
      { time: '2142', rr: 18, o2: 'NC', spo2: 96, bp: '118/74', hr: 88, pain: 6 },
      { time: '2208', rr: 16, o2: 'NC', spo2: 97, bp: '122/76', hr: 84, pain: 5 }
    ],
    drugs: [
      ['2135', 'Monitor, 4-lead ECG: sinus'],
      ['2136', 'Aspirin (chewed)', '300', 'mg', 'Oral'],
      ['2136', 'Clinical support requested'],
      ['2137', 'Oxygen', '', '', 'Nasal cannula'],
      ['2137', 'EOC Clinician: 1 GTN dose'],
      ['2138', 'GTN spray (EOC advice)', '400', 'microg', 'Sublingual'],
      ['2144', 'EOC: transport, clin support cancelled'],
      ['2155', 'Carry chair to stretcher'],
      ['2210', 'Handover regional ED']
    ],
    marks: [['front', 50, 50, 'P', 6]]
  },

  karen: {
    label: 'Karen, 45: asthma (AO)',
    short: 'Karen',
    walk: '/modules/asthma-ao/',
    // From /modules/asthma-ao/. Obs times 0227, 0248 and 0320 are DSY's (arrival about 0227; 20 min after the neb; pre-arrival).
    text: {
      allergies: 'Penicillin (rash)',
      communicable: 'Nil known',
      provisional: 'Acute asthma, more severe (CTL-071). Triggers: URTI, dust, preventer ran out.',
      recommendation: 'Transported to Cummins Hospital ED. Improved after neb + MDI/spacer but not at baseline: needs O2 + ongoing monitoring, and review of her preventer (Seretide ran out 2 wks ago). Handed over 0325 (ISBAR).',
      ecg: 'Sinus tachycardia (3-lead) on arrival.'
    },
    sections: {
      pc: 'Acute SOB + wheeze ~30 min, nil relief from own Ventolin. Known asthmatic.',
      phx: 'Asthma since age 12, 2 ED presentations this year, nil ICU admissions. Mild eczema. URTI 3 days.',
      medn: 'Seretide 250/25 preventer (ran out 2 wks ago), Ventolin 100 microg MDI.',
      hx: 'Woke ~0145 SOB, chest tightness + wheeze worsening over 30 min. Own Ventolin ~8 puffs (no spacer), nil relief. Cleaning a dusty shed yesterday. Nil chest pain, fever, productive cough. Nil new food, medicine, bite or sting. Husband called SAAS.',
      oa: '45F sitting bolt upright on the edge of the bed, leaning forward on her arms. Audible wheeze from the hallway. Working hard to breathe. Husband at the door, worried.',
      cns: 'A on AVPU, GCS 15, alert, oriented, anxious + distressed.',
      skin: 'Pale, mildly sweaty. Nil rash, nil swelling of lips, tongue or throat.',
      cvs: 'Pulse 118, fast, regular. BP 140/88. Nil oedema.',
      resp: 'RR 28, speaking in short phrases. Bilateral exp wheeze (some insp), reduced air entry both sides, accessory muscle use. Airway patent, nil stridor. SpO2 91% RA. Not cyanosed, not drowsy.',
      pain: 'Chest tightness. Nil chest pain.',
      survey: '',
      care: 'More severe asthma (phrases, distressed). Anaphylaxis considered: nil signs, nil new exposure. Clinical support requested 0225 (paramedic 50 min). Neb salbutamol 5 mg + ipratropium 500 microg, O2 6-8 L/min, sitting upright 0228. EOC Clinician consulted 0235.\n0248: speaking short sentences, RR 22, SpO2 95%, mild accessory muscle use, wheeze reduced. Mild tremor, dry mouth. EOC Clinician advice repeated back: salbutamol MDI + spacer, O2 4 L/min NC, given 0300 en route. Carry chair upright, stretcher fully upright.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      pain: 'No pain score recorded in the walk-through. Writing what she has and hasn\'t got is still evidence.',
      care: 'The walk-through doesn\'t give the MDI puff count: write the dose the EOC Clinician advised. 12 puffs (1200 microg) is the CPPRO-012 dose for 6 years and over.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 0235.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '0227', rr: 28, o2: 'RA', spo2: 91, bp: '140/88', hr: 118, temp: 36.8, gcs: 15, evm: [4, 5, 6] },
      { time: '0248', rr: 22, o2: '8', spo2: 95, bp: '132/82', hr: 106 },
      { time: '0320', rr: 20, o2: '4', spo2: 96, bp: '128/80', hr: 98 }
    ],
    drugs: [
      ['0225', 'Clinical support requested'],
      ['0228', 'Salbutamol', '5', 'mg', 'Nebuliser'],
      ['0228', 'Ipratropium', '500', 'microg', 'Nebuliser'],
      ['0228', 'Oxygen (neb)', '6-8', 'L/min', 'Mask'],
      ['0235', 'EOC Clinician consult'],
      ['0300', 'Salbutamol (EOC advice)', '12', 'puffs', 'MDI + spacer'],
      ['0300', 'Oxygen', '4', 'L/min', 'Nasal cannula'],
      ['0325', 'Handover country ED']
    ],
    marks: []
  },

  karenAR: {
    label: 'Karen, 45: asthma (AR)',
    short: 'Karen (AR)',
    walk: '/modules/asthma-ao/?scope=ar',
    walkStudent: '/modules/asthma-ao/?scope=ar&mode=student',
    // The Ambulance Responder version of Karen (CPP-048-AR): the same job to 0248, then the EOC Clinician (0250) advises a repeat
    // salbutamol MDI dose with O2 4 L/min via nasal cannula, transport to Cummins Hospital and cancels clinical support (owner,
    // 28 Nov 2026). Times 0250 and 0255 are DSY's; the rest as the AO job.
    text: {
      allergies: 'Penicillin (rash)',
      communicable: 'Nil known',
      provisional: 'Acute asthma, more severe (CTL-083). Triggers: URTI, dust, preventer ran out.',
      recommendation: 'Transported to Cummins Hospital ED on EOC Clinician advice (0250, clinical support cancelled). Improved after neb + MDI/spacer but not at baseline: needs O2 + ongoing monitoring, and review of her preventer (Seretide ran out 2 wks ago). Handed over 0325 (ISBAR).',
      ecg: 'Sinus tachycardia (3-lead) on arrival.'
    },
    sections: {
      pc: 'Acute SOB + wheeze ~30 min, nil relief from own Ventolin. Known asthmatic.',
      phx: 'Asthma since age 12, 2 ED presentations this year, nil ICU admissions. Mild eczema. URTI 3 days.',
      medn: 'Seretide 250/25 preventer (ran out 2 wks ago), Ventolin 100 microg MDI.',
      hx: 'Woke ~0145 SOB, chest tightness + wheeze worsening over 30 min. Own Ventolin ~8 puffs (no spacer), nil relief. Cleaning a dusty shed yesterday. Nil chest pain, fever, productive cough. Nil new food, medicine, bite or sting. Husband called SAAS.',
      oa: '45F sitting bolt upright on the edge of the bed, leaning forward on her arms. Audible wheeze from the hallway. Working hard to breathe. Husband at the door, worried.',
      cns: 'A on AVPU, GCS 15, alert, oriented, anxious + distressed.',
      skin: 'Pale, mildly sweaty. Nil rash, nil swelling of lips, tongue or throat.',
      cvs: 'Pulse 118, fast, regular. BP 140/88. Nil oedema.',
      resp: 'RR 28, speaking in short phrases. Bilateral exp wheeze (some insp), reduced air entry both sides, accessory muscle use. Airway patent, nil stridor. SpO2 91% RA. Not cyanosed, not drowsy.',
      pain: 'Chest tightness. Nil chest pain.',
      survey: '',
      care: 'More severe asthma (phrases, distressed). Anaphylaxis considered: nil signs, nil new exposure. Clinical support requested 0225 (paramedic 50 min). Neb salbutamol 5 mg + ipratropium 500 microg, O2 6-8 L/min, sitting upright 0228. EOC Clinician consulted 0235 (treatment + transport).\n0248: speaking short sentences, RR 22, SpO2 95%, mild accessory muscle use, wheeze reduced. Mild tremor, dry mouth. EOC Clinician updated 0250, advice repeated back: salbutamol MDI + spacer, O2 4 L/min NC, transport to Cummins Hospital, clinical support cancelled. Carry chair upright, stretcher fully upright, depart 0255. Salbutamol MDI + spacer given 0300 en route.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      pain: 'No pain score recorded in the walk-through. Writing what she has and hasn\'t got is still evidence.',
      care: 'Record the EOC Clinician\'s advice and the time: the repeat dose, the transport, and that clinical support was cancelled. The walk-through doesn\'t give the MDI puff count: write the dose the EOC Clinician advised.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 0235 and updated at 0250.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '0227', rr: 28, o2: 'RA', spo2: 91, bp: '140/88', hr: 118, temp: 36.8, gcs: 15, evm: [4, 5, 6] },
      { time: '0248', rr: 22, o2: '8', spo2: 95, bp: '132/82', hr: 106 },
      { time: '0320', rr: 20, o2: '4', spo2: 96, bp: '128/80', hr: 98 }
    ],
    drugs: [
      ['0225', 'Clinical support requested'],
      ['0228', 'Salbutamol', '5', 'mg', 'Nebuliser'],
      ['0228', 'Ipratropium', '500', 'microg', 'Nebuliser'],
      ['0228', 'Oxygen (neb)', '6-8', 'L/min', 'Mask'],
      ['0235', 'EOC Clinician consult'],
      ['0250', 'EOC: repeat dose, transport, clin support cancelled'],
      ['0255', 'Depart scene'],
      ['0300', 'Salbutamol (EOC advice)', '12', 'puffs', 'MDI + spacer'],
      ['0300', 'Oxygen', '4', 'L/min', 'Nasal cannula'],
      ['0325', 'Handover country ED']
    ],
    marks: []
  },

  frank: {
    label: 'Frank, 78: stroke (AO)',
    short: 'Frank',
    walk: '/modules/stroke-AO/',
    // From /modules/stroke-AO/. The walk-through gives no clock times: onset 1015 and every time on this card are DSY's.
    note: 'The walk-through has no clock times, so the times on this card are made up: use your own.',
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Suspected acute stroke (R face, arm, leg weakness + slurred speech). Code Stroke.',
      recommendation: 'Code Stroke: ROSIER +4, ACT negative, onset 1015 (witnessed, wife), independent before. EOC Clinician authorised direct transport to Port Lincoln Hospital STS 1110; clinical support requested; arrival confirmed by SAGRN. On warfarin. Wife Margaret following, phone ____. Handed over 1150 (ISBAR).',
      ecg: 'Irregular rhythm (known AF).'
    },
    sections: {
      pc: 'Sudden R facial droop, R arm weakness + slurred speech, onset 1015 (witnessed).',
      phx: 'HTN, AF, type 2 diabetes. Fully independent: drives, walks to the shops, manages own tablets.',
      medn: 'Warfarin, metoprolol, metformin, perindopril.',
      hx: 'Morning tea with wife 1015: went to pick up his cup and dropped it, face "looked funny", speech not understandable. Wife sure of the time. Nil change since. Nil seizure, LOC, fall or head injury. Nil seizure hx. Wife called SAAS.',
      oa: '78M sitting at the kitchen table, eyes open, looking at us. Broken teacup on the floor to his R. R side of mouth drooping, R arm sliding off the table. Tries to greet us, words slurred. Wife Margaret let us in.',
      cns: 'GCS 14 (E4 V4 M6). R facial droop, R arm drifts down within 10 s, mild R leg weakness. Speech slurred but understandable. Nil gaze deviation. Visual fields can\'t reliably assess. ROSIER +4. ACT negative. BGL 6.2.',
      skin: 'Warm, dry, normal colour.',
      cvs: 'Pulse 82 irregular (known AF). BP 172/94. Nil blood loss.',
      resp: 'RR 18, nil resp distress, normal effort. SpO2 96% RA, airway clear.',
      pain: 'Nil pain.',
      survey: '',
      care: 'BGL 6.2 (hypo excluded) then ROSIER +4, ACT negative. Code Stroke criteria met (onset 1015, independent, travel 35 min). EOC Clinician consulted 1110: authorised direct to Port Lincoln Hospital STS, EOC to notify hospital. Clinical support requested (transport over 20 min). Pt ID + wife\'s phone confirmed. Nil by mouth. Carry chair, R side supported, stretcher. Obs, GCS + deficits rechecked: unchanged. SAGRN arrival confirmed.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      cns: 'The stroke findings belong here: the ROSIER items, the ACT result and the BGL.',
      skin: 'The walk-through doesn\'t describe his skin: write what you saw.',
      pain: 'The walk-through doesn\'t give a pain score: ask him, and write what he says.',
      recommendation: 'The exact onset time and warfarin are the two facts the hospital needs most.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'W (weakness) on the right arm and right leg of the front figure, and a note of the right facial droop.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted for the Code Stroke authorisation.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '1104', rr: 18, o2: 'RA', spo2: 96, bp: '172/94', hr: 82, temp: 36.4, gcs: 14, evm: [4, 4, 6], pain: 0, bgl: 6.2 },
      { time: '1109', rr: 16, o2: 'RA', spo2: 97, bp: '168/92', hr: 78, gcs: 14, evm: [4, 4, 6] }
    ],
    drugs: [
      ['1104', 'BGL 6.2, ROSIER +4, ACT neg'],
      ['1110', 'EOC Clinician: Code Stroke'],
      ['1111', 'Clinical support requested'],
      ['1115', 'Carry chair to stretcher'],
      ['1145', 'SAGRN arrival confirmation'],
      ['1150', 'Handover Port Lincoln ED']
    ],
    marks: [['front', 22, 90, 'W', -6], ['front', 44, 190, 'W', -6]]
  },
  frankAR: {
    label: 'Frank, 78: stroke (AR)',
    short: 'Frank (AR)',
    walk: '/modules/stroke-AO/?scope=ar',
    walkStudent: '/modules/stroke-AO/?scope=ar&mode=student',
    // The Ambulance Responder version of Frank (CPP-039-AR): FAST, clinical support, urgent transport; EOC Clinician
    // 1110 advised transport and RV with the paramedics on the Coffin Bay Road (owner, 28 Nov 2026). The walk-through
    // gives no clock times: onset 1015 and every time on this card are DSY's.
    note: 'The walk-through has no clock times, so the times on this card are made up: use your own.',
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Suspected acute stroke (R face, arm weakness + slurred speech). FAST positive signs.',
      recommendation: 'Suspected stroke: FAST R facial droop, R arm drift, slurred speech; onset 1015 (witnessed, wife), independent before. Clinical support requested 1106. EOC Clinician 1110: urgent transport towards Port Lincoln Hospital, RV with paramedics en route; EOC notified hospital. On warfarin. Wife Margaret following, phone ____. Handed over to paramedics at RV 1132 (ISBAR).',
      ecg: 'Irregular rhythm (known AF).'
    },
    sections: {
      pc: 'Sudden R facial droop, R arm weakness + slurred speech, onset 1015 (witnessed).',
      phx: 'HTN, AF, type 2 diabetes. Fully independent: drives, walks to the shops, manages own tablets.',
      medn: 'Warfarin, metoprolol, metformin, perindopril.',
      hx: 'Morning tea with wife 1015: went to pick up his cup and dropped it, face "looked funny", speech not understandable. Wife sure of the time. Nil change since. Nil seizure, LOC, fall or head injury. Nil seizure hx. Wife called SAAS.',
      oa: '78M sitting at the kitchen table, eyes open, looking at us. Broken teacup on the floor to his R. R side of mouth drooping, R arm sliding off the table. Tries to greet us, words slurred. Wife Margaret let us in.',
      cns: 'GCS 14 (E4 V4 M6). FAST: face R droop (can\'t smile evenly), arm R drifts down, speech slurred but understands. BGL 6.2.',
      skin: 'Warm, dry, normal colour.',
      cvs: 'Pulse 82 irregular (known AF). BP 172/94. Nil blood loss.',
      resp: 'RR 18, nil resp distress, normal effort. SpO2 96% RA, airway clear.',
      pain: 'Nil pain.',
      survey: '',
      care: 'BGL 6.2 (hypo excluded), FAST: face, arm, speech signs. Clinical support requested 1106. EOC Clinician consulted 1110 (treatment + transport): urgent transport towards Port Lincoln Hospital, RV with paramedics on Coffin Bay Rd; EOC to notify hospital; repeated back. Nil by mouth. Carry chair, R side supported, stretcher. Obs, GCS + deficits rechecked: unchanged. RV 1132, ISBAR to paramedics.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      cns: 'The stroke findings belong here: each part of FAST and the BGL.',
      skin: 'The walk-through doesn\'t describe his skin: write what you saw.',
      pain: 'The walk-through doesn\'t give a pain score: ask him, and write what he says.',
      recommendation: 'The exact onset time, warfarin, and the RV with its time.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'W (weakness) on the right arm of the front figure, and a note of the right facial droop.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted regarding treatment and transport (CPP-039-AR).'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '1104', rr: 18, o2: 'RA', spo2: 96, bp: '172/94', hr: 82, temp: 36.4, gcs: 14, evm: [4, 4, 6], pain: 0, bgl: 6.2 },
      { time: '1109', rr: 16, o2: 'RA', spo2: 97, bp: '168/92', hr: 78, gcs: 14, evm: [4, 4, 6] }
    ],
    drugs: [
      ['1104', 'BGL 6.2, FAST signs'],
      ['1106', 'Clinical support requested'],
      ['1110', 'EOC: transport + RV'],
      ['1115', 'Carry chair to stretcher'],
      ['1132', 'RV: handed to paramedics']
    ],
    marks: [['front', 22, 90, 'W', -6]]
  },

  jason: {
    label: 'Jason, 34: high-speed MVA (AO)',
    short: 'Jason',
    walk: '/modules/mva-ao/',
    // From /modules/mva-ao/. Times 1750 (towel roll) and 1752 (oxygen, warming) are DSY's; the rest are the walk-through's.
    // Oxygen flow 15 L/min NRM is DSY's reading of "high-flow oxygen" (CPP-158-AO).
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Major trauma, MTT Level 1: L rib injury, ?internal bleeding (L upper abdo), ?pulmonary contusion.',
      recommendation: 'Escalated 1818 (RDR triggers + HR over 120 = MTT Level 1). EOC Clinician 1820: Port Lincoln Hospital, notified, MedSTAR aware, paramedics to meet en route. Deteriorating: HR 92 to 132, BP 128 to 100, GCS 15 to 14, temp 35.5. Needs warming + close obs. Handed over to paramedic crew 1843 (ISBAR).',
      ecg: 'Sinus tachycardia (monitor).'
    },
    sections: {
      pc: 'Single-vehicle rollover ~100 km/h at ~1725, self-extricated. Pain L lower ribs.',
      phx: 'Nil.',
      medn: 'Nil regular. Nil taken today.',
      hx: 'Driving ~100 km/h on the Tod Hwy, swerved for a roo, ute rolled at ~1725. Seatbelt on, airbag deployed. Climbed out the driver\'s window and walked about. Pain L lower ribs, worse on inspiration. Nil neck or back pain, nil numbness, tingling or weakness. Nil alcohol. Last ate midday. Passing motorist called SAAS.',
      oa: '34M in work clothes walking up and down the road verge holding his L side. White ute on its roof in the table drain, windscreen shattered, roof crushed on passenger side. Nearly dark, 11 C, cold wind. Says "I\'m right, mate."',
      cns: 'A on AVPU, GCS 15, oriented, recalls events. PEARL. Moves all 4 limbs, normal sensation. 1818: GCS 14 (V4), repeating questions.',
      skin: 'Cold, shivering. 1818 pale + cool.',
      cvs: 'Pulse 92 regular, rising to 132 by 1833. BP 128/80 falling to 100/76. Nil external bleeding.',
      resp: 'RR 18, rising to 28. Air entry equal L + R. Nil paradoxical movement, nil crepitus. Pain on inspiration. SpO2 97% RA.',
      pain: 'L lower ribs, sharp, worse on inspiration, 4/10. 3/10 after paracetamol + methoxyflurane.',
      survey: 'Head/neck NAD, nil neck pain or tenderness. Chest: seatbelt bruise L chest, tender L lower ribs. Abdo: seatbelt bruise lower abdo, tender L upper abdo, nil distension. Pelvis NAD, not sprung. Limbs: grazes both forearms, otherwise NAD. Back: nil spinal pain or tenderness.',
      care: 'Stopped walking, head held, onto the stretcher. Towel roll (spinal precautions: high-speed rollover, self-extricated). High-flow O2 (CPP-158-AO). Warming: heater, blanket sandwich, thermal cap. 1803 RR + pulse yellow: obs more often, clinical support requested, paracetamol + methoxyflurane 1805.\n1818: RR + pulse red, GCS 14, HR 124 = escalation + MTT Level 1. EOC Clinician 1820: Port Lincoln, paramedics to meet, MedSTAR aware, obs every 5 min, call if SBP under 100. BP 100 at 1833: EOC Clinician updated.'
    },
    tips: {
      survey: 'Trauma: the secondary survey goes in.',
      care: 'The walk-through says oxygen and high-flow (CPP-158-AO) but no flow: 15 L/min by NRB is shown here. Spinal precautions: a vacuum mattress or a correctly fitted collar would also be right. Record the decision.',
      recommendation: 'Lead with the risk (Level 1, getting worse) and give the trend, not just the last set.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.',
      body: 'Front figure: C (contusion) across the left chest and the lower abdomen, P (pain) at the left lower ribs and left upper abdomen, A (abrasion) on both forearms.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1820.'
    },
    ticks: ['consult'],
    obs: [
      { time: '1748', rr: 18, o2: 'RA', spo2: 97, bp: '128/80', hr: 92, temp: 36.4, gcs: 15, evm: [4, 5, 6], pupils: ['+', '+'], pain: 4, bgl: 5.8 },
      { time: '1803', rr: 22, o2: '15', spo2: 99, bp: '124/82', hr: 106, temp: '36.0', gcs: 15, evm: [4, 5, 6], pain: 4 },
      { time: '1818', rr: 26, o2: '15', spo2: 98, bp: '118/84', hr: 124, temp: 35.6, gcs: 14, evm: [4, 4, 6], pain: 3 },
      { time: '1826', rr: 28, o2: '15', spo2: 97, bp: '110/80', hr: 128, temp: 35.5, gcs: 14, evm: [4, 4, 6] },
      { time: '1833', rr: 28, o2: '15', spo2: 97, bp: '100/76', hr: 132, temp: 35.5, gcs: 14, evm: [4, 4, 6] }
    ],
    drugs: [
      ['1750', 'Towel roll, stretcher'],
      ['1752', 'Oxygen', '15', 'L/min', 'NRM'],
      ['1752', 'Warming: blankets, cap, heater'],
      ['1803', 'Clinical support requested'],
      ['1805', 'Paracetamol', '1000', 'mg', 'Oral'],
      ['1805', 'Methoxyflurane', '3', 'mL', 'Inhaler'],
      ['1818', 'Escalation: MTT Level 1'],
      ['1820', 'EOC Clinician consult'],
      ['1833', 'EOC updated: SBP 100'],
      ['1843', 'Handover paramedic crew']
    ],
    marks: [['front', 58, 50, 'C', 6], ['front', 60, 70, 'P', 6], ['front', 50, 98, 'C', 6], ['front', 22, 100, 'A', -6], ['front', 78, 100, 'A', 6]]
  },

  david: {
    label: 'David, 54: anaphylaxis (AO)',
    short: 'David',
    walk: '/modules/anaphylaxis/',
    // From /modules/anaphylaxis/. Times 1446 (oxygen) and 1447 (EOC Clinician call, clinical support) are DSY's. EpiPen dose:
    // an adult EpiPen is 300 microg (the walk-through doesn't state it).
    text: {
      allergies: 'Bee stings: ANAPHYLAXIS',
      communicable: 'Nil known',
      provisional: 'Severe anaphylaxis after a bee sting (hypotension, bronchospasm, facial swelling, hoarse voice).',
      recommendation: 'Transported to nearest hospital, notified. Expired EpiPen 1444, IM adrenaline 500 microg 1450 (EOC Clinician). Improving: BP 92 to 104, wheeze resolving, but facial swelling unchanged and voice still husky: symptoms can return. Expired EpiPen handed over and to be reported (CPPRO-011).',
      ecg: 'Sinus tachycardia.'
    },
    sections: {
      pc: 'Bee sting ~1427, known bee allergy: facial swelling, hives, wheeze, hoarse voice, worsening.',
      phx: 'Bee allergy. Nil other.',
      medn: 'Nil regular. Oral antihistamine taken after the sting. EpiPen (expired last year).',
      hx: 'Stung in the garden ~15 min before arrival. Took an antihistamine tablet: getting worse. EpiPen expired, never replaced. Stinger removed by wife. Wife called SAAS.',
      oa: '54M sitting on a garden chair, leaning forward, working hard to breathe with an audible wheeze. Red blotchy skin on arms + neck, face swollen around eyes + lips. Conscious, anxious. Wife holding his expired EpiPen.',
      cns: 'A on AVPU, GCS 15, anxious. PEARL. BGL 7.2.',
      skin: 'Warm, flushed, urticaria (hives) arms + neck. Swelling around eyes + lips.',
      cvs: 'Pulse 118, thready radial. BP 92/58. CRT 3 s. Nil blood loss.',
      resp: 'RR 28, short sentences, bilateral wheeze, accessory muscle use. Voice hoarse. Airway patent. SpO2 93% RA.',
      pain: 'Nil c/o pain.',
      survey: '',
      care: 'Expired EpiPen given immediately 1444 (looks really sick, no other auto-injector). Not stood or walked, positioned as flat as his breathing allows. Oxygen. Driver: EOC Clinician + clinical support requested.\n1449: HR 108, BP 96/62, wheeze improving, still hoarse. EOC Clinician directed IM adrenaline 500 microg (0.5 mL of 1000 microg in 1 mL), repeated back, other thigh 1450. 1455: HR 96, BP 104/68, wheeze resolving, voice husky. Carry chair to stretcher, Red Kit ready en route.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      care: 'The walk-through gives no oxygen flow: write what you used to bring SpO2 above 94%. An adult EpiPen is 300 microg.',
      allergies: 'Make the allergy loud: this is the box the hospital reads first.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Optional: the sting site, if you found it, and the injection sites (both thighs).',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted.'
    },
    ticks: ['consult'],
    obs: [
      { time: '1445', rr: 28, o2: 'RA', spo2: 93, bp: '92/58', crt: '>2', hr: 118, temp: 36.8, gcs: 15, evm: [4, 5, 6], pupils: ['+', '+'], bgl: 7.2 },
      { time: '1449', rr: 24, o2: 'O2', spo2: 96, bp: '96/62', hr: 108 },
      { time: '1455', rr: 20, o2: 'O2', spo2: 97, bp: '104/68', hr: 96 }
    ],
    drugs: [
      ['1444', 'EpiPen (pt\'s own, EXPIRED)', '300', 'microg', 'IM L thigh'],
      ['1445', 'Monitor: sinus tachy'],
      ['1446', 'Oxygen', '', '', ''],
      ['1447', 'EOC Clinician + clin support'],
      ['1450', 'Adrenaline (EOC advice)', '500', 'microg', 'IM R thigh'],
      ['1455', 'EOC Clinician updated'],
      ['1500', 'Carry chair to stretcher']
    ],
    marks: []
  },

  greg: {
    label: 'Greg, 52: snake bite (AO)',
    short: 'Greg',
    walk: '/modules/envenomation/',
    // From /modules/envenomation/. Times 1458 (clinical support), 1505 (EOC Clinician), 1530 (depart) are DSY's.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Suspected brown snake envenoming, R lower leg, symptomatic (headache, vomiting, rising HR).',
      recommendation: 'Transported to Port Lincoln Hospital, notified. Bite ~1415, walked ~100 m, bite WASHED (swabbing may be affected). Pressure bandage toes to groin, bite circled, NOT removed. Vacuum mattress. HR 92 to 108, vomited once, nil paralysis or bleeding signs. Handed over 1605 (ISBAR).',
      ecg: 'Sinus rhythm, then sinus tachycardia.'
    },
    sections: {
      pc: 'Snake bite R lower leg ~1415, brown snake ~1.5 m. Headache + nausea.',
      phx: 'HTN.',
      medn: 'Perindopril 5 mg daily.',
      hx: 'Clearing scrub near the water tank at Wangary, felt a sharp sting R calf, saw a brown snake ~1.5 m. Walked ~100 m back to the house. Wife washed the bite + applied a cold cloth. No bandage. Now headache + feels sick. Last ate ~1 hr ago. Wife called SAAS.',
      oa: '52M sitting in a deck chair on the back verandah, R leg on a footstool, damp cloth on R calf. Pale, mildly sweaty, talking. Wife beside him, anxious. Dog penned, no snake seen.',
      cns: 'A on AVPU, GCS 15, oriented. PEARL 3 mm. Nil ptosis, double vision, slurred speech or difficulty swallowing.',
      skin: 'Pale, mild sweating. Two puncture marks R outer calf, mild local swelling, nil bleeding.',
      cvs: 'Pulse 92 regular. BP 138/82. Nil bleeding from gums or elsewhere. R foot pulses + sensation normal.',
      resp: 'RR 18, nil resp distress, normal effort. SpO2 98% RA.',
      pain: 'Pain at the bite site. Headache developing. Nil generalised muscle pain.',
      survey: '',
      care: 'Kept still from arrival, no walking or standing. Clinical support requested, EOC Clinician consulted. Pressure bandage toes to groin 1512, bite circled, cuticle beds pink. Vacuum mattress, head up 20-30 deg, clothing on.\n1522: HR 104, worse headache, vomited once, more sweating. EOC Clinician updated 1524: Port Lincoln now. Longboard to stretcher. Suction, BVM, defib ready. Cuticle beds pink throughout.'
    },
    tips: {
      survey: 'A bite on its own isn\'t a trauma secondary survey: the systemic screen goes in CNS, SKIN and CVS.',
      care: 'Longboard or carry chair are both right (lead instructor): say which you used.',
      recommendation: 'The washed bite and the bandage still on are the two things the hospital must hear.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Mark the bite on the right outer calf (front or back figure), for example S for the local swelling, and say "bite" beside it.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted and updated at 1524.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '1500', rr: 18, o2: 'RA', spo2: 98, bp: '138/82', hr: 92, temp: 36.8, gcs: 15, evm: [4, 5, 6], pupils: ['+', '+'], bgl: 6.2 },
      { time: '1522', rr: 20, o2: 'RA', spo2: 97, bp: '130/78', hr: 104, gcs: 15, evm: [4, 5, 6] },
      { time: '1600', rr: 20, o2: 'RA', spo2: 97, bp: '126/76', hr: 108, gcs: 15, evm: [4, 5, 6] }
    ],
    drugs: [
      ['1458', 'Clinical support requested'],
      ['1500', 'Monitor: sinus rhythm'],
      ['1505', 'EOC Clinician consult'],
      ['1512', 'Pressure bandage toes-groin'],
      ['1515', 'Vacuum mattress, head up'],
      ['1524', 'EOC Clinician updated'],
      ['1530', 'Longboard to stretcher'],
      ['1605', 'Handover Port Lincoln ED']
    ],
    marks: [['front', 39, 205, 'S bite', -6]]
  },

  gregAR: {
    label: 'Greg, 52: snake bite (AR)',
    short: 'Greg (AR)',
    walk: '/modules/envenomation/?scope=ar',
    walkStudent: '/modules/envenomation/?scope=ar&mode=student',
    // The Ambulance Responder version of Greg (CPP-030-AR): the same job up to 1522, then the EOC Clinician consult before
    // transport advises transport and RV with clinical support en route. Times 1530 (depart), 1538 (obs) and the RV on the
    // Flinders Highway at 1542 are DSY's, from the AR walk-through.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Suspected brown snake envenoming, R lower leg, symptomatic (headache, vomiting, rising HR).',
      recommendation: 'Transport and RV with clinical support (EOC Clinician 1524). Handed over to the paramedic crew at the RV, Flinders Hwy, 1542. Bite ~1415, walked ~100 m, bite WASHED (swabbing may be affected). Pressure bandage toes to groin 1512, bite circled, NOT removed. Vacuum mattress. HR 92 to 108, vomited once, nil paralysis or bleeding signs.',
      ecg: 'Sinus rhythm, then sinus tachycardia.'
    },
    sections: {
      pc: 'Snake bite R lower leg ~1415, brown snake ~1.5 m. Headache + nausea.',
      phx: 'HTN.',
      medn: 'Perindopril 5 mg daily.',
      hx: 'Clearing scrub near the water tank at Wangary, felt a sharp sting R calf, saw a brown snake ~1.5 m. Walked ~100 m back to the house. Wife washed the bite + applied a cold cloth. No bandage. Now headache + feels sick. Last ate ~1 hr ago. Wife called SAAS.',
      oa: '52M sitting in a deck chair on the back verandah, R leg on a footstool, damp cloth on R calf. Pale, mildly sweaty, talking. Wife beside him, anxious. Dog penned, no snake seen.',
      cns: 'A on AVPU, GCS 15, oriented. PEARL 3 mm. Nil ptosis, double vision, slurred speech or difficulty swallowing.',
      skin: 'Pale, mild sweating. Two puncture marks R outer calf, mild local swelling, nil bleeding.',
      cvs: 'Pulse 92 regular. BP 138/82. Nil bleeding from gums or elsewhere. R foot pulses + sensation normal.',
      resp: 'RR 18, nil resp distress, normal effort. SpO2 98% RA.',
      pain: 'Pain at the bite site. Headache developing. Nil generalised muscle pain.',
      survey: '',
      care: 'Kept still from arrival, no walking or standing. Clinical support requested, EOC Clinician consulted. Pressure bandage toes to groin 1512, bite circled, cuticle beds pink. Vacuum mattress, head up 20-30 deg, clothing on.\n1522: HR 104, worse headache, vomited once, more sweating. EOC Clinician 1524: transport and RV with clinical support en route, repeated back. Longboard to stretcher, depart 1530. Suction, BVM, defib ready.\n1538: HR 108, BP 126/76, cuticle beds pink. RV with paramedic crew on the Flinders Hwy 1542, handed over.'
    },
    tips: {
      survey: 'A bite on its own isn\'t a trauma secondary survey: the systemic screen goes in CNS, SKIN and CVS.',
      care: 'Record the EOC Clinician\'s advice and the time (transport and RV), and the RV place and time.',
      recommendation: 'The washed bite and the bandage still on are the two things the paramedic must hear.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Mark the bite on the right outer calf (front or back figure), for example S for the local swelling, and say "bite" beside it.',
      info: 'Not ticked: transported (handed over to the paramedics at the RV).', consult: 'Ticked: EOC Clinician consulted, and at 1524 before transport.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '1500', rr: 18, o2: 'RA', spo2: 98, bp: '138/82', hr: 92, temp: 36.8, gcs: 15, evm: [4, 5, 6], pupils: ['+', '+'], bgl: 6.2 },
      { time: '1522', rr: 20, o2: 'RA', spo2: 97, bp: '130/78', hr: 104, gcs: 15, evm: [4, 5, 6] },
      { time: '1538', rr: 20, o2: 'RA', spo2: 97, bp: '126/76', hr: 108, gcs: 15, evm: [4, 5, 6] }
    ],
    drugs: [
      ['1458', 'Clinical support requested'],
      ['1500', 'Monitor: sinus rhythm'],
      ['1505', 'EOC Clinician consult'],
      ['1512', 'Pressure bandage toes-groin'],
      ['1515', 'Vacuum mattress, head up'],
      ['1524', 'EOC Clinician: transport + RV'],
      ['1530', 'Longboard to stretcher, depart'],
      ['1542', 'RV Flinders Hwy: handed to paramedics']
    ],
    marks: [['front', 39, 205, 'S bite', -6]]
  },

  josh: {
    label: 'Josh, 27: seizures (AO)',
    short: 'Josh',
    walk: '/modules/seizures-ao/',
    // From /modules/seizures-ao/ (28 Nov 2026). All times are the walk-through's; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Generalised seizures, clusters with no recovery (>5 min). Known epilepsy, missed levetiracetam x2 days, ETOH, sleep deprived.',
      recommendation: 'Transported to Cleve Hospital ED (closest ED), early notification. Seizures 2137 (~2 min) + 2150 to 2202, nil recovery between. Midazolam 10 mg IM 2158 (EOC Clinician 2156), 5 mL each thigh. Trismus: NPA 7 mm 2206. GCS 3, 7, 10. Watch resps (midazolam + ETOH). Needs review of missed meds. Handed over 2230 (ISBAR).',
      ecg: 'Sinus tachycardia.'
    },
    sections: {
      pc: 'Generalised seizures: 2137 (~2 min), then 2150, ongoing on arrival, nil recovery in between.',
      phx: 'Epilepsy since age 15, usually well controlled.',
      medn: 'Levetiracetam: nil for 2 days (left at home). Nil seizure management plan with him.',
      hx: 'At a 21st in a shearing shed ~15 km from Cleve. Seizure ~2137 lasting ~2 min, confused + sleepy after, never back to normal. 2nd seizure from ~2150. Missed meds x2 days, little sleep last night, "a fair few beers" tonight, nil other drugs known (friend Ellie). Friend called SAAS.',
      oa: '27M on the board floor of a shearing shed between the wool table and steel gates, generalised jerking of all 4 limbs, eyes rolled back, frothing. Friend holding his arms. Music on, ~20 people. Smells of ETOH.',
      cns: 'Generalised tonic-clonic activity all 4 limbs, eyes deviated, GCS 3 while seizing. Seizure stopped 2202. 2205 GCS 7 (E1 V2 M4). 2220 GCS 10 (E3 V3 M4).',
      skin: 'Warm. Nil rash. Graze to forehead (board floor).',
      cvs: 'Pulse 132 while seizing. BP unable (moving), 138/82 at 2205.',
      resp: 'RR 28 irregular, frothy saliva, noisy, lips dusky, SpO2 89% RA. Post-seizure RR 12 snoring, trismus. NPA: snoring settled, SpO2 97% on O2.',
      pain: 'Unable to assess (GCS).',
      survey: '',
      care: 'Music off, crowd back, steel gates moved, head padded, nil restraint (friend asked to let go). Clinical support requested. BGL 6.4. O2 face mask, suction. Seizure timed from 2150.\n2155: >5 min + clusters. EOC Clinician 2156: midazolam 10 mg IM advised, repeated back. Medication checks, 2 x 5 mL syringes. 2158 midazolam 10 mg IM, 5 mL L thigh + 5 mL R thigh. 2202 seizure stopped.\n2205 snoring, trismus: Co-Phenylcaine, NPA 7 mm R nostril 2206, SpO2 97%. Recovery position. EOC Clinician updated 2208. Carry sheet to stretcher, BVM + suction ready, early notification to Cleve Hospital.'
    },
    tips: {
      pc: 'Put the start time of each seizure in: the doctor will ask for them.',
      care: 'Midazolam: dose, route, both sites, time and who advised it. The NPA: size, nostril and time (CPPRO-025).',
      survey: 'No trauma secondary survey, but the forehead graze goes in SKIN.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'A (abrasion) on the forehead, front figure.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 2156 and updated at 2208.'
    },
    ticks: ['consult'],
    obs: [
      { time: '2154', rr: 28, o2: 'RA', spo2: 89, hr: 132, temp: 37.6, gcs: 3, evm: [1, 1, 1], bgl: 6.4 },
      { time: '2205', rr: 12, o2: 'FM', spo2: 93, bp: '138/82', hr: 108, gcs: 7, evm: [1, 2, 4], bgl: 6.4 },
      { time: '2220', rr: 14, o2: 'FM', spo2: 97, bp: '130/78', hr: 96, gcs: 10, evm: [3, 3, 4], bgl: 6.2 }
    ],
    drugs: [
      ['2154', 'BGL 6.4'],
      ['2154', 'Oxygen', '', '', 'Face mask'],
      ['2156', 'EOC Clinician: midazolam advised'],
      ['2158', 'Midazolam (EOC advice)', '10', 'mg', 'IM L + R thigh'],
      ['2202', 'Seizure stopped'],
      ['2206', 'NPA 7 mm R nostril'],
      ['2208', 'EOC Clinician updated'],
      ['2230', 'Handover Cleve ED']
    ],
    marks: [['front', 50, 18, 'A', 6]]
  },

  joshAR: {
    label: 'Josh, 27: seizures (AR)',
    short: 'Josh (AR)',
    walk: '/modules/seizures-ao/?scope=ar',
    walkStudent: '/modules/seizures-ao/?scope=ar&mode=student',
    // The Ambulance Responder version of Josh (CPP-037-AR): no midazolam or NPA; the seizure stops at 2204; EOC Clinician
    // 2156 and 2207 (transport to Cleve Hospital, clinical support cancelled). Times from the AR walk-through; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Generalised seizures, clusters with no recovery (>5 min). Known epilepsy, missed levetiracetam x2 days, ETOH, sleep deprived.',
      recommendation: 'Transported to Cleve Hospital ED on EOC Clinician advice (2207, clinical support cancelled), notified. Seizures 2137 (~2 min) + 2150 to 2204, nil recovery between. Nil medicines. Airway: positioning + suction, trismus. GCS 3, 7, 10. Needs review of missed meds. Handed over 2230 (ISBAR).',
      ecg: 'Sinus tachycardia.'
    },
    sections: {
      pc: 'Generalised seizures: 2137 (~2 min), then 2150, ongoing on arrival, nil recovery in between.',
      phx: 'Epilepsy since age 15, usually well controlled.',
      medn: 'Levetiracetam: nil for 2 days (left at home). Nil seizure management plan with him.',
      hx: 'At a 21st in a shearing shed ~15 km from Cleve. Seizure ~2137 lasting ~2 min, confused + sleepy after, never back to normal. 2nd seizure from ~2150. Missed meds x2 days, little sleep last night, "a fair few beers" tonight, nil other drugs known (friend Ellie). Friend called SAAS.',
      oa: '27M on the board floor of a shearing shed between the wool table and steel gates, generalised jerking of all 4 limbs, eyes rolled back, frothing. Friend holding his arms. Music on, ~20 people. Smells of ETOH.',
      cns: 'Generalised tonic-clonic activity all 4 limbs, eyes deviated, GCS 3 while seizing. Seizure stopped 2204. 2206 GCS 7 (E1 V2 M4). 2220 GCS 10 (E3 V3 M4).',
      skin: 'Warm. Nil rash. Graze to forehead (board floor).',
      cvs: 'Pulse 132 while seizing. BP unable (moving), 140/84 at 2206.',
      resp: 'RR 28 irregular, frothy saliva, noisy, lips dusky, SpO2 89% RA. Post-seizure RR 14 snoring, trismus. Positioned + suctioned: SpO2 96% on O2.',
      pain: 'Unable to assess (GCS).',
      survey: '',
      care: 'Music off, crowd back, steel gates moved, head protected, nil restraint (friend asked to let go). Clinical support requested. BGL 6.4. O2 face mask, suction. Seizure timed from 2150.\n2155: >5 min + clusters. EOC Clinician 2156 (treatment + transport): keep protecting, O2, on side when practical, suction, call back. 2204 seizure stopped. Recovery position, head tilt/jaw thrust, suction: snoring settled, SpO2 96%. OPA not placed (trismus).\nEOC Clinician 2207: transport to Cleve Hospital, clinical support cancelled, repeated back. Carry sheet to stretcher, on side, BVM + suction ready, Cleve Hospital notified.'
    },
    tips: {
      pc: 'Put the start and stop time of each seizure in: the doctor will ask for them.',
      care: 'Record that no anticonvulsant was given at AR level, and each EOC Clinician consult with its time and advice.',
      survey: 'No trauma secondary survey, but the forehead graze goes in SKIN.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'A (abrasion) on the forehead, front figure.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 2156 and 2207.'
    },
    ticks: ['consult'],
    obs: [
      { time: '2154', rr: 28, o2: 'RA', spo2: 89, hr: 132, temp: 37.6, gcs: 3, evm: [1, 1, 1], bgl: 6.4 },
      { time: '2206', rr: 14, o2: 'FM', spo2: 92, bp: '140/84', hr: 112, gcs: 7, evm: [1, 2, 4], bgl: 6.4 },
      { time: '2220', rr: 14, o2: 'FM', spo2: 97, bp: '130/78', hr: 96, gcs: 10, evm: [3, 3, 4], bgl: 6.2 }
    ],
    drugs: [
      ['2154', 'BGL 6.4'],
      ['2154', 'Oxygen', '', '', 'Face mask'],
      ['2156', 'EOC Clinician consult'],
      ['2204', 'Seizure stopped'],
      ['2207', 'EOC: transport, clin support cancelled'],
      ['2230', 'Handover Cleve ED']
    ],
    marks: [['front', 50, 18, 'A', 6]]
  },

  tom: {
    label: 'Tom, 46: amputation and haemorrhage (AO)',
    short: 'Tom',
    walk: '/modules/amputation-ao/',
    // From /modules/amputation-ao/ (28 Nov 2026). All times are the walk-through's; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Traumatic amputation R index + middle fingers (grain auger) with life-threatening arterial haemorrhage R forearm, controlled with arterial tourniquet.',
      recommendation: 'Transported to Kimba Hospital (EOC Clinician advised 1600, specialist advice sought). SOF tourniquet R forearm 1551: bleeding controlled since, uncovered, not removed. R index + middle fingers in water-tight bag in iced water, handed over. Methoxyflurane 3 mL 1558. HR 128, 116, 108; BP 96/64 to 108/70. Tetanus unknown. Paramedic crew to meet at Kimba. Handed over 1622 (ISBAR).',
      ecg: 'Sinus tachycardia.'
    },
    sections: {
      pc: 'R hand caught in grain auger ~1525. Arterial bleeding R forearm uncontrolled with direct pressure + elevation: tourniquet 1551. R index + middle fingers completely amputated.',
      phx: 'Nil.',
      medn: 'Nil regular. Tetanus status unknown.',
      hx: 'Clearing a blockage at the auger hopper with the auger running, glove caught, R hand pulled in. Wife (Kate) hit the stop switch, towel pressure ~10 min before arrival. Feeling faint. Field bin site ~18 km N of Kimba.',
      oa: '46M sitting against the grain truck wheel, pale + sweaty, R arm held up in a blood-soaked towel, blood on clothes + ground. Tractor driving the auger still idling on arrival: turned off, key out (son).',
      cns: 'GCS 15 throughout. Anxious, nauseated.',
      skin: 'Pale, cool, sweaty. 6 cm deep laceration across mid R forearm, pulsatile bleeding. R index + middle fingers amputated at the base, stumps oozing.',
      cvs: 'HR 128, weak radial (L), BP 96/64 at 1549. Nil R radial pulse after tourniquet. 1615 HR 108, BP 108/70.',
      resp: 'RR 24, SpO2 96% RA. Chest clear.',
      pain: 'R forearm + hand 8/10; 9/10 after the tourniquet; 6/10 at 1615 after methoxyflurane.',
      survey: 'Nil other injuries found.',
      care: 'Scene: tractor off, key out. Gloves + eye protection. 1547 firm direct pressure (trauma pad x2) + elevation, lying down. Clinical support requested. Bleeding uncontrolled ~3 min.\n1551 SOF tourniquet R forearm below elbow (proximal, close to wound, not over joint/wound), windlass to haemorrhage control, nil R radial pulse, locked. Time on strap + PCR. Left uncovered.\n1556 2 fingers sealed in water-tight bag in ice-cooled water, not touching ice, labelled. 1558 methoxyflurane 3 mL. 1600 EOC Clinician advised (tourniquet): transport to Kimba Hospital, specialist advice sought. Stretcher, arm elevated, tourniquet checked en route, Kimba Hospital notified.'
    },
    tips: {
      pc: 'Put the tourniquet time in the first line: it must be noted and handed over (CPPRO-004).',
      care: 'The tourniquet: device, site, time, that the bleeding was controlled and the distal pulse gone, and that it stayed uncovered. The amputated part: how it was packaged and who it was handed to.',
      survey: 'Say you looked for other injuries, even when there are none.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Front figure, right forearm: L (laceration) and H (haemorrhage); right hand: the two amputated fingers.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician advised at 1600 about the tourniquet (CPP-042-AO).'
    },
    ticks: ['consult'],
    obs: [
      { time: '1549', rr: 24, o2: 'RA', spo2: 96, bp: '96/64', hr: 128, gcs: 15, evm: [4, 5, 6], pain: 8, bgl: 6.8 },
      { time: '1558', rr: 22, o2: 'RA', spo2: 97, bp: '102/68', hr: 116, gcs: 15, evm: [4, 5, 6], pain: 9 },
      { time: '1615', rr: 20, o2: 'RA', spo2: 98, bp: '108/70', hr: 108, gcs: 15, evm: [4, 5, 6], pain: 6 }
    ],
    drugs: [
      ['1547', 'Direct pressure + elevation'],
      ['1551', 'Arterial tourniquet (SOF) R forearm'],
      ['1556', 'Fingers bagged, in iced water'],
      ['1558', 'Methoxyflurane', '3', 'mL', 'Inhaler'],
      ['1600', 'EOC Clinician advised: tourniquet'],
      ['1622', 'Handover Kimba Hospital']
    ],
    marks: [['front', 22, 100, 'L H', -6], ['front', 17, 126, 'amp', -6]]
  },

  tomAR: {
    label: 'Tom, 46: amputation and haemorrhage (AR)',
    short: 'Tom (AR)',
    walk: '/modules/amputation-ao/?scope=ar',
    walkStudent: '/modules/amputation-ao/?scope=ar&mode=student',
    // The Ambulance Responder version of Tom (CPP-024-AR): same bleeding care; EOC Clinician 1600 regarding treatment and transport (Kimba Hospital, clinical support cancelled). Times from the AR walk-through; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Traumatic amputation R index + middle fingers (grain auger) with life-threatening arterial haemorrhage R forearm, controlled with arterial tourniquet.',
      recommendation: 'Transported to Kimba Hospital on EOC Clinician advice (1600, clinical support cancelled), notified. SOF tourniquet R forearm 1551: bleeding controlled since, uncovered, not removed. R index + middle fingers in water-tight bag in iced water, handed over. Methoxyflurane 3 mL 1558. HR 128, 116, 108; BP 96/64 to 108/70. Tetanus unknown. Handed over 1622 (ISBAR).',
      ecg: 'Sinus tachycardia.'
    },
    sections: {
      pc: 'R hand caught in grain auger ~1525. Arterial bleeding R forearm uncontrolled with direct pressure + elevation: tourniquet 1551. R index + middle fingers completely amputated.',
      phx: 'Nil.',
      medn: 'Nil regular. Tetanus status unknown.',
      hx: 'Clearing a blockage at the auger hopper with the auger running, glove caught, R hand pulled in. Wife (Kate) hit the stop switch, towel pressure ~10 min before arrival. Feeling faint. Field bin site ~18 km N of Kimba.',
      oa: '46M sitting against the grain truck wheel, pale + sweaty, R arm held up in a blood-soaked towel, blood on clothes + ground. Tractor driving the auger still idling on arrival: turned off, key out (son).',
      cns: 'GCS 15 throughout. Anxious, nauseated.',
      skin: 'Pale, cool, sweaty. 6 cm deep laceration across mid R forearm, pulsatile bleeding. R index + middle fingers amputated at the base, stumps oozing.',
      cvs: 'HR 128, weak radial (L), BP 96/64 at 1549. Nil R radial pulse after tourniquet. 1615 HR 108, BP 108/70.',
      resp: 'RR 24, SpO2 96% RA. Chest clear.',
      pain: 'R forearm + hand 8/10; 9/10 after the tourniquet; 6/10 at 1615 after methoxyflurane.',
      survey: 'Nil other injuries found.',
      care: 'Scene: tractor off, key out. Gloves + eye protection. 1547 firm direct pressure (trauma pad x2) + elevation, lying down. Clinical support requested. Bleeding uncontrolled ~3 min.\n1551 SOF tourniquet R forearm below elbow (proximal, close to wound, not over joint/wound), windlass to haemorrhage control, nil R radial pulse, locked. Time on strap + PCR. Left uncovered.\n1556 2 fingers sealed in water-tight bag in ice-cooled water, not touching ice, labelled. 1558 methoxyflurane 3 mL. 1600 EOC Clinician consult (treatment + transport): transport to Kimba Hospital, clinical support cancelled, repeated back. Stretcher, arm elevated, tourniquet checked en route, Kimba Hospital notified.'
    },
    tips: {
      pc: 'Put the tourniquet time in the first line: it must be noted and handed over (CPPRO-004).',
      care: 'The tourniquet: device, site, time, that the bleeding was controlled and the distal pulse gone, and that it stayed uncovered. The amputated part: how it was packaged and who it was handed to.',
      survey: 'Say you looked for other injuries, even when there are none.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Front figure, right forearm: L (laceration) and H (haemorrhage); right hand: the two amputated fingers.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1600 regarding treatment and transport (CPP-024-AR).'
    },
    ticks: ['consult'],
    obs: [
      { time: '1549', rr: 24, o2: 'RA', spo2: 96, bp: '96/64', hr: 128, gcs: 15, evm: [4, 5, 6], pain: 8, bgl: 6.8 },
      { time: '1558', rr: 22, o2: 'RA', spo2: 97, bp: '102/68', hr: 116, gcs: 15, evm: [4, 5, 6], pain: 9 },
      { time: '1615', rr: 20, o2: 'RA', spo2: 98, bp: '108/70', hr: 108, gcs: 15, evm: [4, 5, 6], pain: 6 }
    ],
    drugs: [
      ['1547', 'Direct pressure + elevation'],
      ['1551', 'Arterial tourniquet (SOF) R forearm'],
      ['1556', 'Fingers bagged, in iced water'],
      ['1558', 'Methoxyflurane', '3', 'mL', 'Inhaler'],
      ['1600', 'EOC: transport, clin support cancelled'],
      ['1622', 'Handover Kimba Hospital']
    ],
    marks: [['front', 22, 100, 'L H', -6], ['front', 17, 126, 'amp', -6]]
  },

  dorothy: {
    label: 'Dorothy, 74: narcotic overdose (AO)',
    short: 'Dorothy',
    walk: '/modules/overdose-ao/',
    // From /modules/overdose-ao/ (28 Nov 2026). All times are the walk-through's; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Opioid overdose (prescribed fentanyl patches x2 + extra oxycodone): ineffective breathing, airway compromised.',
      recommendation: 'Transported to Cowell Hospital, notified. IPPV + O2 from 1050. Naloxone 400 microg IM L thigh 1054 (EOC Clinician 1053). RR 6 to 10, SpO2 84% RA to 96% O2, GCS 6, 9, 10. Older patch removed + bagged with packets and tablets. Naloxone may wear off: watch resps. Paramedics to meet at Cowell. Handed over 1110 (ISBAR).',
      ecg: 'Sinus bradycardia, then sinus rhythm.'
    },
    sections: {
      pc: 'Found hard to wake by husband 1035. RR 6 shallow, snoring, nil gag, pinpoint pupils. Suspected opioid overdose (prescribed fentanyl patches + oxycodone).',
      phx: 'Osteoarthritis, chronic back pain, hypertension.',
      medn: 'Fentanyl patch: new stronger patch Sun (old patch still on). Oxycodone: extra doses ~0300. Antihypertensive. NKDA.',
      hx: 'GP changed fentanyl patch to a stronger one Sun; husband (Bill) unsure old patch removed. Up ~0300 with back pain, took extra oxycodone (several gaps in blister strip). Last seen normal ~0330. Found hard to wake + snoring 1035.',
      oa: '74F supine in bed, eyes closed, snoring with pauses between breaths. Oxycodone box + blister strip (several gaps) + new patch packet on bedside table.',
      skin: 'Cool, dry. 2 fentanyl patches upper back (one dated Sun, one older).',
      survey: 'Nil injuries found.',
      cns: 'GCS 6 (E1 V1 M4), pinpoint pupils. 1058 GCS 9. 1107 GCS 10 (E2 V3 M5), pupils small.',
      cvs: 'HR 58 regular, BP 108/62. 1107 HR 72, BP 118/68.',
      resp: 'RR 6 shallow, long pauses, snoring, lips dusky, SpO2 84% RA. OPA tolerated, nil gag/cough. IPPV + O2: SpO2 93%. After naloxone RR 10, gag returned (OPA out), SpO2 95-96% O2.',
      pain: 'Unable to assess on arrival.',
      care: 'Pillows out, head tilt/jaw lift, OPA (nil gag). BGL 5.9. Clinical support requested.\n1050 IPPV BVM + O2, 2-person seal: chest rise, SpO2 93%. 1053 EOC Clinician: naloxone 400 microg IM advised, repeated back; older patch to be removed + bagged.\n1054 naloxone 400 microg IM L thigh (3 mL syringe). 1058 RR 10, gagging on OPA: removed, O2. Older patch off + bagged. 1059 EOC Clinician updated: nil further naloxone, transport. Stretcher, Cowell Hospital notified.'
    },
    tips: {
      pc: 'Say what was taken and when: the patches (with dates) and the extra tablets.',
      care: 'IPPV: when it started and how she responded. Naloxone: dose, route, site, time and who advised it.',
      survey: 'Say you looked for injuries, and where the patches were.'
    },
    reveal: {
      pi: 'Nothing: not a long lie (found in bed, last normal 0330).', falls: 'Nothing: not a fall.', body: 'Nothing required; you may note the patch sites on the back figure.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1053 and updated at 1059.'
    },
    ticks: ['consult'],
    obs: [
      { time: '1048', rr: 6, o2: 'RA', spo2: 84, bp: '108/62', hr: 58, gcs: 6, evm: [1, 1, 4], pupils: ['pin', 'pin'], bgl: 5.9 },
      { time: '1058', rr: 10, o2: 'FM', spo2: 95, hr: 68, gcs: 9, evm: [2, 2, 5] },
      { time: '1107', rr: 10, o2: 'FM', spo2: 96, bp: '118/68', hr: 72, gcs: 10, evm: [2, 3, 5] }
    ],
    drugs: [
      ['1048', 'BGL 5.9'],
      ['1050', 'IPPV BVM + oxygen'],
      ['1053', 'EOC Clinician: naloxone advised'],
      ['1054', 'Naloxone (EOC advice)', '400', 'microg', 'IM L thigh'],
      ['1058', 'Older fentanyl patch removed'],
      ['1059', 'EOC Clinician updated'],
      ['1110', 'Handover Cowell Hospital']
    ],
    marks: []
  },

  dorothyAR: {
    label: 'Dorothy, 74: narcotic overdose (AR)',
    short: 'Dorothy (AR)',
    walk: '/modules/overdose-ao/?scope=ar',
    walkStudent: '/modules/overdose-ao/?scope=ar&mode=student',
    // The Ambulance Responder version of Dorothy (CPP-025-AR; no AR overdose protocol, no naloxone): IPPV throughout, EOC Clinician 1053 (transport to Cowell, clinical support cancelled). DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Opioid overdose (prescribed fentanyl patches x2 + extra oxycodone): ineffective breathing, airway compromised.',
      recommendation: 'Transported to Cowell Hospital on EOC Clinician advice (1053, clinical support cancelled), notified. IPPV + O2 from 1050, still required. Nil naloxone (AR). RR 6 own, SpO2 84% RA to 95% IPPV, GCS 6 throughout. Older patch removed + bagged with packets and tablets. Handed over 1110 (ISBAR).',
      ecg: 'Sinus bradycardia, then sinus rhythm.'
    },
    sections: {
      pc: 'Found hard to wake by husband 1035. RR 6 shallow, snoring, nil gag, pinpoint pupils. Suspected opioid overdose (prescribed fentanyl patches + oxycodone).',
      phx: 'Osteoarthritis, chronic back pain, hypertension.',
      medn: 'Fentanyl patch: new stronger patch Sun (old patch still on). Oxycodone: extra doses ~0300. Antihypertensive. NKDA.',
      hx: 'GP changed fentanyl patch to a stronger one Sun; husband (Bill) unsure old patch removed. Up ~0300 with back pain, took extra oxycodone (several gaps in blister strip). Last seen normal ~0330. Found hard to wake + snoring 1035.',
      oa: '74F supine in bed, eyes closed, snoring with pauses between breaths. Oxycodone box + blister strip (several gaps) + new patch packet on bedside table.',
      skin: 'Cool, dry. 2 fentanyl patches upper back (one dated Sun, one older).',
      survey: 'Nil injuries found.',
      cns: 'GCS 6 (E1 V1 M4) throughout, pinpoint pupils.',
      cvs: 'HR 58 regular, BP 108/62. 1107 HR 66, BP 112/64.',
      resp: 'RR 6 shallow, long pauses, snoring, lips dusky, SpO2 84% RA. OPA tolerated, nil gag/cough. IPPV + O2: SpO2 93-95%. Own RR stays ~6.',
      pain: 'Unable to assess.',
      care: 'Pillows out, head tilt/jaw lift, OPA (nil gag). BGL 5.9. Clinical support requested.\n1050 IPPV BVM + O2, 2-person seal: chest rise, SpO2 93%. 1053 EOC Clinician consult (treatment + transport): continue IPPV, older patch off + bagged, transport to Cowell Hospital, clinical support cancelled; repeated back.\n1058 older patch off + bagged. Stretcher with IPPV continuing, Cowell Hospital notified. Nil naloxone (not at AR level).'
    },
    tips: {
      pc: 'Say what was taken and when: the patches (with dates) and the extra tablets.',
      care: 'IPPV: when it started and how she responded. Record that no naloxone was given at AR level, and the EOC Clinician consult with its time and advice.',
      survey: 'Say you looked for injuries, and where the patches were.'
    },
    reveal: {
      pi: 'Nothing: not a long lie (found in bed, last normal 0330).', falls: 'Nothing: not a fall.', body: 'Nothing required; you may note the patch sites on the back figure.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1053 regarding treatment and transport (CPP-025-AR).'
    },
    ticks: ['consult'],
    obs: [
      { time: '1048', rr: 6, o2: 'RA', spo2: 84, bp: '108/62', hr: 58, gcs: 6, evm: [1, 1, 4], pupils: ['pin', 'pin'], bgl: 5.9 },
      { time: '1100', rr: 6, o2: 'IPPV', spo2: 94, hr: 66, gcs: 6, evm: [1, 1, 4] },
      { time: '1107', rr: 6, o2: 'IPPV', spo2: 95, bp: '112/64', hr: 66, gcs: 6, evm: [1, 1, 4] }
    ],
    drugs: [
      ['1048', 'BGL 5.9'],
      ['1050', 'IPPV BVM + oxygen'],
      ['1053', 'EOC: transport, clin support cancelled'],
      ['1058', 'Older fentanyl patch removed'],
      ['1110', 'Handover Cowell Hospital']
    ],
    marks: []
  },
  ross: {
    label: 'Ross, 66: cardiac arrest (AO)',
    short: 'Ross',
    walk: '/modules/cardiac-arrest-ao/?ending=c',
    // From /modules/cardiac-arrest-ao/ ending C (29 Nov 2026): ROSC and transport with a second crew. All times are the walk-through's; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Out-of-hospital cardiac arrest, witnessed, bystander CPR + club AED. ROSC 1429 after 3 shocks.',
      recommendation: 'Transported to Streaky Bay Hospital with a second crew driving, hospital notified (EOC). Witnessed arrest 1408, bystander CPR 1409, 3 shocks (1412 club AED, 1421, 1427), i-gel 1424, ROSC 1429. EOC Clinician consulted 1426 + 1430. GCS 6 to 8, BP 96 to 104. Pads on: re-arrest risk. Ceduna crew to meet at hospital.',
      ecg: 'Pre-ROSC: AED shock advised x3 (1412 club AED, 1421, 1427), no shock 1425. Post-ROSC: sinus tachycardia on the monitor.'
    },
    sections: {
      pc: 'Witnessed collapse on the bowling green ~1408. Bystander CPR from ~1409. Club AED shock ~1412.',
      phx: 'Heart condition (per wife, details unknown).',
      medn: '"Heart tablets" (wife). Nil Advance Care Directive known.',
      hx: 'Bowling at the Streaky Bay bowls club, collapsed without warning ~1408. Club members started CPR ~1409 and applied the club AED: 1 shock ~1412, CPR continued. Wife Carol on scene. Club member called SAAS.',
      oa: '66M supine on the bowling green, no signs of life (unresponsive, occasional gasps), bystander CPR in progress, club AED pads on. Wife nearby with the club president.',
      cns: 'Unresponsive, no signs of life on arrival. ROSC 1429: coughing on the i-gel, moving R arm. 1432 GCS 6 (E1 V1 M4). 1440 GCS 8 (E2 V2 M4).',
      skin: 'Pale, cool on arrival. Pink after ROSC.',
      cvs: 'No signs of life on arrival. Post-ROSC pulse 112, BP 96/60, then pulse 104, BP 104/66.',
      resp: 'Gasping on arrival. BVM 30:2 with O2, i-gel size 4 1424, good chest rise. Post-ROSC RR 10 shallow, assisted as needed; RR 14 at 1440. SpO2 92% then 96% on high-flow O2.',
      pain: 'Unable to assess (GCS).',
      survey: '',
      care: 'Scene safe, bystanders thanked and used for compressions. Took over CPR 1419, 110/min, swapped at each analysis. Clinical support requested. AED: shock 1421, CPR straight back. BVM 30:2 + O2, i-gel size 4 1424 (1st attempt), good chest rise. 1425 no shock. AO1 team leader with the aide-memoire (CTL-021). Nil ACD known.\n1426 EOC Clinician consulted (resus >10 min): continue, 2nd crew paged. 1427 shock. 1429 ROSC: basic care, post-ROSC aide-memoire, ventilation assisted to chest rise, O2. 1430 EOC Clinician: transport to Streaky Bay Hospital. Stretcher, pads left on, 2nd crew drove, both AOs in the back.'
    },
    tips: {
      care: 'Every time goes in: collapse, bystander CPR, each shock (including the club AED), the i-gel, each consult, ROSC. Transcribe the aide-memoire (CTL-021) onto the PCR.',
      cns: 'Write the GCS as E, V and M after ROSC, with times: the trend matters.',
      survey: 'Secondary survey after ROSC if time allows (CTL-021); nil injuries found from the collapse.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: a cardiac collapse, not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1426 (resuscitation more than 10 minutes) and 1430 (after ROSC).'
    },
    ticks: ['consult'],
    obs: [
      { time: '1432', rr: 10, o2: '15', spo2: 92, bp: '96/60', hr: 112, gcs: 6, evm: [1, 1, 4], bgl: 7.8 },
      { time: '1440', rr: 14, o2: '15', spo2: 96, bp: '104/66', hr: 104, gcs: 8, evm: [2, 2, 4] }
    ],
    drugs: [
      ['1412', 'Club AED: shock (bystanders)'],
      ['1419', 'Took over CPR, 110/min'],
      ['1421', 'AED shock'],
      ['1424', 'i-gel size 4'],
      ['1426', 'EOC Clinician consult'],
      ['1427', 'AED shock'],
      ['1429', 'ROSC'],
      ['1434', 'Second crew: to Streaky Bay Hosp'],
      ['1445', 'Handover Streaky Bay Hosp']
    ],
    marks: []
  },
  rossAR: {
    label: 'Ross, 66: cardiac arrest (AR)',
    short: 'Ross (AR)',
    walk: '/modules/cardiac-arrest-ao/?scope=ar&ending=c',
    walkStudent: '/modules/cardiac-arrest-ao/?scope=ar&mode=student&ending=c',
    // The Ambulance Responder version of Ross (CPP-028-AR), ending C: ROSC; the EOC Clinician advises transport with a second crew. ARs use the i-gel (lead instructor, 29 Nov 2026). DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Out-of-hospital cardiac arrest, witnessed, bystander CPR + club AED. ROSC 1429 after 3 shocks.',
      recommendation: 'EOC Clinician consulted 1426 + 1430: transport to Streaky Bay Hospital with a second crew driving, hospital notified (EOC). Witnessed arrest 1408, bystander CPR 1409, 3 shocks (1412 club AED, 1421, 1427), i-gel 1424, ROSC 1429. GCS 6 to 8, BP 96 to 104. Pads on: re-arrest risk. Ceduna crew to meet at hospital.',
      ecg: 'Pre-ROSC: AED shock advised x3 (1412 club AED, 1421, 1427), no shock 1425. Post-ROSC: sinus tachycardia on the monitor.'
    },
    sections: {
      pc: 'Witnessed collapse on the bowling green ~1408. Bystander CPR from ~1409. Club AED shock ~1412.',
      phx: 'Heart condition (per wife, details unknown).',
      medn: '"Heart tablets" (wife). Nil Advance Care Directive known.',
      hx: 'Bowling at the Streaky Bay bowls club, collapsed without warning ~1408. Club members started CPR ~1409 and applied the club AED: 1 shock ~1412, CPR continued. Wife Carol on scene. Club member called SAAS.',
      oa: '66M supine on the bowling green, no signs of life (unresponsive, occasional gasps), bystander CPR in progress, club AED pads on. Wife nearby with the club president.',
      cns: 'Unresponsive, no signs of life on arrival. ROSC 1429: coughing on the i-gel, moving R arm. 1432 GCS 6 (E1 V1 M4). 1440 GCS 8 (E2 V2 M4).',
      skin: 'Pale, cool on arrival. Pink after ROSC.',
      cvs: 'No signs of life on arrival. Post-ROSC pulse 112, BP 96/60, then pulse 104, BP 104/66.',
      resp: 'Gasping on arrival. BVM 30:2 with O2, i-gel size 4 1424, good chest rise. Post-ROSC RR 10 shallow, assisted as needed; RR 14 at 1440. SpO2 92% then 96% on high-flow O2.',
      pain: 'Unable to assess (GCS).',
      survey: '',
      care: 'Scene safe, bystanders thanked and used for compressions. Took over CPR 1419, 110/min, swapped at each analysis. Clinical support requested. AED: shock 1421, CPR straight back. BVM 30:2 + O2, i-gel size 4 1424 (1st attempt), good chest rise. 1425 no shock. AR1 team leader with the aide-memoire (CTL-021). Nil ACD known.\n1426 EOC Clinician consulted (resus >10 min): continue, 2nd crew paged. 1427 shock. 1429 ROSC: basic care, ventilation assisted to chest rise, O2. 1430 EOC Clinician consulted: transport to Streaky Bay Hospital. Stretcher, pads left on, 2nd crew drove, both ARs in the back.'
    },
    tips: {
      care: 'Every time goes in: collapse, bystander CPR, each shock (including the club AED), the i-gel, each consult, ROSC. Transcribe the aide-memoire (CTL-021) onto the PCR.',
      cns: 'Write the GCS as E, V and M after ROSC, with times: the trend matters.',
      survey: 'Secondary survey after ROSC if time allows (CTL-021); nil injuries found from the collapse.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: a cardiac collapse, not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1426 (resuscitation more than 10 minutes) and 1430 (return of signs of life).'
    },
    ticks: ['consult'],
    obs: [
      { time: '1432', rr: 10, o2: '15', spo2: 92, bp: '96/60', hr: 112, gcs: 6, evm: [1, 1, 4], bgl: 7.8 },
      { time: '1440', rr: 14, o2: '15', spo2: 96, bp: '104/66', hr: 104, gcs: 8, evm: [2, 2, 4] }
    ],
    drugs: [
      ['1412', 'Club AED: shock (bystanders)'],
      ['1419', 'Took over CPR, 110/min'],
      ['1421', 'AED shock'],
      ['1424', 'i-gel size 4'],
      ['1426', 'EOC Clinician consult'],
      ['1427', 'AED shock'],
      ['1429', 'ROSC'],
      ['1434', 'Second crew: to Streaky Bay Hosp'],
      ['1445', 'Handover Streaky Bay Hosp']
    ],
    marks: []
  },



  keith: {
    label: 'Keith, 79: not starting CPR (AO)',
    short: 'Keith',
    walk: '/modules/not-starting-cpr-ao/?ending=a',
    // From /modules/not-starting-cpr-ao/ ending A (1 Dec 2026): obvious signs of death, CPR not started, EOC Clinician consulted, SAPOL attend. The crew does not declare life extinct (lead instructor). All times are the walk-through's; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Cardiac arrest, unwitnessed, obvious signs of death (rigor mortis, dependent lividity). CPR not initiated (CPP-020-AO).',
      recommendation: 'Not transported. CPR not initiated: obvious signs of death. EOC Clinician consulted 0709: agrees, no resuscitation. Life extinct NOT declared by crew. SAPOL requested via EOC, attended 0735 and took over the scene after handover from crew. SAPOL to contact GP re cause of death and arrange funeral director with family. Wife Joan with daughter (en route) and SAPOL.',
      ecg: 'Not applied: CPR not initiated (obvious signs of death).'
    },
    sections: {
      pc: 'Found unresponsive in bed by wife ~0655. Last seen well ~2215 last night.',
      phx: 'Per wife: heart condition (details unknown).',
      medn: 'Heart tablets (wife). Nil Advance Care Directive known.',
      hx: 'Pt went to bed ~2215, well. Wife and pt sleep in separate rooms. Wife took him a cup of tea ~0655: would not wake, cold. Called 000. No CPR by wife.',
      oa: '79M supine in bed, back bedroom. Wife (Joan, 76) met crew at door.',
      cns: '0705: unresponsive to voice and pain. GCS 3. Pupils fixed and dilated.',
      skin: 'Cold to touch. Clear dependent lividity over back and posterior arms. Rigor mortis in jaw and elbows.',
      cvs: 'No carotid pulse.',
      resp: 'Apnoeic.',
      pain: 'Nil (unresponsive).',
      survey: '',
      care: '0704 on scene. AO1 to pt: unresponsive, apnoeic, pulseless. 0705 findings: cold, rigor jaw + elbows, clear dependent lividity back + posterior arms (pt gently rolled), pupils fixed + dilated, nil injuries. Last seen well 2215, nil CPR prior to arrival, nil ACD known.\nCPR not initiated: obvious signs of death (CPP-020-AO).\n0709 EOC Clinician consulted: agrees, no resuscitation; SAPOL requested via EOC. Life extinct not declared by crew.\nWife supported, told of death 0712; daughter called by wife. 0735 SAPOL (Wudinna) attended: verbal handover, SAPOL took over scene. 0745 clear.'
    },
    tips: {
      care: 'Write what you saw that made CPR inappropriate, in plain words and with the time: where the rigor was, where the lividity was, the skin, the pupils. Then the consult, the SAPOL request and the handover.',
      recommendation: 'Not transported: say why (CPP-020-AO), who was consulted, that life extinct was not declared by the crew, and who took over (SAPOL).',
      cns: 'Pupils matter here: fixed and dilated is part of what you found.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark (lividity goes in the skin section, in words).',
      info: 'Not ticked: no written information given (SAPOL take over).', consult: 'Ticked: EOC Clinician consulted at 0709.'
    },
    ticks: ['consult'],
    obs: [
      { time: '0705', rr: 0, o2: 'RA', hr: 0, gcs: 3, evm: [1, 1, 1] }
    ],
    drugs: [
      ['0655', 'Found by wife (last seen 2215)'],
      ['0704', 'On scene'],
      ['0705', 'Obvious signs of death: CPR not initiated'],
      ['0709', 'EOC Clinician consult; SAPOL requested'],
      ['0735', 'SAPOL on scene, handover'],
      ['0745', 'Clear']
    ],
    marks: []
  },
  keithAR: {
    label: 'Keith, 79: not starting CPR (AR)',
    short: 'Keith (AR)',
    walk: '/modules/not-starting-cpr-ao/?scope=ar&ending=a',
    walkStudent: '/modules/not-starting-cpr-ao/?scope=ar&mode=student&ending=a',
    // From /modules/not-starting-cpr-ao/ ending A (1 Dec 2026): obvious signs of death, CPR not started, EOC Clinician consulted, SAPOL attend. The crew does not declare life extinct (lead instructor). All times are the walk-through's; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Cardiac arrest, unwitnessed, obvious signs of death (rigor mortis, dependent lividity). CPR not initiated (CPP-040-AR).',
      recommendation: 'Not transported. CPR not initiated: obvious signs of death. EOC Clinician consulted 0709: agrees, no resuscitation. Life extinct NOT declared by crew. SAPOL requested via EOC, attended 0735 and took over the scene after handover from crew. SAPOL to contact GP re cause of death and arrange funeral director with family. Wife Joan with daughter (en route) and SAPOL.',
      ecg: 'Not applied: CPR not initiated (obvious signs of death).'
    },
    sections: {
      pc: 'Found unresponsive in bed by wife ~0655. Last seen well ~2215 last night.',
      phx: 'Per wife: heart condition (details unknown).',
      medn: 'Heart tablets (wife). Nil Advance Care Directive known.',
      hx: 'Pt went to bed ~2215, well. Wife and pt sleep in separate rooms. Wife took him a cup of tea ~0655: would not wake, cold. Called 000. No CPR by wife.',
      oa: '79M supine in bed, back bedroom. Wife (Joan, 76) met crew at door.',
      cns: '0705: unresponsive to voice and pain. GCS 3. Pupils fixed and dilated.',
      skin: 'Cold to touch. Clear dependent lividity over back and posterior arms. Rigor mortis in jaw and elbows.',
      cvs: 'No carotid pulse.',
      resp: 'Apnoeic.',
      pain: 'Nil (unresponsive).',
      survey: '',
      care: '0704 on scene. AR1 to pt: unresponsive, apnoeic, pulseless. 0705 findings: cold, rigor jaw + elbows, clear dependent lividity back + posterior arms (pt gently rolled), pupils fixed + dilated, nil injuries. Last seen well 2215, nil CPR prior to arrival, nil ACD known.\nCPR not initiated: obvious signs of death (CPP-040-AR).\n0709 EOC Clinician consulted: agrees, no resuscitation; SAPOL requested via EOC. Life extinct not declared by crew.\nWife supported, told of death 0712; daughter called by wife. 0735 SAPOL (Wudinna) attended: verbal handover, SAPOL took over scene. 0745 clear.'
    },
    tips: {
      care: 'Write what you saw that made CPR inappropriate, in plain words and with the time: where the rigor was, where the lividity was, the skin, the pupils. Then the consult, the SAPOL request and the handover.',
      recommendation: 'Not transported: say why (CPP-040-AR), who was consulted, that life extinct was not declared by the crew, and who took over (SAPOL).',
      cns: 'Pupils matter here: fixed and dilated is part of what you found.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark (lividity goes in the skin section, in words).',
      info: 'Not ticked: no written information given (SAPOL take over).', consult: 'Ticked: EOC Clinician consulted at 0709.'
    },
    ticks: ['consult'],
    obs: [
      { time: '0705', rr: 0, o2: 'RA', hr: 0, gcs: 3, evm: [1, 1, 1] }
    ],
    drugs: [
      ['0655', 'Found by wife (last seen 2215)'],
      ['0704', 'On scene'],
      ['0705', 'Obvious signs of death: CPR not initiated'],
      ['0709', 'EOC Clinician consult; SAPOL requested'],
      ['0735', 'SAPOL on scene, handover'],
      ['0745', 'Clear']
    ],
    marks: []
  },

  archie: {
    label: 'Archie, 2: cardiac arrest, drowning (AO)',
    short: 'Archie',
    walk: '/modules/cardiac-arrest-paeds-ao/?ending=a',
    // From /modules/cardiac-arrest-paeds-ao/ ending A (1 Dec 2026): drowning at the Cummins pool, lifeguard CPR, no shocks, i-gel, signs of life 1523, Cummins Hospital 1529. All times are the walk-through's; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Paediatric cardiac arrest, drowning (toddler pool). Lifeguard CPR. No shocks advised. Signs of life 1523 after effective ventilation.',
      recommendation: 'Transported to Cummins Hospital (3 min), hospital notified via EOC. Found ~1510, lifeguard CPR from ~1510, our CPR 1517, AED no shock x3 (pads moved ant/post 1519), i-gel size 2 1520 (removed 1523: gagging), signs of life 1523. EOC Clinician consulted 1521 + 1524. GCS 6 to 9, SpO2 86 to 95% on O2. Pads left on: re-arrest risk. Port Lincoln paramedics paged.',
      ecg: 'AED: no shock advised 1513 (pool AED), 1519, 1521. Pads moved to anterior/posterior 1519.'
    },
    sections: {
      pc: 'Pulled from the toddler pool at the Cummins swimming pool ~1510, no signs of life. Lifeguard CPR from ~1510.',
      phx: 'Nil (mother).',
      medn: 'Nil. NKDA.',
      hx: 'Pt (2, ~12 kg est.) slipped into the toddler pool while mother helped his sister. Found face down by lifeguard ~1510 (time under water unknown, a few minutes at most per mother). Lifeguard (Mia, 17) started CPR with mouth-to-mouth; pool manager called 000 and applied pool AED: no shock advised. Mother Jess on scene.',
      oa: '2M supine on pool concourse, wet, cyanosed, no signs of life. Lifeguard CPR in progress, pool AED on with adult pads both on the anterior chest.',
      cns: 'Unresponsive, no signs of life on arrival. Signs of life 1523: gagging on i-gel, coughing water, moving arms, breathing. 1524 GCS 6 (E1 V2 M3). 1529 GCS 9 (E2 V3 M4).',
      skin: 'Cyanosed, cold, wet on arrival. 1529 pale, cool, dried and wrapped.',
      cvs: 'No signs of life on arrival. 1524 HR 150. 1529 HR 138.',
      resp: 'Gasping only on arrival: suctioned (water), OPA, BVM + O2 with good chest rise, CPR 30:2. i-gel size 2 1520, good chest rise, paused compressions for breaths. 1523 i-gel removed (gagging), suction, O2. 1524 RR 12 shallow, SpO2 86% on high-flow O2. 1529 RR 24, SpO2 95%.',
      pain: 'Unable to assess.',
      survey: '',
      care: '1517 on scene. AO2 took over compressions from lifeguard (she stayed to swap), AO1 airway: suction, OPA, BVM + O2, chest rise confirmed, CPR 30:2, about 1/3 chest depth. Clinical support requested.\n1519 AED pads moved to anterior/posterior (adult pads, no paediatric pads: reasonable per CPP-043-AO). No shock advised. 1520 i-gel size 2, 1st attempt, good chest rise.\n1521 EOC Clinician consulted early (CPR in progress): continue, hospital notified, Port Lincoln paged.\n1523 signs of life: stop CPR, basic care, EOC Clinician consulted, transport and notify. i-gel removed (gagging), lateral, suction, high-flow O2, kept warm. 1524 EOC Clinician: transport now.\n1526 mobile, AO1 in back, pads left on, mother in front. 1529 Cummins Hospital, ISBAR handover.'
    },
    tips: {
      care: 'Every time goes in: found, CPR started (by whom), our arrival, each AED analysis and where the pads went, the i-gel (and when it came out), each consult, signs of life.',
      resp: 'In a drowning, the breaths are the treatment: say how you knew they worked (chest rise).',
      cns: 'Write the GCS as E, V and M with times: the trend matters. Use the paediatric verbal score as your service does.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: a drowning, not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1521 (early, during CPR) and 1524 (signs of life).'
    },
    ticks: ['consult'],
    obs: [
      { time: '1524', rr: 12, o2: '15', spo2: 86, hr: 150, gcs: 6, evm: [1, 2, 3] },
      { time: '1529', rr: 24, o2: '15', spo2: 95, hr: 138, gcs: 9, evm: [2, 3, 4] }
    ],
    drugs: [
      ['1510', 'Found, lifeguard CPR'],
      ['1513', 'Pool AED: no shock'],
      ['1517', 'Took over CPR, BVM + O2'],
      ['1519', 'Pads ant/post; no shock'],
      ['1520', 'i-gel size 2'],
      ['1521', 'EOC Clinician consult'],
      ['1523', 'Signs of life; i-gel out'],
      ['1526', 'Mobile to Cummins Hosp'],
      ['1529', 'Handover Cummins Hosp']
    ],
    marks: []
  },
  archieAR: {
    label: 'Archie, 2: cardiac arrest, drowning (AR)',
    short: 'Archie (AR)',
    walk: '/modules/cardiac-arrest-paeds-ao/?scope=ar&ending=a',
    walkStudent: '/modules/cardiac-arrest-paeds-ao/?scope=ar&mode=student&ending=a',
    // From /modules/cardiac-arrest-paeds-ao/ ending A (1 Dec 2026): drowning at the Cummins pool, lifeguard CPR, no shocks, BVM + OPA, signs of life 1523, Cummins Hospital 1529. All times are the walk-through's; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Paediatric cardiac arrest, drowning (toddler pool). Lifeguard CPR. No shocks advised. Signs of life 1523 after effective ventilation.',
      recommendation: 'Transported to Cummins Hospital (3 min), hospital notified via EOC. Found ~1510, lifeguard CPR from ~1510, our CPR 1517, AED no shock x3 (pads moved ant/post 1519), BVM + OPA with good chest rise, signs of life 1523 (OPA removed: gagging). EOC Clinician consulted 1521 + 1524. GCS 6 to 9, SpO2 86 to 95% on O2. Pads left on: re-arrest risk. Port Lincoln paramedics paged.',
      ecg: 'AED: no shock advised 1513 (pool AED), 1519, 1521. Pads moved to anterior/posterior 1519.'
    },
    sections: {
      pc: 'Pulled from the toddler pool at the Cummins swimming pool ~1510, no signs of life. Lifeguard CPR from ~1510.',
      phx: 'Nil (mother).',
      medn: 'Nil. NKDA.',
      hx: 'Pt (2, ~12 kg est.) slipped into the toddler pool while mother helped his sister. Found face down by lifeguard ~1510 (time under water unknown, a few minutes at most per mother). Lifeguard (Mia, 17) started CPR with mouth-to-mouth; pool manager called 000 and applied pool AED: no shock advised. Mother Jess on scene.',
      oa: '2M supine on pool concourse, wet, cyanosed, no signs of life. Lifeguard CPR in progress, pool AED on with adult pads both on the anterior chest.',
      cns: 'Unresponsive, no signs of life on arrival. Signs of life 1523: gagging on OPA, coughing water, moving arms, breathing. 1524 GCS 6 (E1 V2 M3). 1529 GCS 9 (E2 V3 M4).',
      skin: 'Cyanosed, cold, wet on arrival. 1529 pale, cool, dried and wrapped.',
      cvs: 'No signs of life on arrival. 1524 HR 150. 1529 HR 138.',
      resp: 'Gasping only on arrival: suctioned (water), OPA, BVM + O2 with good chest rise, CPR 30:2, short pause for each pair of breaths. 1523 OPA removed (gagging), suction, O2. 1524 RR 12 shallow, SpO2 86% on high-flow O2. 1529 RR 24, SpO2 95%.',
      pain: 'Unable to assess.',
      survey: '',
      care: '1517 on scene. AR2 took over compressions from lifeguard (she stayed to swap), AR1 airway: suction, OPA, BVM + O2, chest rise confirmed, CPR 30:2, about 1/3 chest depth. Clinical support requested.\n1519 AED pads moved to anterior/posterior (adult pads, no paediatric pads: reasonable per CPP-043-AR). No shock advised. BVM + OPA, good chest rise (no i-gel for ARs in children).\n1521 EOC Clinician consulted early (CPR in progress): continue, hospital notified, Port Lincoln paged.\n1523 signs of life: cease CPR, basic care, EOC Clinician consulted (advised transport). OPA removed (gagging), lateral, suction, high-flow O2, kept warm. 1524 EOC Clinician: transport now.\n1526 mobile, AR1 in back, pads left on, mother in front. 1529 Cummins Hospital, ISBAR handover.'
    },
    tips: {
      care: 'Every time goes in: found, CPR started (by whom), our arrival, each AED analysis and where the pads went, the airway (OPA, BVM), each consult, signs of life.',
      resp: 'In a drowning, the breaths are the treatment: say how you knew they worked (chest rise).',
      cns: 'Write the GCS as E, V and M with times: the trend matters. Use the paediatric verbal score as your service does.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: a drowning, not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1521 (early, during CPR) and 1524 (signs of life).'
    },
    ticks: ['consult'],
    obs: [
      { time: '1524', rr: 12, o2: '15', spo2: 86, hr: 150, gcs: 6, evm: [1, 2, 3] },
      { time: '1529', rr: 24, o2: '15', spo2: 95, hr: 138, gcs: 9, evm: [2, 3, 4] }
    ],
    drugs: [
      ['1510', 'Found, lifeguard CPR'],
      ['1513', 'Pool AED: no shock'],
      ['1517', 'Took over CPR, BVM + O2'],
      ['1519', 'Pads ant/post; no shock'],
      ['1521', 'EOC Clinician consult'],
      ['1523', 'Signs of life; OPA out'],
      ['1526', 'Mobile to Cummins Hosp'],
      ['1529', 'Handover Cummins Hosp']
    ],
    marks: []
  },

  emma: {
    label: 'Emma, 29: imminent birth (AO)',
    short: 'Emma',
    walk: '/modules/pregnancy-birth-ao/?ending=a',
    // From /modules/pregnancy-birth-ao/ ending A (1 Dec 2026): an uncomplicated birth on scene near Elliston, placenta, transport to Port Lincoln. This is Emma's card; the newborn gets her own (see the tip). All times are the walk-through's; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Imminent birth at home, 39+2 weeks, G2 P1. Uncomplicated vaginal birth 0427 (live female). Placenta 0446, physiological.',
      recommendation: 'Transport mother and newborn to Port Lincoln Hospital (booked birthing hospital) as advised by EOC Clinician; notified. Birth 0427, APGAR 8 and 9, cord clamped and cut after > 1 min. Placenta 0446 complete in bag. EBL ~250 mL, fundus checks and pads monitored. Obs within pregnancy RDR ranges. Watch for PPH.',
      ecg: 'Not indicated.'
    },
    sections: {
      pc: 'Strong labour, urge to push, 39+2 weeks, 2nd baby.',
      phx: 'G2 P1. Previous labour 6 hours, vaginal birth. No complications this pregnancy (orange book). Singleton.',
      medn: 'Pregnancy vitamins only (DSY). Nil known allergies.',
      hx: 'Contractions from ~0200, every 2 min and strong by 0400. Waters broke ~0330, clear. Fetal movements normal today. Booked at Port Lincoln Hospital (~2 h). Partner Ben called 000.',
      oa: '29F on hands and knees on lounge room floor, contracting, urge to push and to open bowels. Partner present. Orange book on table.',
      cns: 'Alert, GCS 15, coping with contractions.',
      skin: 'Warm, pink.',
      cvs: 'HR 96, BP 118/72 between contractions (pregnancy RDR chart).',
      resp: 'RR 20, SpO2 99% RA.',
      pain: 'Labour pain, coping; no analgesia given (birth imminent).',
      survey: '',
      care: '0410 on scene. History (CTL-128): G2P1, 39+2/40, singleton, waters 0330 clear, contractions q2 min, urge to push. VPA with consent during contraction. Birth imminent: remained on scene.\n0414 EOC Clinician consulted: stay; clinical support/MedSTAR Kids notified. Maternity kit + newborn resus kit set up, room and towels warmed.\n0424 crowning, warm combine perineal guarding, panting encouraged. 0426 head born. 0427 shoulders and body with next contraction: live female, cried immediately. Dried, skin-to-skin, beanie, warm blankets. APGAR 8 (1 min), 9 (5 min).\n0429 cord clamped x3 (10/15/20 cm), cut between 2 furthest from newborn. VPA: nil significant tear, minimal bleeding.\n0446 placenta delivered (gush that stopped, cord lengthening), maternal effort + gravity only; bagged. EBL ~250 mL. Encouraged to void.\nTransported semi-recumbent with newborn, ambulance warmed, as per EOC Clinician; receiving facility notified.'
    },
    tips: {
      care: 'Every time goes in: waters, the head, the birth, the cord, the placenta, each consult. The newborn has her own PCR (time of birth, APGAR at 1 and 5 min, temperature every 15 min, CPP-012-AO).',
      phx: 'G and P, gestation, number of fetuses, complications, the orange book: the CTL-128 history.',
      pain: 'In labour: pain relief as per the pain protocol (no opiates or ketamine). Say what was offered and why.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark (perineal findings go in the care notes).',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 0414 and after the birth.'
    },
    ticks: ['consult'],
    obs: [
      { time: '0413', rr: 20, o2: 'RA', spo2: 99, bp: '118/72', hr: 96, temp: 36.9, gcs: 15, evm: [4, 5, 6] },
      { time: '0450', rr: 18, o2: 'RA', spo2: 99, bp: '112/70', hr: 92, gcs: 15, evm: [4, 5, 6] }
    ],
    drugs: [
      ['0330', 'Waters broke (clear)'],
      ['0410', 'On scene: birth imminent'],
      ['0414', 'EOC Clinician consult'],
      ['0426', 'Head born'],
      ['0427', 'Birth: live female, cried'],
      ['0429', 'Cord clamped and cut'],
      ['0446', 'Placenta (EBL ~250 mL)']
    ],
    marks: []
  },
  emmaAR: {
    label: 'Emma, 29: imminent birth (AR)',
    short: 'Emma (AR)',
    walk: '/modules/pregnancy-birth-ao/?scope=ar&ending=a',
    walkStudent: '/modules/pregnancy-birth-ao/?scope=ar&mode=student&ending=a',
    // From /modules/pregnancy-birth-ao/ ending A (1 Dec 2026): an uncomplicated birth on scene near Elliston, placenta, transport to Port Lincoln. This is Emma's card; the newborn gets her own (see the tip). All times are the walk-through's; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Imminent birth at home, 39+2 weeks, G2 P1. Uncomplicated vaginal birth 0427 (live female). Placenta 0446, physiological.',
      recommendation: 'Transport mother and newborn to Port Lincoln Hospital (booked birthing hospital) as advised by EOC Clinician; notified. Birth 0427, APGAR 8 and 9, cord clamped and cut after > 1 min. Placenta 0446 complete in bag. EBL ~250 mL, fundus checks and pads monitored. Obs within pregnancy RDR ranges. Watch for PPH.',
      ecg: 'Not indicated.'
    },
    sections: {
      pc: 'Strong labour, urge to push, 39+2 weeks, 2nd baby.',
      phx: 'G2 P1. Previous labour 6 hours, vaginal birth. No complications this pregnancy (orange book). Singleton.',
      medn: 'Pregnancy vitamins only (DSY). Nil known allergies.',
      hx: 'Contractions from ~0200, every 2 min and strong by 0400. Waters broke ~0330, clear. Fetal movements normal today. Booked at Port Lincoln Hospital (~2 h). Partner Ben called 000.',
      oa: '29F on hands and knees on lounge room floor, contracting, urge to push and to open bowels. Partner present. Orange book on table.',
      cns: 'Alert, GCS 15, coping with contractions.',
      skin: 'Warm, pink.',
      cvs: 'HR 96, BP 118/72 between contractions (pregnancy RDR chart).',
      resp: 'RR 20, SpO2 99% RA.',
      pain: 'Labour pain, coping; no analgesia given (birth imminent).',
      survey: '',
      care: '0410 on scene. History (CTL-128): G2P1, 39+2/40, singleton, waters 0330 clear, contractions q2 min, urge to push. VPA with consent during contraction. Birth imminent: remained on scene.\n0414 EOC Clinician consulted: stay; clinical support/MedSTAR Kids notified. Maternity kit + newborn resus kit set up, room and towels warmed.\n0424 crowning, warm combine perineal guarding, panting encouraged. 0426 head born. 0427 shoulders and body with next contraction: live female, cried immediately. Dried, skin-to-skin, beanie, warm blankets. APGAR 8 (1 min), 9 (5 min).\n0429 cord clamped x3 (10/15/20 cm), cut between 2 furthest from newborn. VPA: nil significant tear, minimal bleeding.\n0446 placenta delivered (gush that stopped, cord lengthening), maternal effort + gravity only; bagged. EBL ~250 mL. Encouraged to void.\nTransported semi-recumbent with newborn, ambulance warmed, as per EOC Clinician; receiving facility notified.'
    },
    tips: {
      care: 'Every time goes in: waters, the head, the birth, the cord, the placenta, each consult. The newborn has her own PCR (time of birth, APGAR at 1 and 5 min, temperature every 15 min, CPP-035-AR).',
      phx: 'G and P, gestation, number of fetuses, complications, the orange book: the CTL-128 history.',
      pain: 'In labour: pain relief as per the pain protocol. Say what was offered and why.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark (perineal findings go in the care notes).',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 0414 and after the birth.'
    },
    ticks: ['consult'],
    obs: [
      { time: '0413', rr: 20, o2: 'RA', spo2: 99, bp: '118/72', hr: 96, temp: 36.9, gcs: 15, evm: [4, 5, 6] },
      { time: '0450', rr: 18, o2: 'RA', spo2: 99, bp: '112/70', hr: 92, gcs: 15, evm: [4, 5, 6] }
    ],
    drugs: [
      ['0330', 'Waters broke (clear)'],
      ['0410', 'On scene: birth imminent'],
      ['0414', 'EOC Clinician consult'],
      ['0426', 'Head born'],
      ['0427', 'Birth: live female, cried'],
      ['0429', 'Cord clamped and cut'],
      ['0446', 'Placenta (EBL ~250 mL)']
    ],
    marks: []
  },

  newborn: {
    label: 'Baby Ashdown, newborn: born flat (AO)',
    short: 'Baby Ashdown',
    walk: '/modules/newborn-care-ao/?ending=b',
    // From /modules/newborn-care-ao/ ending B (2 Dec 2026): term baby born flat south of Arno Bay at 2158, ventilated, HR 80 then 110, breathing by 2201, transport to Cleve. This is the baby's card; Lucy (the mother) has her own PCR. All times and findings are the walk-through's; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Newborn, term (39 weeks), born 2158 not breathing: newborn resuscitation (ventilation, then IPPV with 100% O2). Meconium-stained liquor. Breathing and crying from 2201.',
      recommendation: 'Transported with mother to Cleve Hospital as advised by EOC Clinician and MedSTAR Kids; hospital notified. Born 2158 apnoeic, floppy. IPPV from 2158:20 (room air), chest rise after suction (meconium) 2159, O2 100% from 2159:20. HR 80 (2159:40) to 110 (2200:30). Own breathing 2201. APGAR 2 (1 min), 7 (5 min). Temp and BGL as below. Watch breathing, temperature and BGL.',
      ecg: 'Not indicated.'
    },
    sections: {
      pc: 'Newborn born 2158 at home, not breathing, floppy.',
      phx: 'Term (39 weeks) 3rd baby; uncomplicated pregnancy (mother). Waters broke ~2135, meconium stained.',
      medn: 'Nil.',
      hx: 'Mother Lucy (31) in fast labour, crew on scene 2155. Head then body born 2158 with consecutive contractions. Born blue, floppy, apnoeic, no cry.',
      oa: 'Male newborn, blue and floppy, apnoeic, meconium at the mouth. Cool lounge room.',
      cns: 'Floppy, no response at birth. 2201 grimace, crying, moving all limbs.',
      skin: 'Blue at birth. 2203 pink centrally, hands and feet blue.',
      cvs: '2159:40 HR 80 (stethoscope). 2200:30 HR 110. 2205 HR 140.',
      resp: 'Apnoeic at birth. IPPV 40-60/min. 2201 own breaths, crying. 2205 RR 50, regular. SpO2 (right hand) 82% at 2201.',
      pain: 'Not applicable.',
      survey: '',
      care: '2158 born, apnoeic, white/floppy at 10 s: stimulation stopped, IPPV room air 40-60/min, head neutral, towel under shoulders. NeoHelp suit on, TransWarmer (lined) under.\n2159 chest not rising: MRSOPA: mouth then nose suctioned (meconium), smaller mask refitted with firmer seal: chest rise.\n2159:20 100% O2 10 L/min (after 60 s). 2159 clinical support requested; EOC Clinician + MedSTAR Kids.\n2159:40 HR 80: IPPV with 100% O2 continued. 2200:30 HR 110. 2201 gasping then own breathing and crying; IPPV stopped. APGAR 2 (1 min), 7 (5 min).\n2215 temp 36.6 axilla, BGL 3.2.\n2220 mobile to Cleve Hospital with mother, ambulance warmed to 25 degrees; receiving facility notified.'
    },
    tips: {
      care: 'Every time goes in: birth, 10 s, start of breaths, chest rise, oxygen at 60 s, each heart rate, own breathing, APGAR at 1 and 5 min, temperature every 15 min (CPP-012-AO).',
      resp: 'Say how you knew the breaths worked: chest rise, then a rising heart rate.',
      skin: 'Hands and feet can stay blue for a while after birth; write central colour separately.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician (and MedSTAR Kids) consulted from 2159.'
    },
    ticks: ['consult'],
    obs: [
      { time: '2200', o2: '10', hr: 80 },
      { time: '2205', rr: 50, o2: '10', hr: 140 },
      { time: '2215', rr: 48, o2: 'RA', hr: 136, temp: 36.6 }
    ],
    drugs: [
      ['2158', 'Born: apnoeic, floppy'],
      ['2158', 'IPPV room air'],
      ['2159', 'Suction (meconium); chest rise'],
      ['2159', 'O2 100% 10 L/min'],
      ['2200', 'HR 80 to 110'],
      ['2201', 'Own breathing, crying'],
      ['2215', 'Temp 36.6, BGL 3.2']
    ],
    marks: []
  },
  newbornAR: {
    label: 'Baby Ashdown, newborn: born flat (AR)',
    short: 'Baby Ashdown (AR)',
    walk: '/modules/newborn-care-ao/?scope=ar&ending=b',
    walkStudent: '/modules/newborn-care-ao/?scope=ar&mode=student&ending=b',
    // From /modules/newborn-care-ao/ ending B (2 Dec 2026): term baby born flat south of Arno Bay at 2158, ventilated, HR 80 then 110, breathing by 2201, transport to Cleve. This is the baby's card; Lucy (the mother) has her own PCR. All times and findings are the walk-through's; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Newborn, term (39 weeks), born 2158 not breathing: newborn resuscitation (ventilation, then IPPV with 100% O2). Meconium-stained liquor. Breathing and crying from 2201.',
      recommendation: 'Transported with mother to Cleve Hospital as advised by EOC Clinician and MedSTAR Kids; hospital notified. Born 2158 apnoeic, floppy. IPPV from 2158:20 (room air), chest rise after suction (meconium) 2159, O2 100% from 2159:20. HR 80 (2159:40) to 110 (2200:30). Own breathing 2201. APGAR 2 (1 min), 7 (5 min). Temp and BGL as below. Watch breathing, temperature and BGL.',
      ecg: 'Not indicated.'
    },
    sections: {
      pc: 'Newborn born 2158 at home, not breathing, floppy.',
      phx: 'Term (39 weeks) 3rd baby; uncomplicated pregnancy (mother). Waters broke ~2135, meconium stained.',
      medn: 'Nil.',
      hx: 'Mother Lucy (31) in fast labour, crew on scene 2155. Head then body born 2158 with consecutive contractions. Born blue, floppy, apnoeic, no cry.',
      oa: 'Male newborn, blue and floppy, apnoeic, meconium at the mouth. Cool lounge room.',
      cns: 'Floppy, no response at birth. 2201 grimace, crying, moving all limbs.',
      skin: 'Blue at birth. 2203 pink centrally, hands and feet blue.',
      cvs: '2159:40 HR 80 (stethoscope). 2200:30 HR 110. 2205 HR 140.',
      resp: 'Apnoeic at birth. IPPV 40-60/min. 2201 own breaths, crying. 2205 RR 50, regular.',
      pain: 'Not applicable.',
      survey: '',
      care: '2158 born, apnoeic, white/floppy at 10 s: stimulation stopped, IPPV room air 40-60/min, head neutral, towel under shoulders. NeoHelp suit and TransWarmer (lined) as advised by EOC Clinician.\n2159 chest not rising: Mask seal and head position checked, mouth and nose suctioned (meconium), smaller mask refitted: chest rise. EOC Clinician consulted (breathing still ineffective).\n2159:20 100% O2 10 L/min (after 60 s). 2159 clinical support requested; EOC Clinician + MedSTAR Kids.\n2159:40 HR 80: IPPV with 100% O2 continued. 2200:30 HR 110. 2201 gasping then own breathing and crying; IPPV stopped. APGAR 2 (1 min), 7 (5 min).\n2215 temp 36.6 axilla, BGL 3.2.\n2220 mobile to Cleve Hospital with mother, ambulance warmed to 25 degrees; receiving facility notified.'
    },
    tips: {
      care: 'Every time goes in: birth, 10 s, start of breaths, chest rise, oxygen at 60 s, each heart rate, own breathing, APGAR at 1 and 5 min, temperature every 15 min (CPP-035-AR).',
      resp: 'Say how you knew the breaths worked: chest rise, then a rising heart rate.',
      skin: 'Hands and feet can stay blue for a while after birth; write central colour separately.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician (and MedSTAR Kids) consulted from 2159.'
    },
    ticks: ['consult'],
    obs: [
      { time: '2200', o2: '10', hr: 80 },
      { time: '2205', rr: 50, o2: '10', hr: 140 },
      { time: '2215', rr: 48, o2: 'RA', hr: 136, temp: 36.6 }
    ],
    drugs: [
      ['2158', 'Born: apnoeic, floppy'],
      ['2158', 'IPPV room air'],
      ['2159', 'Suction (meconium); chest rise'],
      ['2159', 'O2 100% 10 L/min'],
      ['2200', 'HR 80 to 110'],
      ['2201', 'Own breathing, crying'],
      ['2215', 'Temp 36.6, BGL 3.2']
    ],
    marks: []
  },

  megan: {
    label: 'Megan Ardley, 34: PPH after a home birth (AO)',
    short: 'Megan Ardley',
    walk: '/modules/pph-ao/?ending=c',
    // From /modules/pph-ao/ ending C (6 Dec 2026): quick birth in Streaky Bay at 1524, placenta 1541, PPH from 1546, severe by 1552, carbetocin on EOC Clinician consult, transport to Streaky Bay Hospital. All times and findings are the walk-through's; DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Primary postpartum haemorrhage (Tone) after home birth 1524, physiological third stage. Severe: loss of radial pulse and altered GCS at 1552.',
      recommendation: 'Rapid extrication and transport to Streaky Bay Hospital on EOC Clinician advice; hospital notified. Birth 1524, placenta 1541, PPH from 1546, EBL ~1200 mL by 1552. Fundal massage from 1548 (fundus keeps softening). Carbetocin 100 microg IM 1554 on EOC Clinician consult. All soaked items and the placenta (separate biohazard bag) with patient. Baby with partner.',
      ecg: 'Not indicated.'
    },
    sections: {
      pc: 'Heavy PV bleeding after a home birth at 1524 (placenta 1541).',
      phx: '38 weeks, 4th baby, uncomplicated pregnancy. Previous births fast (last under 2 hours). No bleeding problems known.',
      medn: 'Pregnancy vitamins.',
      hx: 'Crew on scene 1516 for labour. Live female born 1524, well (baby has her own PCR). Placenta 1541 by maternal effort, physiological third stage (EBL ~300 mL). 1546 gush, pads soaked, EBL ~600 mL. 1552 EBL ~1200 mL.',
      oa: '34F lying on the lounge room floor, baby skin to skin, pale. Pads and towels soaked; all kept.',
      cns: '1546 GCS 15. 1552 GCS 14 (confused: E4 V4 M6), asking where she is.',
      skin: 'Pale from 1546; pale, cool and sweaty at 1552.',
      cvs: '1546 HR 112, BP 118/74. 1552 HR 132, no radial pulse, BP 84/50.',
      resp: 'RR 20 at 1546, 26 at 1552. Chest clear.',
      pain: 'Cramping abdominal pain with fundal massage.',
      survey: '1548 fundus soft and high above the umbilicus; firmed with massage then softened again. Perineum: no obvious bleeding tear.',
      care: '1546 PPH recognised: lying flat, kept warm, baby skin to skin. Bladder: encouraged to void without standing.\n1548 EOC Clinician consulted, clinical support requested (Perinatal Advice Line involved). Consent: fundus soft and high; fundal massage until firm, then hands off.\n1550 fundus soft again: massage repeated.\n1552 no radial pulse, GCS 14: EOC Clinician re-consulted (severe).\n1554 carbetocin 100 microg IM (left thigh) on EOC Clinician consult.\n1556 rapid extrication, mobile to Streaky Bay Hospital, fundal massage continued en route. Baby with partner (car seat) as advised.\n1601 arrived; handover with soaked pads and placenta.'
    },
    tips: {
      care: 'Every time goes in: birth, placenta, the first heavy loss, each consult, each massage, the drug and who advised it.',
      survey: 'Write what the fundus felt like and where it was, each time you checked it (CPPRO-023).',
      cvs: 'A drop in BP is a very late sign: write the pulse rate and perfusion each time (CPP-053-AO).'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted 1548 and 1553 (carbetocin).'
    },
    ticks: ['consult'],
    obs: [
      { time: '1546', rr: 20, o2: 'RA', spo2: 98, bp: '118/74', hr: 112, gcs: 15, evm: [4, 5, 6] },
      { time: '1552', rr: 26, o2: 'RA', spo2: 96, bp: '84/50', hr: 132, gcs: 14, evm: [4, 4, 6] },
      { time: '1558', rr: 24, o2: 'RA', bp: '88/54', hr: 128, gcs: 14, evm: [4, 4, 6] }
    ],
    drugs: [
      ['1524', 'Birth: live female'],
      ['1541', 'Placenta (EBL ~300 mL)'],
      ['1546', 'PPH: EBL ~600 mL'],
      ['1548', 'EOC Clinician consult; fundal massage'],
      ['1552', 'Severe: no radial, GCS 14'],
      ['1554', 'Carbetocin 100 microg IM (consult)'],
      ['1556', 'Mobile to Streaky Bay Hospital']
    ],
    marks: []
  },
  meganAR: {
    label: 'Megan Ardley, 34: PPH after a home birth (AR)',
    short: 'Megan Ardley (AR)',
    walk: '/modules/pph-ao/?scope=ar&ending=c',
    walkStudent: '/modules/pph-ao/?scope=ar&mode=student&ending=c',
    // From /modules/pph-ao/ ending C, AR version (6 Dec 2026): no fundal massage or carbetocin (AO and paramedic steps); consult, clinical support, rapid transport. DSY-written.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Primary postpartum haemorrhage after home birth 1524. Severe: loss of radial pulse and altered GCS at 1552.',
      recommendation: 'Rapid transport to Streaky Bay Hospital on EOC Clinician advice; hospital notified. Birth 1524, placenta 1541, PPH from 1546, EBL ~1200 mL by 1552. All soaked items and the placenta (separate biohazard bag) with patient. Baby with partner.',
      ecg: 'Not indicated.'
    },
    sections: {
      pc: 'Heavy PV bleeding after a home birth at 1524 (placenta 1541).',
      phx: '38 weeks, 4th baby, uncomplicated pregnancy. Previous births fast (last under 2 hours). No bleeding problems known.',
      medn: 'Pregnancy vitamins.',
      hx: 'Crew on scene 1516 for labour. Live female born 1524, well (baby has her own PCR). Placenta 1541 by maternal effort, physiological third stage (EBL ~300 mL). 1546 gush, pads soaked, EBL ~600 mL. 1552 EBL ~1200 mL.',
      oa: '34F lying on the lounge room floor, baby skin to skin, pale. Pads and towels soaked; all kept.',
      cns: '1546 GCS 15. 1552 GCS 14 (confused: E4 V4 M6), asking where she is.',
      skin: 'Pale from 1546; pale, cool and sweaty at 1552.',
      cvs: '1546 HR 112, BP 118/74. 1552 HR 132, no radial pulse, BP 84/50.',
      resp: 'RR 20 at 1546, 26 at 1552. Chest clear.',
      pain: 'Cramping abdominal pain .',
      survey: 'Abdomen soft and high at 1548. Perineum: no obvious bleeding tear.',
      care: '1546 PPH recognised: lying flat, kept warm, baby skin to skin. Bladder: encouraged to void without standing.\n1548 EOC Clinician consulted, clinical support requested (CPP-060-AR). Abdomen soft and high reported.\n1552 no radial pulse, GCS 14: EOC Clinician re-consulted (severe).\n1556 mobile to Streaky Bay Hospital as advised. Baby with partner (car seat).\n1601 arrived; handover with soaked pads and placenta.'
    },
    tips: {
      care: 'Every time goes in: birth, placenta, the first heavy loss, each consult and what the EOC Clinician advised.',
      cvs: 'A drop in BP is a very late sign: write the pulse rate and perfusion each time (CPP-053-AO).'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted 1548 and 1553.'
    },
    ticks: ['consult'],
    obs: [
      { time: '1546', rr: 20, o2: 'RA', spo2: 98, bp: '118/74', hr: 112, gcs: 15, evm: [4, 5, 6] },
      { time: '1552', rr: 26, o2: 'RA', spo2: 96, bp: '84/50', hr: 132, gcs: 14, evm: [4, 4, 6] },
      { time: '1558', rr: 24, o2: 'RA', bp: '86/52', hr: 130, gcs: 14, evm: [4, 4, 6] }
    ],
    drugs: [
      ['1524', 'Birth: live female'],
      ['1541', 'Placenta (EBL ~300 mL)'],
      ['1546', 'PPH: EBL ~600 mL'],
      ['1548', 'EOC Clinician consult'],
      ['1552', 'Severe: no radial, GCS 14'],
      ['1556', 'Mobile to Streaky Bay Hospital']
    ],
    marks: []
  },

  ron: {
    label: 'Ron, 67: hypoglycaemia (AO)',
    short: 'Ron',
    walk: '/modules/hypoglycaemia-ao/',
    // From /modules/hypoglycaemia-ao/. Departure and handover times are not given in the walk-through, so none are shown.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Hypoglycaemia (BGL 2.2): insulin-treated T2DM, missed lunch, working all day.',
      recommendation: 'Transported to Cummins Hospital (EOC Clinician), notified. Oral glucose 1730 ineffective, IM glucagon 1 mg 1744 (EOC Clinician). BGL 2.2, 2.6, 5.1. GCS now 15, eaten a sandwich. On insulin: watch for the hypo coming back. Clinical support requested.',
      ecg: 'Sinus tachycardia, then sinus rhythm.'
    },
    sections: {
      pc: 'Found confused + sweaty in the shed. Insulin-treated diabetic. BGL 2.2.',
      phx: 'Type 2 diabetes on insulin (8 yrs).',
      medn: 'Insulin (usual morning dose today), metformin, atorvastatin.',
      hx: 'Seeding since 0600, missed lunch. Last seen well ~1300 (two-way). Wife found him ~1710 in the machinery shed, sweaty, "not making sense". Nil fall known, nil head injury seen. Wife called SAAS.',
      oa: '67M sitting on the concrete floor of the machinery shed against a tractor tyre, pale + drenched in sweat. Looks at us, words muddled, pushes hand away. Water bottle beside him. Diesel smell, tractor off.',
      cns: 'GCS 13 (E4 V3 M6), confused, muddled speech. Strong cough on request. 1740: GCS 11 (E3 V3 M5), drowsy, weak cough. 1758: GCS 15.',
      skin: 'Pale, diaphoretic.',
      cvs: 'Pulse 104. BP 146/84. Nil blood loss.',
      resp: 'RR 18, nil resp distress. SpO2 97% RA. Airway clear.',
      pain: 'Nil c/o pain.',
      survey: '',
      care: 'BGL 2.2. Strong cough on request: oral glucose paste in small amounts 1730, swallowed. Clinical support requested.\n1740: BGL 2.6, GCS 11, weak cough: nil more oral glucose. EOC Clinician 1741: glucagon 1 mg IM, repeated back. Glucagon 1 mg L thigh 1744. 1758: BGL 5.1, GCS 15, sitting up. Sandwich eaten. Reluctant to go: reasons explained with wife, agreed. Carry chair to stretcher.'
    },
    tips: {
      survey: 'No injury found and no fall known: no secondary survey. A quick check for injury is still worth a line.',
      cns: 'Write the GCS as E V M: a falling score is the reason for the glucagon.',
      care: 'The cough test is your evidence that it was safe to give oral glucose: record it.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Glucagon injection site: left thigh (optional).',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1741.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '1728', rr: 18, o2: 'RA', spo2: 97, bp: '146/84', hr: 104, temp: 36.2, gcs: 13, evm: [4, 3, 6], bgl: 2.2 },
      { time: '1740', o2: 'RA', spo2: 97, bp: '142/80', hr: 100, gcs: 11, evm: [3, 3, 5], bgl: 2.6 },
      { time: '1758', o2: 'RA', spo2: 98, bp: '138/80', hr: 88, gcs: 15, evm: [4, 5, 6], bgl: 5.1 }
    ],
    drugs: [
      ['1728', 'BGL 2.2'],
      ['1730', 'Oral glucose paste', '15', 'g', 'Oral'],
      ['1730', 'Clinical support requested'],
      ['1741', 'EOC Clinician consult'],
      ['1744', 'Glucagon (EOC advice)', '1', 'mg', 'IM L thigh'],
      ['1758', 'BGL 5.1. Sandwich eaten']
    ],
    marks: []
  },

  ronAR: {
    label: 'Ron, 67: hypoglycaemia (AR)',
    short: 'Ron (AR)',
    walk: '/modules/hypoglycaemia-ao/?scope=ar',
    walkStudent: '/modules/hypoglycaemia-ao/?scope=ar&mode=student',
    // The Ambulance Responder version of Ron (CPP-031-AR): the same job up to 1740, then no glucagon; the EOC Clinician
    // advises transport and RV with clinical support en route (owner's choice, 26 Nov 2026). Times 1748, 1750, 1755 and
    // the RV at Edillilie at 1805 are DSY's, from the AR walk-through.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Hypoglycaemia (BGL 2.2): insulin-treated T2DM, missed lunch, working all day.',
      recommendation: 'Transport and RV with clinical support (EOC Clinician 1741). Handed over to the paramedic crew at the RV, Edillilie, 1805. Oral glucose 1730 ineffective. BGL 2.2, 2.6, 2.5. GCS 11, on his side, suction ready. On insulin. Wife following.',
      ecg: 'Sinus tachycardia.'
    },
    sections: {
      pc: 'Found confused + sweaty in the shed. Insulin-treated diabetic. BGL 2.2.',
      phx: 'Type 2 diabetes on insulin (8 yrs).',
      medn: 'Insulin (usual morning dose today), metformin, atorvastatin.',
      hx: 'Seeding since 0600, missed lunch. Last seen well ~1300 (two-way). Wife found him ~1710 in the machinery shed, sweaty, "not making sense". Nil fall known, nil head injury seen. Wife called SAAS.',
      oa: '67M sitting on the concrete floor of the machinery shed against a tractor tyre, pale + drenched in sweat. Looks at us, words muddled, pushes hand away. Water bottle beside him. Diesel smell, tractor off.',
      cns: 'GCS 13 (E4 V3 M6), confused, muddled speech. Strong cough on request. 1740: GCS 11 (E3 V3 M5), drowsy, weak cough. 1755: GCS 11, unchanged.',
      skin: 'Pale, diaphoretic.',
      cvs: 'Pulse 104. BP 146/84. Nil blood loss.',
      resp: 'RR 18, nil resp distress. SpO2 97% RA. Airway clear.',
      pain: 'Nil c/o pain.',
      survey: '',
      care: 'BGL 2.2. Strong cough on request: oral glucose gel in small amounts 1730, swallowed. Clinical support requested.\n1740: BGL 2.6, GCS 11, weak cough: nil more oral glucose. EOC Clinician 1741: transport and RV with clinical support en route, repeated back. Positioned on side, suction ready, nil by mouth. Stretcher, depart 1750.\n1755: BGL 2.5, GCS 11, EOC Clinician updated. RV with paramedic crew at Edillilie 1805, handed over.'
    },
    tips: {
      survey: 'No injury found and no fall known: no secondary survey. A quick check for injury is still worth a line.',
      cns: 'Write the GCS as E V M: the fall to 11 and the weak cough are why no more oral glucose was given.',
      care: 'Record the EOC Clinician\'s advice and the time (transport and RV), and the RV place and time.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported (handed over to the paramedics at the RV).', consult: 'Ticked: EOC Clinician consulted at 1741 and updated at 1755.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '1728', rr: 18, o2: 'RA', spo2: 97, bp: '146/84', hr: 104, temp: 36.2, gcs: 13, evm: [4, 3, 6], bgl: 2.2 },
      { time: '1740', o2: 'RA', spo2: 97, bp: '142/80', hr: 100, gcs: 11, evm: [3, 3, 5], bgl: 2.6 },
      { time: '1755', o2: 'RA', spo2: 97, bp: '140/80', hr: 98, gcs: 11, evm: [3, 3, 5], bgl: 2.5 }
    ],
    drugs: [
      ['1728', 'BGL 2.2'],
      ['1730', 'Oral glucose gel', '15', 'g', 'Oral'],
      ['1730', 'Clinical support requested'],
      ['1741', 'EOC Clinician: transport + RV'],
      ['1750', 'Depart scene'],
      ['1755', 'BGL 2.5. EOC Clinician updated'],
      ['1805', 'RV Edillilie: handed to paramedics']
    ],
    marks: []
  },

  robert: {
    label: 'Robert, 71: sepsis (AO)',
    short: 'Robert',
    walk: '/modules/sepsis/',
    // From /modules/sepsis/. Times 2131 (oxygen) and 2135 (clinical support with the consult) are DSY's. Oxygen 15 L/min
    // NRM is DSY's reading of "high-flow oxygen".
    text: {
      allergies: 'Nil known (incl. antibiotics)',
      communicable: 'Nil known',
      provisional: 'Suspected septic shock, likely urinary source (SBP 100 or less).',
      recommendation: 'SUSPECTED SEPTIC SHOCK. Transported to Tumby Bay Hospital, notified by GRN. EOC Clinician 2135: ceftriaxone not advised, go direct. Deteriorating: GCS 9 to 8, BP 92 to 86, mottled. NEWS2 7 or more. Needs urgent hospital treatment.',
      ecg: 'Sinus tachycardia.'
    },
    sections: {
      pc: '2 days urinary symptoms, now febrile (39.4), confused + hard to rouse.',
      phx: 'Type 2 diabetes, CKD, enlarged prostate, 3 UTIs in 12 months.',
      medn: 'Metformin, gliclazide, tamsulosin, aspirin.',
      hx: '2 days burning + frequency passing urine, lower abdo discomfort. Fever + rigors since yesterday. Today confused, not eating or drinking, very little urine. Nil cough, chest pain, diarrhoea or rash noticed. Wife called SAAS.',
      oa: '71M lying on the bed in pyjamas, eyes closed, flushed + sweaty, in a warm bedroom with a fan heater running. Groans to his name, doesn\'t open his eyes. Wife at the door.',
      cns: 'Responds to voice, GCS 9 (E3 V2 M4), confused. 2140 GCS 8 (E2 V2 M4).',
      skin: 'Hot, flushed, sweaty. 2140 mottled peripheries, cool by 2155. Nil rash.',
      cvs: 'Pulse 118. BP 92/58 (manual 90/56). CRT 4 s. Nil blood loss.',
      resp: 'RR 26, nil cough. SpO2 91% RA, 96% on high-flow O2.',
      pain: 'Lower abdo discomfort (per wife). Unable to score.',
      survey: '',
      care: 'PPE. Heater off. High-flow O2. SBP 100 or less = suspected septic shock pathway. EOC Clinician 2135 (febrile + GCS 9): ceftriaxone not advised, priority transport to Tumby Bay, go direct (paramedic 45 min). Clinical support requested "suspected septic shock".\n2140: worse, NEWS2 7 or more. Carry chair to stretcher, flat, O2 + monitor on, suction + BVM ready. GRN notification. Obs every 5 min.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      care: 'Ceftriaxone wasn\'t given, but the consult and the answer still go on the card: it shows the decision was made.',
      recommendation: 'Say the words "suspected septic shock".'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 2135.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '2130', rr: 26, o2: 'RA', spo2: 91, bp: '92/58', crt: '>2', hr: 118, temp: 39.4, gcs: 9, evm: [3, 2, 4], bgl: 14.2 },
      { time: '2140', rr: 28, o2: '15', spo2: 96, bp: '88/54', hr: 122, temp: 39.4, gcs: 8, evm: [2, 2, 4] },
      { time: '2155', rr: 28, o2: '15', spo2: 95, bp: '86/52', hr: 124, gcs: 8, evm: [2, 2, 4] }
    ],
    drugs: [
      ['2131', 'Oxygen', '15', 'L/min', 'NRM'],
      ['2135', 'EOC Clinician: nil ceftriax.'],
      ['2135', 'Clinical support requested'],
      ['2140', 'NEWS2 7 or more'],
      ['2145', 'Carry chair to stretcher'],
      ['2150', 'GRN: suspected septic shock']
    ],
    marks: []
  },
  robertAR: {
    label: 'Robert, 71: sepsis (AR)',
    short: 'Robert (AR)',
    walk: '/modules/sepsis/?scope=ar',
    walkStudent: '/modules/sepsis/?scope=ar&mode=student',
    // The Ambulance Responder version of Robert (no AR sepsis protocol; no NEWS2 or ceftriaxone at AR level): EOC
    // Clinician 2135: transport towards Port Lincoln and RV with the paramedics on the Lincoln Hwy, handed over 2215 (DSY).
    // From /modules/sepsis/. Times 2131 (oxygen) and 2135 (clinical support with the consult) are DSY's. Oxygen 15 L/min
    // NRM is DSY's reading of "high-flow oxygen".
    text: {
      allergies: 'Nil known (incl. antibiotics)',
      communicable: 'Nil known',
      provisional: 'Suspected septic shock, likely urinary source (SBP 100 or less).',
      recommendation: 'SUSPECTED SEPTIC SHOCK. EOC Clinician 2135: transport towards Port Lincoln + RV with the paramedic crew, Lincoln Hwy. Handed over at the RV 2215. Deteriorating: GCS 9 to 8, BP 92 to 86, mottled. Febrile + altered conscious state: raised with EOC. No antibiotics (not at AR level). Needs urgent treatment.',
      ecg: 'Sinus tachycardia.'
    },
    sections: {
      pc: '2 days urinary symptoms, now febrile (39.4), confused + hard to rouse.',
      phx: 'Type 2 diabetes, CKD, enlarged prostate, 3 UTIs in 12 months.',
      medn: 'Metformin, gliclazide, tamsulosin, aspirin.',
      hx: '2 days burning + frequency passing urine, lower abdo discomfort. Fever + rigors since yesterday. Today confused, not eating or drinking, very little urine. Nil cough, chest pain, diarrhoea or rash noticed. Wife called SAAS.',
      oa: '71M lying on the bed in pyjamas, eyes closed, flushed + sweaty, in a warm bedroom with a fan heater running. Groans to his name, doesn\'t open his eyes. Wife at the door.',
      cns: 'Responds to voice, GCS 9 (E3 V2 M4), confused. 2140 GCS 8 (E2 V2 M4).',
      skin: 'Hot, flushed, sweaty. 2140 mottled peripheries, cool by 2155. Nil rash.',
      cvs: 'Pulse 118. BP 92/58 (manual 90/56). CRT 4 s. Nil blood loss.',
      resp: 'RR 26, nil cough. SpO2 91% RA, 96% on high-flow O2.',
      pain: 'Lower abdo discomfort (per wife). Unable to score.',
      survey: '',
      care: 'PPE. Heater off. High-flow O2. Low BP + infection: clinical support requested "suspected septic shock". EOC Clinician 2135 re treatment + transport (febrile + GCS 9 mentioned): transport towards Port Lincoln, RV with paramedics on the Lincoln Hwy.\n2140: worse, EOC updated. Carry chair to stretcher, flat, O2 + monitor on, suction + BVM ready. Obs every 5 min. 2215 handed over at the RV.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      care: 'Write that you told the EOC Clinician he was febrile with an altered conscious state, and what they advised.',
      recommendation: 'Say the words "suspected septic shock".'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 2135.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '2130', rr: 26, o2: 'RA', spo2: 91, bp: '92/58', crt: '>2', hr: 118, temp: 39.4, gcs: 9, evm: [3, 2, 4], bgl: 14.2 },
      { time: '2140', rr: 28, o2: '15', spo2: 96, bp: '88/54', hr: 122, temp: 39.4, gcs: 8, evm: [2, 2, 4] },
      { time: '2155', rr: 28, o2: '15', spo2: 95, bp: '86/52', hr: 124, gcs: 8, evm: [2, 2, 4] }
    ],
    drugs: [
      ['2131', 'Oxygen', '15', 'L/min', 'NRM'],
      ['2135', 'EOC consult: transport + RV'],
      ['2135', 'Clinical support requested'],
      ['2140', 'EOC Clinician updated'],
      ['2145', 'Carry chair to stretcher'],
      ['2215', 'Handover to paramedics, RV']
    ],
    marks: []
  },

  gary: {
    label: 'Gary, 58: pain management (AO)',
    short: 'Gary',
    walk: '/modules/pain-management/',
    // From /modules/pain-management/. Times 1926 (consult) and 1945 (second Penthrox) are DSY's.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Suspected closed fracture L tibia + fibula (mid-shaft), isolated injury.',
      recommendation: 'Transported to nearest country hospital, notified. Pain 8/10 to 3/10. Paracetamol 1 g 1905, Penthrox 3 mL 1907 + 2nd 3 mL for the carry, ketamine 25 mg SL 1928 + 1943 (EOC Clinician). Ibuprofen WITHHELD: on perindopril. Splinted, foot CSM intact before + after. Needs imaging, analgesia review, orthopaedics.',
      ecg: ''
    },
    sections: {
      pc: 'Fall ~2 m from shed roof onto concrete ~1840. Painful, deformed L lower leg.',
      phx: 'HTN, mild osteoarthritis.',
      medn: 'Perindopril 4 mg daily. Paracetamol PRN for arthritis, none in last 24 hrs.',
      hx: 'Working on the shed roof, fell ~2 m onto concrete ~1840. Landed on his feet, then fell onto his L side. Nil head strike, nil LOC. Unable to get up. Last ate 1730. Wife called SAAS.',
      oa: '58M lying on the concrete apron beside the shed, blanket over his chest, calling out in pain. Ladder against the wall, loose roof iron overhead. Dark, one shed light.',
      cns: 'A on AVPU, GCS 15, oriented, recalls events. Nil head strike or LOC.',
      skin: 'Pale, cool.',
      cvs: 'Pulse 98, radial present. BP 148/92. Nil bleeding. L foot pulse present, warm.',
      resp: 'RR 20, nil resp distress, talking full sentences. SpO2 98% RA.',
      pain: 'L lower leg, 8/10 (NRS). 4/10 at rest after Penthrox, 8/10 on movement, 3/10 en route.',
      survey: 'Head/neck: nil head strike, nil neck pain. Chest/abdo: NAD. Hips/pelvis: NAD. Limbs: L lower leg swollen + angulated mid-shaft, closed, foot pulse, sensation + movement present. Graze L palm.',
      care: 'Ladder moved, lighting. Blankets under + over. Leg supported as found. Paracetamol 1 g 1905. Penthrox 3 mL 1907, pt holds it. Splinted 1915, foot CSM checked before + after. Ibuprofen withheld (perindopril).\n1925 rolled: pain 8/10. EOC Clinician: agreed ibuprofen withheld, ketamine 25 mg SL, repeat once after 15 min. Ketamine 1928 + 1943. 2nd Penthrox for the 80 m carry on a carry sheet. Foot CSM rechecked.'
    },
    tips: {
      survey: 'A 2 m fall is trauma: the secondary survey goes in, even when the leg is the only injury.',
      pain: 'Give the score with the time and the context (rest or movement): the hospital plans the next doses from it.',
      care: 'Write why ibuprofen was withheld: "any ambiguity = withhold" (CPP-013-AO).'
    },
    reveal: {
      pi: 'Nothing: not a long lie (down 15 to 20 minutes).', falls: 'Not a falls-risk job: a fall from height, not an older person\'s fall. Leave blank.',
      body: 'Front figure: F (fracture, suspected) and S (swelling) on the left lower leg, A (abrasion) on the left palm.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted for the ketamine.'
    },
    ticks: ['consult'],
    obs: [
      { time: '1900', rr: 20, o2: 'RA', spo2: 98, bp: '148/92', hr: 98, temp: 36.4, gcs: 15, evm: [4, 5, 6], pain: 8, bgl: 6.2 },
      { time: '1920', rr: 16, o2: 'RA', spo2: 98, bp: '140/88', hr: 88, temp: 36.2, gcs: 15, evm: [4, 5, 6], pain: 4 },
      { time: '1925', rr: 22, o2: 'RA', spo2: 98, bp: '152/94', hr: 104, temp: 36.2, gcs: 15, evm: [4, 5, 6], pain: 8 },
      { time: '1950', rr: 16, o2: 'RA', spo2: 98, bp: '142/88', hr: 90, temp: 36.2, gcs: 15, evm: [4, 5, 6], pain: 4 },
      { time: '2010', rr: 14, o2: 'RA', spo2: 98, bp: '138/86', hr: 86, temp: 36.3, gcs: 15, evm: [4, 5, 6], pain: 3 }
    ],
    drugs: [
      ['1905', 'Paracetamol', '1000', 'mg', 'Oral'],
      ['1907', 'Methoxyflurane', '3', 'mL', 'Inhaler'],
      ['1915', 'Splint L leg, CSM checked'],
      ['1926', 'EOC Clinician consult'],
      ['1928', 'Ketamine wafer (EOC)', '25', 'mg', 'Sublingual'],
      ['1943', 'Ketamine wafer (EOC)', '25', 'mg', 'Sublingual'],
      ['1945', 'Methoxyflurane (2nd)', '3', 'mL', 'Inhaler'],
      ['1950', 'Carry sheet, 80 m carry']
    ],
    marks: [['front', 60, 195, 'F S', 6], ['front', 86, 128, 'A', 6]]
  },

  garyAR: {
    label: 'Gary, 58: pain management (AR)',
    short: 'Gary (AR)',
    walk: '/modules/pain-management/?scope=ar',
    walkStudent: '/modules/pain-management/?scope=ar&mode=student',
    // The Ambulance Responder version of Gary (CPP-036-AR): paracetamol and Penthrox only; clinical support 1858; EOC Clinician
    // 1926 advises the second Penthrox for the carry and transport and RV with the paramedics; RV 2003. Times from the AR walk-through.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Suspected closed fracture L tibia + fibula (mid-shaft), isolated injury.',
      recommendation: 'Transport and RV with clinical support (EOC Clinician 1926). Handed over to the paramedic crew at the RV, Boundary Rd, 2003 (ISBAR). Pain 8/10 on movement, 5/10 at rest. Paracetamol 1 g 1905, Penthrox 3 mL 1907 + 2nd 3 mL 1940 (2 doses: nil more in 24 hrs). Splinted, foot CSM intact before + after. Needs further analgesia, imaging, orthopaedics.',
      ecg: ''
    },
    sections: {
      pc: 'Fall ~2 m from shed roof onto concrete ~1840. Painful, deformed L lower leg.',
      phx: 'HTN, mild osteoarthritis.',
      medn: 'Perindopril 4 mg daily. Paracetamol PRN for arthritis, none in last 24 hrs.',
      hx: 'Working on the shed roof, fell ~2 m onto concrete ~1840. Landed on his feet, then fell onto his L side. Nil head strike, nil LOC. Unable to get up. Last ate 1730. Wife called SAAS.',
      oa: '58M lying on the concrete apron beside the shed, blanket over his chest, calling out in pain. Ladder against the wall, loose roof iron overhead. Dark, one shed light.',
      cns: 'A on AVPU, GCS 15, oriented, recalls events. Nil head strike or LOC.',
      skin: 'Pale, cool.',
      cvs: 'Pulse 98, radial present. BP 148/92. Nil bleeding. L foot pulse present, warm.',
      resp: 'RR 20, nil resp distress, talking full sentences. SpO2 98% RA.',
      pain: 'L lower leg, 8/10 (NRS). 4/10 at rest after Penthrox, 8/10 on movement, 6/10 on movement after 2nd Penthrox, 5/10 at rest en route.',
      survey: 'Head/neck: nil head strike, nil neck pain. Chest/abdo: NAD. Hips/pelvis: NAD. Limbs: L lower leg swollen + angulated mid-shaft, closed, foot pulse, sensation + movement present. Graze L palm.',
      care: 'Ladder moved, lighting. Blankets under + over. Leg supported as found. Clinical support requested 1858. Paracetamol 1 g 1905. Penthrox 3 mL 1907, pt holds it. Splinted 1915, foot CSM checked before + after.\n1925 rolled: pain 8/10. EOC Clinician 1926 (treatment + transport): 2nd Penthrox for the carry, transport and RV with clinical support en route, repeated back. 2nd Penthrox 1940, 80 m carry on a carry sheet, foot CSM rechecked. Depart 1955. RV with paramedic crew 2003, handed over.'
    },
    tips: {
      survey: 'A 2 m fall is trauma: the secondary survey goes in, even when the leg is the only injury.',
      pain: 'Give the score with the time and the context (rest or movement): the hospital plans the next doses from it.',
      care: 'Record the EOC Clinician\'s advice and the time (treatment and transport), and that 2 doses of methoxyflurane have been given: the paramedic needs both.'
    },
    reveal: {
      pi: 'Nothing: not a long lie (down 15 to 20 minutes).', falls: 'Not a falls-risk job: a fall from height, not an older person\'s fall. Leave blank.',
      body: 'Front figure: F (fracture, suspected) and S (swelling) on the left lower leg, A (abrasion) on the left palm.',
      info: 'Not ticked: transported (handed over to the paramedics at the RV).', consult: 'Ticked: EOC Clinician consulted at 1926 about treatment and transport.'
    },
    ticks: ['consult'],
    obs: [
      { time: '1900', rr: 20, o2: 'RA', spo2: 98, bp: '148/92', hr: 98, temp: 36.4, gcs: 15, evm: [4, 5, 6], pain: 8, bgl: 6.2 },
      { time: '1920', rr: 16, o2: 'RA', spo2: 98, bp: '140/88', hr: 88, temp: 36.2, gcs: 15, evm: [4, 5, 6], pain: 4 },
      { time: '1925', rr: 22, o2: 'RA', spo2: 98, bp: '152/94', hr: 104, temp: 36.2, gcs: 15, evm: [4, 5, 6], pain: 8 },
      { time: '1950', rr: 18, o2: 'RA', spo2: 98, bp: '146/90', hr: 96, temp: 36.2, gcs: 15, evm: [4, 5, 6], pain: 6 },
      { time: '2000', rr: 16, o2: 'RA', spo2: 98, bp: '144/88', hr: 92, temp: 36.3, gcs: 15, evm: [4, 5, 6], pain: 5 }
    ],
    drugs: [
      ['1858', 'Clinical support requested'],
      ['1905', 'Paracetamol', '1000', 'mg', 'Oral'],
      ['1907', 'Methoxyflurane', '3', 'mL', 'Inhaler'],
      ['1915', 'Splint L leg, CSM checked'],
      ['1926', 'EOC Clinician: transport + RV'],
      ['1940', 'Methoxyflurane (2nd)', '3', 'mL', 'Inhaler'],
      ['1950', 'Carry sheet, 80 m carry'],
      ['2003', 'RV: handed to paramedics']
    ],
    marks: [['front', 60, 195, 'F S', 6], ['front', 86, 128, 'A', 6]]
  },

  kevin: {
    label: 'Kevin, 72: ACPO (AO)',
    short: 'Kevin',
    walk: '/modules/APO/',
    // From /modules/APO/. Times 0302 (oxygen), 0309 (EOC Clinician) and 0330 (last set, the handover numbers) are DSY's.
    // Oxygen 15 L/min NRM is DSY's reading of "high-flow oxygen by non-rebreather".
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Acute cardiogenic pulmonary oedema (ACPO).',
      recommendation: 'Transported to nearest hospital, notified. Sat up, high-flow O2 NRM, GTN 400 microg SL spray 0311 + 0317 (EOC Clinician). Nil PDE-5 inhibitors. Improving: SpO2 82 to 94%, RR 32 to 22, BP 156 to 128. Needs ongoing treatment + monitoring. Clinical support requested.',
      ecg: 'Irregular rhythm (known AF), tachycardic.'
    },
    sections: {
      pc: 'Sudden SOB from sleep, can\'t lie down, pink frothy sputum. Cardiac history.',
      phx: 'Heart failure, AF, MI 4 yrs ago, HTN.',
      medn: 'Metoprolol, perindopril, frusemide, aspirin, atorvastatin. Nil PDE-5 inhibitors (wife).',
      hx: 'Woke 0215 short of breath, couldn\'t lie down, coughing pink sputum. Worse than ever before. Fish and chips for dinner ~1900. Wife called SAAS. Hx from wife (pt too breathless).',
      oa: '72M sitting on the edge of the bed leaning forward on his arms, grey, sweaty, breathing fast + hard, audible from the hallway. Pink frothy sputum at his lips. Wife at the door, distressed.',
      cns: 'A on AVPU, GCS 15, anxious + distressed.',
      skin: 'Grey, pale, sweaty.',
      cvs: 'Pulse 118 irregular, fast radial. BP 156/92. Nil blood loss.',
      resp: 'RR 32, single words only, working hard, crackles both sides. Pink frothy sputum, airway open. SpO2 82% RA, 89% on O2.',
      pain: 'Nil c/o chest pain.',
      survey: '',
      care: 'Kept sitting up, legs down. High-flow O2 NRM. Clinical support requested. PDE-5 asked (pt + wife): nil. EOC Clinician: GTN 400 microg SL, obs every 3-5 min, repeat in 5 min if SBP over 100 + HR 60-120. Limits checked aloud.\nGTN 0311. 0316 SpO2 92%, BP 138/86, HR 108, "a bit better": GTN 0317 as directed. Carry chair (upright, nil walking), stretcher head up. O2 + obs every 3-5 min en route.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      care: 'Write that you asked about PDE-5 inhibitors, and the answer: it is part of the GTN check.',
      pain: 'No chest pain is still a finding: write it.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted for the GTN.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '0303', rr: 32, o2: 'RA', spo2: 82, bp: '156/92', hr: 118, temp: 36.4, gcs: 15, evm: [4, 5, 6], bgl: 7.8 },
      { time: '0308', rr: 30, o2: '15', spo2: 89, bp: '152/94', hr: 114, gcs: 15, evm: [4, 5, 6] },
      { time: '0316', rr: 26, o2: '15', spo2: 92, bp: '138/86', hr: 108, gcs: 15, evm: [4, 5, 6] },
      { time: '0330', rr: 22, o2: '15', spo2: 94, bp: '128/82', hr: 102 }
    ],
    drugs: [
      ['0302', 'Oxygen', '15', 'L/min', 'NRM'],
      ['0303', 'Clinical support requested'],
      ['0309', 'EOC Clinician consult'],
      ['0311', 'GTN spray (EOC advice)', '400', 'microg', 'Sublingual'],
      ['0317', 'GTN spray (EOC advice)', '400', 'microg', 'Sublingual'],
      ['0320', 'Carry chair to stretcher']
    ],
    marks: []
  },
  kevinAR: {
    label: 'Kevin, 72: ACPO (AR)',
    short: 'Kevin (AR)',
    walk: '/modules/APO/?scope=ar',
    walkStudent: '/modules/APO/?scope=ar&mode=student',
    // The Ambulance Responder version of Kevin (no AR ACPO protocol, no GTN at AR level): posture and oxygen, EOC
    // Clinician 0309: transport and RV with the paramedics, handed over at the RV 0340 (DSY).
    // From /modules/APO/. Times 0302 (oxygen), 0309 (EOC Clinician) and 0330 (last set, the handover numbers) are DSY's.
    // Oxygen 15 L/min NRM is DSY's reading of "high-flow oxygen by non-rebreather".
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Acute cardiogenic pulmonary oedema (ACPO).',
      recommendation: 'EOC Clinician consulted 0309: transport and RV with the paramedic crew en route. Handed over at the RV 0340. Sat up, high-flow O2 NRM. Nil GTN (not at AR level). Nil PDE-5 inhibitors. A little better: SpO2 82 to 91%, RR 32 to 26. Needs ongoing treatment + monitoring.',
      ecg: 'Irregular rhythm (known AF), tachycardic.'
    },
    sections: {
      pc: 'Sudden SOB from sleep, can\'t lie down, pink frothy sputum. Cardiac history.',
      phx: 'Heart failure, AF, MI 4 yrs ago, HTN.',
      medn: 'Metoprolol, perindopril, frusemide, aspirin, atorvastatin. Nil PDE-5 inhibitors (wife).',
      hx: 'Woke 0215 short of breath, couldn\'t lie down, coughing pink sputum. Worse than ever before. Fish and chips for dinner ~1900. Wife called SAAS. Hx from wife (pt too breathless).',
      oa: '72M sitting on the edge of the bed leaning forward on his arms, grey, sweaty, breathing fast + hard, audible from the hallway. Pink frothy sputum at his lips. Wife at the door, distressed.',
      cns: 'A on AVPU, GCS 15, anxious + distressed.',
      skin: 'Grey, pale, sweaty.',
      cvs: 'Pulse 118 irregular, fast radial. BP 156/92. Nil blood loss.',
      resp: 'RR 32, single words only, working hard, crackles both sides. Pink frothy sputum, airway open. SpO2 82% RA, 89% on O2.',
      pain: 'Nil c/o chest pain.',
      survey: '',
      care: 'Kept sitting up, legs down. High-flow O2 NRM. Clinical support requested. PDE-5 asked (pt + wife): nil. 0309 EOC Clinician consulted re treatment + transport: transport and RV with paramedics en route, obs every 5 min, call back if worse. Nil GTN (not at AR level).\n0316 SpO2 91%, BP 150/92, HR 112, "a little better". Carry chair (upright, nil walking), stretcher head up. O2 + obs every 5 min en route. 0340 handed over to paramedics at the RV.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      care: 'Write that you asked about PDE-5 inhibitors, and the answer: the paramedics need it before GTN.',
      pain: 'No chest pain is still a finding: write it.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 0309 regarding treatment and transport.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '0303', rr: 32, o2: 'RA', spo2: 82, bp: '156/92', hr: 118, temp: 36.4, gcs: 15, evm: [4, 5, 6], bgl: 7.8 },
      { time: '0308', rr: 30, o2: '15', spo2: 89, bp: '152/94', hr: 114, gcs: 15, evm: [4, 5, 6] },
      { time: '0316', rr: 28, o2: '15', spo2: 91, bp: '150/92', hr: 112, gcs: 15, evm: [4, 5, 6] },
      { time: '0335', rr: 26, o2: '15', spo2: 91, bp: '148/90', hr: 110 }
    ],
    drugs: [
      ['0302', 'Oxygen', '15', 'L/min', 'NRM'],
      ['0303', 'Clinical support requested'],
      ['0309', 'EOC consult: transport + RV'],
      ['0320', 'Carry chair to stretcher'],
      ['0340', 'Handover to paramedics, RV']
    ],
    marks: []
  },

  ian: {
    label: 'Ian, 62: headache (AO)',
    short: 'Ian',
    walk: '/modules/headache%20-ao/',
    // From the headache walk-through. Time 1446 (EOC Clinician update) is DSY's; handover time is not given.
    text: {
      allergies: 'Penicillin (rash)',
      communicable: 'Nil known',
      provisional: 'Sudden severe (thunderclap) headache with red flags, ?serious secondary cause. Deteriorating GCS.',
      recommendation: 'Transported to Port Lincoln Hospital, paramedics met en route, hospital notified by EOC. Red flags: sudden worst-ever headache, first severe headache over 50, neck stiffness. GCS 15 to 14, BP 178 to 182. Paracetamol 1 g 1440, ondansetron 4 mg ODT 1442. Ibuprofen withheld. Needs urgent medical assessment.',
      ecg: 'Sinus rhythm.'
    },
    sections: {
      pc: 'Sudden severe "worst ever" headache ~1340, first ever. Nausea, photophobia, neck stiffness.',
      phx: 'HTN, mild osteoarthritis. Nil previous headaches like this.',
      medn: 'Perindopril 5 mg. Paracetamol PRN, none today.',
      hx: 'Sitting reading at the caravan park ~1340: sudden headache "like someone smashed me with a cricket bat". Back of the head spreading over whole head, constant. Nil exertion, nil head knock. Nausea, nil vomiting. Light hurts. Neck getting stiff over last 15 min. Nil weakness, droop, speech or vision change. Nil seizure, LOC or rash. Lunch 1 hr ago. Wife called SAAS.',
      oa: '62M in a deck chair under the caravan annex, leaning forward, head in his hands, eyes shut, avoiding the bright sun. Wife anxious.',
      cns: 'A on AVPU, GCS 15, oriented. PEARL. ROSIER 0: nil face, arm or leg weakness, speech or vision change. Photophobia, neck stiffness. 1445: GCS 14 (E4 V4 M6), confused.',
      skin: 'Warm, normal colour. Nil rash.',
      cvs: 'Pulse 88 regular. BP 178/102, rising to 182/106. Nil blood loss.',
      resp: 'RR 18, nil resp distress. SpO2 98% RA.',
      pain: 'Sudden onset, occipital spreading to whole head, "cricket bat", constant, 9/10. 8/10 after paracetamol.',
      survey: '',
      care: 'Moved to shade, lights low. BGL 6.8. ROSIER 0: not the stroke pathway, but red flags. Clinical support requested 1438 (Port Lincoln paramedics). Paracetamol 1 g 1440. Ondansetron 4 mg ODT 1442 (nil contraindications or precautions). Ibuprofen withheld (perindopril).\n1445: GCS 14, confused, BP up. EOC Clinician updated: go now, paramedics to meet on the Lincoln Hwy, hospital notified, GCS every 5 min. Stand + pivot to stretcher, head up ~30 deg.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      pain: 'For a headache, the description is the evidence: onset, site, character, severity.',
      care: 'Pain relief that works is not evidence of a benign cause (CPP-061-AO): the red flags still stand.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician updated.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '1435', rr: 18, o2: 'RA', spo2: 98, bp: '178/102', hr: 88, temp: 37.2, gcs: 15, evm: [4, 5, 6], pupils: ['+', '+'], pain: 9, bgl: 6.8 },
      { time: '1445', rr: 20, o2: 'RA', spo2: 97, bp: '182/106', hr: 92, gcs: 14, evm: [4, 4, 6], pupils: ['+', '+'], pain: 8 }
    ],
    drugs: [
      ['1435', 'BGL 6.8, ROSIER 0'],
      ['1438', 'Clinical support requested'],
      ['1440', 'Paracetamol', '1000', 'mg', 'Oral'],
      ['1442', 'Ondansetron ODT', '4', 'mg', 'Oral (ODT)'],
      ['1446', 'EOC Clinician updated'],
      ['1450', 'Stand + pivot to stretcher']
    ],
    marks: []
  },
  ianAR: {
    label: 'Ian, 62: headache (AR)',
    short: 'Ian (AR)',
    walk: '/modules/headache%20-ao/?scope=ar',
    walkStudent: '/modules/headache%20-ao/?scope=ar&mode=student',
    // The Ambulance Responder version of Ian (no AR headache protocol): FAST in place of ROSIER, paracetamol only (no
    // ibuprofen or ondansetron at AR level), EOC Clinician consult 1446: transport and RV with the paramedics.
    // From the headache walk-through. Time 1446 (EOC Clinician update) is DSY's; handover time is not given.
    text: {
      allergies: 'Penicillin (rash)',
      communicable: 'Nil known',
      provisional: 'Sudden severe (thunderclap) headache with red flags, ?serious secondary cause. Deteriorating GCS.',
      recommendation: 'EOC Clinician consulted 1446: transport and RV with the paramedics en route (Lincoln Hwy), to Port Lincoln Hospital, notified by EOC. Red flags: sudden worst-ever headache, first severe headache over 50, neck stiffness. GCS 15 to 14, BP 178 to 182. Paracetamol 1 g 1440. No antiemetic (not at AR level). Needs urgent medical assessment.',
      ecg: 'Sinus rhythm.'
    },
    sections: {
      pc: 'Sudden severe "worst ever" headache ~1340, first ever. Nausea, photophobia, neck stiffness.',
      phx: 'HTN, mild osteoarthritis. Nil previous headaches like this.',
      medn: 'Perindopril 5 mg. Paracetamol PRN, none today.',
      hx: 'Sitting reading at the caravan park ~1340: sudden headache "like someone smashed me with a cricket bat". Back of the head spreading over whole head, constant. Nil exertion, nil head knock. Nausea, nil vomiting. Light hurts. Neck getting stiff over last 15 min. Nil weakness, droop, speech or vision change. Nil seizure, LOC or rash. Lunch 1 hr ago. Wife called SAAS.',
      oa: '62M in a deck chair under the caravan annex, leaning forward, head in his hands, eyes shut, avoiding the bright sun. Wife anxious.',
      cns: 'A on AVPU, GCS 15, oriented. PEARL. FAST negative: nil face droop, arm weakness or speech change. Nil vision change. Photophobia, neck stiffness. 1445: GCS 14 (E4 V4 M6), confused.',
      skin: 'Warm, normal colour. Nil rash.',
      cvs: 'Pulse 88 regular. BP 178/102, rising to 182/106. Nil blood loss.',
      resp: 'RR 18, nil resp distress. SpO2 98% RA.',
      pain: 'Sudden onset, occipital spreading to whole head, "cricket bat", constant, 9/10. 8/10 after paracetamol.',
      survey: '',
      care: 'Moved to shade, lights low. BGL 6.8. FAST negative: not the stroke pathway, but red flags. Clinical support requested 1438 (Port Lincoln paramedics). Paracetamol 1 g 1440. Nausea: posture, suction ready.\n1445: GCS 14, confused, BP up. EOC Clinician consulted re treatment + transport: transport and RV with the paramedics on the Lincoln Hwy, hospital notified, GCS every 5 min. Stand + pivot to stretcher, head up ~30 deg.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      pain: 'For a headache, the description is the evidence: onset, site, character, severity.',
      care: 'Pain relief that works is not evidence of a benign cause (CPP-061-AO): the red flags still stand.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1446 regarding treatment and transport.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '1435', rr: 18, o2: 'RA', spo2: 98, bp: '178/102', hr: 88, temp: 37.2, gcs: 15, evm: [4, 5, 6], pupils: ['+', '+'], pain: 9, bgl: 6.8 },
      { time: '1445', rr: 20, o2: 'RA', spo2: 97, bp: '182/106', hr: 92, gcs: 14, evm: [4, 4, 6], pupils: ['+', '+'], pain: 8 }
    ],
    drugs: [
      ['1435', 'BGL 6.8, FAST negative'],
      ['1438', 'Clinical support requested'],
      ['1440', 'Paracetamol', '1000', 'mg', 'Oral'],
      ['1446', 'EOC consult: transport + RV'],
      ['1450', 'Stand + pivot to stretcher']
    ],
    marks: []
  },

  helen: {
    label: 'Helen, 62: nausea and vomiting (AO)',
    short: 'Helen',
    walk: '/modules/nausea-vomiting/',
    // From /modules/nausea-vomiting/. Time 2102 (EOC Clinician) is DSY's.
    text: {
      allergies: 'Penicillin (rash)',
      communicable: 'Nil known',
      provisional: '?Food poisoning / gastroenteritis with dehydration.',
      recommendation: 'Transported to Cummins Hospital, notified. Ondansetron 4 mg ODT 2047 (AF precaution noted) + 4 mg 2105 (EOC Clinician). Vomiting stopped, nausea 8 to 2/10. BGL drifting 4.8 to 4.5, not eating, on metformin: needs fluids + BGL monitoring. On apixaban.',
      ecg: 'AF (known), rate 104 then 92. Nil acute changes on 4-lead.'
    },
    sections: {
      pc: 'Vomiting ~8 hrs, unable to keep fluids down, near faint walking from the bathroom.',
      phx: 'AF, type 2 diabetes.',
      medn: 'Metoprolol 50 mg BD, apixaban 5 mg BD, metformin 1000 mg BD.',
      hx: 'Reheated chicken at lunch, vomiting from ~1230, 8+ times, now clear. Husband ate the same, well. Dizzy on standing, weak, nearly fainted walking to bed. Nil diarrhoea, chest pain or headache. Water 4 hrs ago, vomited. Husband called SAAS.',
      oa: '62F on the bathroom floor with a bucket, pale + exhausted. Strong smell of cleaning products.',
      cns: 'A on AVPU, GCS 15, oriented. Dizzy on standing.',
      skin: 'Pale, dry mouth.',
      cvs: 'Pulse 104 irregular (known AF). BP 108/72. CRT 3 s. Nil blood loss.',
      resp: 'RR 18, nil resp distress. SpO2 97% RA.',
      pain: 'Mild generalised abdo tenderness. Nil chest pain or headache. Nausea 8/10.',
      survey: '',
      care: 'Window opened. Helped to a chair, nil walking. BGL 4.8. Ondansetron screen: no allergy, no apomorphine; AF = one precaution, confirmed with pt. Ondansetron 4 mg ODT 2047.\n2100: vomiting stopped, nausea 5/10, BGL 4.6. EOC Clinician: 2nd 4 mg ODT, BGL checks (under 3.5 = hypo protocol), Cummins Hospital. 2105 ondansetron 4 mg ODT. 2115: nausea 2/10, BGL 4.5. Carry chair, semi-reclined, emesis bags.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      care: 'Name the precaution (AF) and that you counted it: one precaution = give and note it; more than one = consult first.',
      pain: 'Nausea has its own score: record it with the time, so the response to ondansetron shows.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted for the second dose.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '2045', rr: 18, o2: 'RA', spo2: 97, bp: '108/72', crt: '>2', hr: 104, temp: 37.4, gcs: 15, evm: [4, 5, 6], bgl: 4.8 },
      { time: '2100', rr: 16, o2: 'RA', spo2: 97, bp: '110/74', hr: 98, bgl: 4.6 },
      { time: '2115', bp: '114/76', hr: 92, bgl: 4.5 }
    ],
    drugs: [
      ['2045', 'BGL 4.8. Monitor: AF'],
      ['2047', 'Ondansetron ODT', '4', 'mg', 'Oral (ODT)'],
      ['2102', 'EOC Clinician consult'],
      ['2105', 'Ondansetron ODT (EOC)', '4', 'mg', 'Oral (ODT)'],
      ['2115', 'BGL 4.5, nausea 2/10'],
      ['2120', 'Carry chair to stretcher']
    ],
    marks: []
  },
  helenAR: {
    label: 'Helen, 62: nausea and vomiting (AR)',
    short: 'Helen (AR)',
    walk: '/modules/nausea-vomiting/?scope=ar',
    walkStudent: '/modules/nausea-vomiting/?scope=ar&mode=student',
    // The Ambulance Responder version of Helen: no antiemetic at AR level (no AR nausea protocol); clinical support
    // requested 2048, EOC Clinician 2100: Cummins Hospital, clinical support cancelled. Times are DSY's, from the AR walk-through.
    text: {
      allergies: 'Penicillin (rash)',
      communicable: 'Nil known',
      provisional: '?Food poisoning / gastroenteritis with dehydration.',
      recommendation: 'EOC Clinician consulted 2100: transport to Cummins Hospital, clinical support cancelled. Hospital notified. No antiemetic given (not at AR level). Still vomiting, nausea 8 to 7/10. BGL drifting 4.8 to 4.5, not eating, on metformin: needs fluids, antiemetic + BGL monitoring. On apixaban.',
      ecg: 'AF (known), rate 104 then 100. Nil acute changes on 4-lead.'
    },
    sections: {
      pc: 'Vomiting ~8 hrs, unable to keep fluids down, near faint walking from the bathroom.',
      phx: 'AF, type 2 diabetes.',
      medn: 'Metoprolol 50 mg BD, apixaban 5 mg BD, metformin 1000 mg BD.',
      hx: 'Reheated chicken at lunch, vomiting from ~1230, 8+ times, now clear. Husband ate the same, well. Dizzy on standing, weak, nearly fainted walking to bed. Nil diarrhoea, chest pain or headache. Water 4 hrs ago, vomited. Husband called SAAS.',
      oa: '62F on the bathroom floor with a bucket, pale + exhausted. Strong smell of cleaning products.',
      cns: 'A on AVPU, GCS 15, oriented. Dizzy on standing.',
      skin: 'Pale, dry mouth.',
      cvs: 'Pulse 104 irregular (known AF). BP 108/72. CRT 3 s. Nil blood loss.',
      resp: 'RR 18, nil resp distress. SpO2 97% RA.',
      pain: 'Mild generalised abdo tenderness. Nil chest pain or headache. Nausea 8/10.',
      survey: '',
      care: 'Window opened. Helped to a chair, nil walking. Posture of comfort, vomit bag, suction set up. BGL 4.8. 2048 clinical support requested.\n2100: vomited twice more, nausea 8/10, BGL 4.6. EOC Clinician consulted re treatment + transport: Cummins Hospital, clinical support cancelled, BGL checks (under 3.5 = hypo protocol). 2105 carry chair to stretcher, sitting up. 2110: vomited once into the bag, nausea 7/10, BGL 4.5.'
    },
    tips: {
      survey: 'No trauma, so no secondary survey.',
      care: 'Write that no antiemetic was given and why (not at AR level): the hospital will look for it.',
      pain: 'Nausea has its own score: record it with the time, so the trend shows.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 2100 regarding treatment and transport.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '2045', rr: 18, o2: 'RA', spo2: 97, bp: '108/72', crt: '>2', hr: 104, temp: 37.4, gcs: 15, evm: [4, 5, 6], bgl: 4.8 },
      { time: '2100', rr: 18, o2: 'RA', spo2: 97, bp: '106/70', hr: 102, bgl: 4.6 },
      { time: '2110', bp: '108/72', hr: 100, bgl: 4.5 }
    ],
    drugs: [
      ['2045', 'BGL 4.8. Monitor: AF'],
      ['2048', 'Clinical support requested'],
      ['2100', 'EOC consult, clin support cxl'],
      ['2105', 'Carry chair to stretcher'],
      ['2110', 'BGL 4.5, nausea 7/10']
    ],
    marks: []
  },


  daniel: {
    label: 'Daniel, 42: burns (AO)',
    short: 'Daniel',
    walk: '/modules/burns/',
    // From /modules/burns/. Times 1902 (EOC call), 1903 (cover), 1904 (paracetamol) and 1905 (Penthrox) are DSY's.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Facial flash burn ~3% (red, early blistering), suspected airway burn.',
      recommendation: 'SUSPECTED AIRWAY BURN. Transported to Tumby Bay Hospital, paramedics met en route, EOC Clinician consulted. Burn forehead, cheeks, nose, upper lip ~3%, singed eyebrows + beard. ~15 min running water. Voice clear throughout. Paracetamol 1 g + Penthrox: pain 8 to 5/10. Temp 36.1: keep warm. Needs close airway monitoring. Handed over 1935.',
      ecg: 'Sinus tachycardia, then sinus rhythm.'
    },
    sections: {
      pc: 'Facial flash burn from igniting diesel ~1840. Singed eyebrows + beard.',
      phx: 'Nil.',
      medn: 'Nil regular. Nil paracetamol or anti-inflammatories today.',
      hx: 'Pouring diesel on a fire pit ~1840, it went "whoosh". Turned away, brief exposure to his face. Friends started cooling with a hose straight away (~15 min by our arrival). Last ate lunchtime. Friend called SAAS.',
      oa: '42M sitting upright in a plastic chair in a backyard, eyes closed, in pain, friend running a hose over his face. Face red with early blistering, eyebrows + front of beard singed. Talking. Fire pit smouldering 8 m away, open 20 L diesel drum beside it.',
      cns: 'A on AVPU, GCS 15, oriented, recalls events.',
      skin: 'Burn forehead, both cheeks, nose + upper lip: red, early blistering, painful. ~3% (CTL-050). Rest of skin cool after cooling.',
      cvs: 'Pulse 108 regular. BP 148/92. Nil blood loss.',
      resp: 'RR 20, nil resp distress. Voice clear, nil hoarseness, stridor or wheeze. Nil singed nasal hair, nil soot around nose or mouth. SpO2 97% RA.',
      pain: 'Facial burn, 8/10. 5/10 after paracetamol + Penthrox.',
      survey: 'Head/neck: burns as above, singed eyebrows + beard. Chest/back, abdo, hips/pelvis, limbs: nil burns, NAD.',
      care: 'Diesel moved away from the fire. Facial burns + singed eyebrows = suspected airway burn: airway + urgent transport before finishing the 20 min cooling. Clinical support requested, EOC Clinician consulted. Hose stopped (~15 min total), cling wrap over the burn, nose + mouth clear, never round the head. Blanket, out of the wind.\nParacetamol 1 g. Penthrox 3 mL, pt holds it. Walked to the ambulance with help, sitting upright. Voice checked often en route: clear. Paramedics met on the highway.'
    },
    tips: {
      survey: 'A flash burn is trauma: check the rest of the body for burns and write that you did.',
      resp: 'For a suspected airway burn, the airway signs you looked for and didn\'t find are as important as the ones you found.',
      care: 'Record the total cooling time: the hospital needs it.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'B (burn) over the face on the front figure: forehead, cheeks, nose and upper lip, ~3%.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted.'
    },
    ticks: ['consult'],
    obs: [
      { time: '1859', rr: 20, o2: 'RA', spo2: 97, bp: '148/92', hr: 108, temp: 36.3, gcs: 15, evm: [4, 5, 6], pain: 8, bgl: 6.4 },
      { time: '1920', rr: 18, o2: 'RA', spo2: 98, bp: '138/86', hr: 94, temp: 36.1, pain: 5 }
    ],
    drugs: [
      ['1857', 'Cooling (friends, hose) ~15 min'],
      ['1902', 'EOC Clinician + clin support'],
      ['1903', 'Cling wrap cover, blanket'],
      ['1904', 'Paracetamol', '1000', 'mg', 'Oral'],
      ['1905', 'Methoxyflurane', '3', 'mL', 'Inhaler'],
      ['1908', 'To ambulance, upright'],
      ['1935', 'Handover Tumby Bay Hosp']
    ],
    marks: [['front', 50, 12, 'B 3%', 10]]
  },
  danielAR: {
    label: 'Daniel, 42: burns (AR)',
    short: 'Daniel (AR)',
    walk: '/modules/burns/?scope=ar',
    walkStudent: '/modules/burns/?scope=ar&mode=student',
    // The Ambulance Responder version of Daniel (CPP-027-AR): the same job; the EOC Clinician consult before transport
    // advises transport towards the hospital and RV with the paramedic crew. Paracetamol and methoxyflurane only (CPP-036-AR).
    // From /modules/burns/. Times 1902 (EOC call), 1903 (cover), 1904 (paracetamol) and 1905 (Penthrox) are DSY's.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Facial flash burn ~3% (red, early blistering), suspected airway burn.',
      recommendation: 'SUSPECTED AIRWAY BURN. EOC Clinician consulted 1902: transport and RV with the paramedic crew en route, to Tumby Bay Hospital. Burn forehead, cheeks, nose, upper lip ~3%, singed eyebrows + beard. ~15 min running water. Voice clear throughout. Paracetamol 1 g + Penthrox: pain 8 to 5/10. Temp 36.1: keep warm. Needs close airway monitoring. Handed over 1935.',
      ecg: 'Sinus tachycardia, then sinus rhythm.'
    },
    sections: {
      pc: 'Facial flash burn from igniting diesel ~1840. Singed eyebrows + beard.',
      phx: 'Nil.',
      medn: 'Nil regular. Nil paracetamol or anti-inflammatories today.',
      hx: 'Pouring diesel on a fire pit ~1840, it went "whoosh". Turned away, brief exposure to his face. Friends started cooling with a hose straight away (~15 min by our arrival). Last ate lunchtime. Friend called SAAS.',
      oa: '42M sitting upright in a plastic chair in a backyard, eyes closed, in pain, friend running a hose over his face. Face red with early blistering, eyebrows + front of beard singed. Talking. Fire pit smouldering 8 m away, open 20 L diesel drum beside it.',
      cns: 'A on AVPU, GCS 15, oriented, recalls events.',
      skin: 'Burn forehead, both cheeks, nose + upper lip: red, early blistering, painful. ~3% (CTL-050). Rest of skin cool after cooling.',
      cvs: 'Pulse 108 regular. BP 148/92. Nil blood loss.',
      resp: 'RR 20, nil resp distress. Voice clear, nil hoarseness, stridor or wheeze. Nil singed nasal hair, nil soot around nose or mouth. SpO2 97% RA.',
      pain: 'Facial burn, 8/10. 5/10 after paracetamol + Penthrox.',
      survey: 'Head/neck: burns as above, singed eyebrows + beard. Chest/back, abdo, hips/pelvis, limbs: nil burns, NAD.',
      care: 'Diesel moved away from the fire. Facial burns + singed eyebrows = suspected airway burn: airway first, cooling stopped at ~15 min to move. Clinical support requested, EOC Clinician consulted re treatment + transport: transport and RV. Hose stopped (~15 min total), cling wrap over the burn, nose + mouth clear, never round the head. Blanket, out of the wind.\nParacetamol 1 g. Penthrox 3 mL, pt holds it. Walked to the ambulance with help, sitting upright. Voice checked often en route: clear. Paramedics met on the highway.'
    },
    tips: {
      survey: 'A flash burn is trauma: check the rest of the body for burns and write that you did.',
      resp: 'For a suspected airway burn, the airway signs you looked for and didn\'t find are as important as the ones you found.',
      care: 'Record the total cooling time: the hospital needs it.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'B (burn) over the face on the front figure: forehead, cheeks, nose and upper lip, ~3%.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted.'
    },
    ticks: ['consult'],
    obs: [
      { time: '1859', rr: 20, o2: 'RA', spo2: 97, bp: '148/92', hr: 108, temp: 36.3, gcs: 15, evm: [4, 5, 6], pain: 8, bgl: 6.4 },
      { time: '1920', rr: 18, o2: 'RA', spo2: 98, bp: '138/86', hr: 94, temp: 36.1, pain: 5 }
    ],
    drugs: [
      ['1857', 'Cooling (friends, hose) ~15 min'],
      ['1902', 'EOC Clinician + clin support'],
      ['1903', 'Cling wrap cover, blanket'],
      ['1904', 'Paracetamol', '1000', 'mg', 'Oral'],
      ['1905', 'Methoxyflurane', '3', 'mL', 'Inhaler'],
      ['1908', 'To ambulance, upright'],
      ['1935', 'Handover Tumby Bay Hosp']
    ],
    marks: [['front', 50, 12, 'B 3%', 10]]
  },

  neil: {
    label: 'Neil, 67: spinal precautions (AO)',
    short: 'Neil',
    walk: '/modules/spinal-ao/',
    // From /modules/spinal-ao/. Time 1500 (towel roll) is DSY's; the rest are the walk-through's.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Head injury with LOC (~2 min), amnesia, GCS 14. L hip injury, ?#NOF. C-spine NOT cleared.',
      recommendation: 'Transported to Tumby Bay Hospital for assessment (EOC Clinician), notified. Ladder fall ~1415 onto decking, head strike, LOC ~2 min, walked inside by family. GCS 14 (V4) throughout. Modified towel roll, nil collar (head injury), "C-spine NOT clear" sticker. Ibuprofen at 1230. Ondansetron, paracetamol, Penthrox 1452: pain 8 to 4/10. May need transfer to Port Lincoln. Handed over 1512.',
      ecg: 'Sinus rhythm.'
    },
    sections: {
      pc: 'Fall from ladder ~1415 onto decking, head strike, LOC ~2 min. L hip pain. Confused, amnesic.',
      phx: 'Reflux, high cholesterol. Nil previous neck or back problems.',
      medn: 'Pantoprazole, atorvastatin. Ibuprofen x2 at ~1230 (knees). Nil blood thinners.',
      hx: 'Cleaning gutters, chest at gutter height. Ladder slid sideways, fell onto timber decking, landed on L side, hit back of head. Didn\'t move or answer ~2 min (wife), then groggy. Wife + neighbour helped him up and walked him ~10 m inside. Can\'t remember the fall. Nil alcohol. Wife called SAAS.',
      oa: '67M sitting on a kitchen chair leaning on the table, holding his L hip. Ladder on the decking outside. Asks "What happened? Did I fall?" and asks again a minute later. Wife + neighbour present.',
      cns: 'GCS 14 (E4 V4 M6), confused, repeating questions, amnesic for the fall. PEARL. Moves + feels all 4 limbs, nil tingling or numbness.',
      skin: 'Warm, normal colour.',
      cvs: 'Pulse 88 regular. BP 148/86. Nil bleeding.',
      resp: 'RR 18, nil resp distress. SpO2 96% RA.',
      pain: 'L hip, 8/10, worse with any movement, won\'t move the leg. Denies neck + back pain (unreliable: GCS 14, distracting injury). 5/10 then 4/10 after meds.',
      survey: 'Head: swelling back of head R, nil bleeding. Neck: denies pain (not relied on). Chest/back, abdo: NAD. Hips/pelvis: very tender L hip, won\'t move leg. Limbs: CSM normal x4.',
      care: 'Asked to stay still, manual head stabilisation sitting at the table. Spinal precautions: fall over 1 m, head strike, distracting injury, GCS 14, over 65. No collar (head injury, ?raised ICP). Nil ibuprofen (taken 1230), nil ketamine (GCS 14, over 64). 1452 ondansetron 4 mg ODT, paracetamol 1 g, Penthrox.\nControlled move onto the stretcher, head in line, modified towel roll, tape over a combine, "C-spine NOT clear" sticker. Limbs rechecked: normal. EOC Clinician 1506: Tumby Bay Hospital.'
    },
    tips: {
      survey: 'Trauma: the secondary survey goes in.',
      care: 'CPP-018-AO asks you to record your spinal immobilisation decisions and the technique: write the risk factors and why no collar.',
      pain: 'Write that he denies neck pain AND why you didn\'t rely on it.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Not a falls-risk job: a fall from a ladder, not a ground-level fall. Leave blank.',
      body: 'Back figure: S (swelling) on the back of the head, right side. Front figure: P (pain) at the left hip.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1506.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '1438', rr: 18, o2: 'RA', spo2: 96, bp: '148/86', hr: 88, temp: 36.6, gcs: 14, evm: [4, 4, 6], pupils: ['+', '+'], pain: 8, bgl: 6.2 },
      { time: '1504', rr: 16, o2: 'RA', spo2: 97, bp: '142/84', hr: 80, gcs: 14, evm: [4, 4, 6], pain: 4 },
      { time: '1512', rr: 18, o2: 'RA', spo2: 96, bp: '146/88', hr: 84, gcs: 14, evm: [4, 4, 6], pain: 4 }
    ],
    drugs: [
      ['1430', 'Manual head stabilisation'],
      ['1452', 'Ondansetron ODT', '4', 'mg', 'Oral (ODT)'],
      ['1452', 'Paracetamol', '1000', 'mg', 'Oral'],
      ['1452', 'Methoxyflurane', '3', 'mL', 'Inhaler'],
      ['1500', 'Mod. towel roll, stretcher'],
      ['1506', 'EOC Clinician consult'],
      ['1512', 'Handover Tumby Bay Hosp']
    ],
    marks: [['back', 54, 10, 'S', 7], ['front', 60, 110, 'P', 6]]
  },
  neilAR: {
    label: 'Neil, 67: spinal precautions (AR)',
    short: 'Neil (AR)',
    walk: '/modules/spinal-ao/?scope=ar',
    walkStudent: '/modules/spinal-ao/?scope=ar&mode=student',
    // The Ambulance Responder version of Neil (CPP-018-AR): no ondansetron, ibuprofen or ketamine at AR level; clinical
    // support requested en route, then the EOC Clinician advises transport to Tumby Bay Hospital and cancels it.
    // From /modules/spinal-ao/. Time 1500 (towel roll) is DSY's; the rest are the walk-through's.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Head injury with LOC (~2 min), amnesia, GCS 14. L hip injury, ?#NOF. C-spine NOT cleared.',
      recommendation: 'EOC Clinician consulted 1506: transport to Tumby Bay Hospital, clinical support cancelled. Hospital notified. Ladder fall ~1415 onto decking, head strike, LOC ~2 min, walked inside by family. GCS 14 (V4) throughout. Modified towel roll, nil collar (head injury), "C-spine NOT clear" sticker. Ibuprofen at 1230. Paracetamol, Penthrox 1452: pain 8 to 4/10. Nauseated, nil vomiting. May need transfer to Port Lincoln. Handed over 1512.',
      ecg: 'Sinus rhythm.'
    },
    sections: {
      pc: 'Fall from ladder ~1415 onto decking, head strike, LOC ~2 min. L hip pain. Confused, amnesic.',
      phx: 'Reflux, high cholesterol. Nil previous neck or back problems.',
      medn: 'Pantoprazole, atorvastatin. Ibuprofen x2 at ~1230 (knees). Nil blood thinners.',
      hx: 'Cleaning gutters, chest at gutter height. Ladder slid sideways, fell onto timber decking, landed on L side, hit back of head. Didn\'t move or answer ~2 min (wife), then groggy. Wife + neighbour helped him up and walked him ~10 m inside. Can\'t remember the fall. Nil alcohol. Wife called SAAS.',
      oa: '67M sitting on a kitchen chair leaning on the table, holding his L hip. Ladder on the decking outside. Asks "What happened? Did I fall?" and asks again a minute later. Wife + neighbour present.',
      cns: 'GCS 14 (E4 V4 M6), confused, repeating questions, amnesic for the fall. PEARL. Moves + feels all 4 limbs, nil tingling or numbness.',
      skin: 'Warm, normal colour.',
      cvs: 'Pulse 88 regular. BP 148/86. Nil bleeding.',
      resp: 'RR 18, nil resp distress. SpO2 96% RA.',
      pain: 'L hip, 8/10, worse with any movement, won\'t move the leg. Denies neck + back pain (unreliable: GCS 14, distracting injury). 5/10 then 4/10 after meds.',
      survey: 'Head: swelling back of head R, nil bleeding. Neck: denies pain (not relied on). Chest/back, abdo: NAD. Hips/pelvis: very tender L hip, won\'t move leg. Limbs: CSM normal x4.',
      care: 'Asked to stay still, manual head stabilisation sitting at the table. Spinal precautions: fall over 1 m, head strike, distracting injury, GCS 14, over 65. No collar (head injury, ?raised ICP). Clinical support requested. 1452 paracetamol 1 g, Penthrox. Nauseated: suction ready.\nControlled move onto the stretcher, head in line, modified towel roll, tape over a combine, "C-spine NOT clear" sticker. Limbs rechecked: normal. EOC Clinician 1506: Tumby Bay Hospital, clinical support cancelled.'
    },
    tips: {
      survey: 'Trauma: the secondary survey goes in.',
      care: 'CPP-018-AR asks you to record your spinal immobilisation decisions and the technique: write the risk factors and why no collar.',
      pain: 'Write that he denies neck pain AND why you didn\'t rely on it.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Not a falls-risk job: a fall from a ladder, not a ground-level fall. Leave blank.',
      body: 'Back figure: S (swelling) on the back of the head, right side. Front figure: P (pain) at the left hip.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1506.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '1438', rr: 18, o2: 'RA', spo2: 96, bp: '148/86', hr: 88, temp: 36.6, gcs: 14, evm: [4, 4, 6], pupils: ['+', '+'], pain: 8, bgl: 6.2 },
      { time: '1504', rr: 16, o2: 'RA', spo2: 97, bp: '142/84', hr: 80, gcs: 14, evm: [4, 4, 6], pain: 4 },
      { time: '1512', rr: 18, o2: 'RA', spo2: 96, bp: '146/88', hr: 84, gcs: 14, evm: [4, 4, 6], pain: 4 }
    ],
    drugs: [
      ['1430', 'Manual head stabilisation'],
      ['1452', 'Paracetamol', '1000', 'mg', 'Oral'],
      ['1452', 'Methoxyflurane', '3', 'mL', 'Inhaler'],
      ['1500', 'Mod. towel roll, stretcher'],
      ['1506', 'EOC consult, clin support cxl'],
      ['1512', 'Handover Tumby Bay Hosp']
    ],
    marks: [['back', 54, 10, 'S', 7], ['front', 60, 110, 'P', 6]]
  },

  joanne: {
    label: 'Jo-Anne, 84: dementia and changed behaviour (AO)',
    short: 'Jo-Anne',
    walk: '/modules/dementia-ao/',
    note: 'Main path: she settles and goes voluntarily to Cummins Hospital with Ray.',
    // From /modules/dementia-ao/. Times 1855 (TV off) and 1948 (left scene) are DSY's; the rest are the walk-through's.
    // Pain is scored with PAINAD (CTL-094, 0 to 10) because she can't rate her pain with a number.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Acute behavioural disturbance in a person living with Alzheimer\'s disease. ?Delirium, ?UTI. Lower abdo pain (PAINAD 7).',
      recommendation:
        'Transported voluntarily to Cummins Hospital with husband Ray (EOC Clinician, no medication). More confused than her usual since yesterday, ' +
        'urinary frequency + stinging, PAINAD 7 to 2, SAT +2 to 0. NEWS2 4 (new confusion). Paracetamol 1 g 1922. What helped: one voice, TV off, ' +
        'hearing aids in, Ray beside her, not correcting her. Handed over 2003 (ISBAR).'
    },
    sections: {
      pc: 'Agitated since this evening, not recognising husband, pushed his hand away. More confused than her usual since yesterday.',
      phx: 'Alzheimer\'s disease (dx 6 yrs). HTN. OA knees. Hearing aids. Usually knows husband + home, needs help with dressing + tablets.',
      medn: 'Donepezil, amlodipine, paracetamol 1 g mane (last 0800). Nil allergies.',
      hx: 'Per husband Ray: since yesterday more confused, up most of last night, urinary frequency, says it stings, urine smells strong. Hardly drinking, skipped tea. Tonight says "a strange man" is in the house, wants to go home to Mum. Pushed Ray\'s hand away when he helped with her cardigan. Nil falls, nil head strike. Ray has hardly slept for 2 nights.',
      oa: '84F walking between kitchen table + hallway door, cardigan half on. Staring, raised voice, repeating the same questions. TV loud. Husband at front door, tired, no injuries. Nil weapons, nil threats. SAT +2.',
      cns: 'GCS 14 (E4 V4 M6), confused, oriented to person only (usually knows Ray + home). PEARL. Moves all 4 limbs. BGL 7.2.\nMSE: Appearance: cardigan half on, unsteady. Behaviour: pacing, restless. Conversation: loud, fast, repetitive. Mood: anxious, frightened. Perception: believes a stranger is in the house (does not recognise husband). Cognition: as above. Insight: poor.',
      skin: 'Warm, dry, normal colour. Temp 37.6.',
      cvs: 'Pulse 96 regular. BP 128/74.',
      resp: 'RR 18, nil resp distress. SpO2 96% RA.',
      pain: 'Unable to rate with a number. Rubbing lower abdo, grimaces when she shifts. PAINAD 7 (breathing 0, vocalisation 1, face 2, body 2, consolability 2). PAINAD 3 at 1935, 2 at 2000.',
      care: 'Risk assessment (CTL-011): dementia a risk factor, nil high-risk behaviours. One crew member talking, TV off, husband to the lounge with AO2. LOWLINE, acknowledged + redirected (talked about her mum, the farm at Lock), not corrected. Hearing aids found on bench, she put them in herself. SAT +1.\nObs one step at a time with consent. Walked to the toilet with Ray 1918, calmer after. 1922 paracetamol 1 g oral, taken from Ray. NEWS2 4.\n1935 EOC Clinician: de-escalation worked, nil medication, transport to Cummins Hospital if she agrees. Agreed to go with Ray (voluntary). Walked to stretcher with her rug. Nil lights or sirens, cabin lights low, Ray beside her. SAT 0, PAINAD 2 en route.'
    },
    tips: {
      pc: 'Use person-first words: "a person living with dementia", "changed behaviour", not "demented" or "difficult".',
      cns: 'CPP-017-AO: an MSE must be completed and documented. Put it here or in the clinical text, under its headings.',
      pain: 'PAINAD goes on the obs chart\'s pain line as a 0 to 10 score: write "PAINAD" next to it so nobody reads it as her own rating.',
      care: 'Times and wording will differ. The key facts: the risk assessment, what you changed, what settled her, PAINAD and SAT before and after, the consult, and that care was voluntary.',
      provisional: 'Other fair answers: "Agitation, ?delirium secondary to UTI", "BPSD with ?UTI". Keep the "?" when you can\'t confirm it.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Not a falls job. Leave blank.',
      body: 'Front figure: P (pain) over the lower abdomen.',
      ecg: 'Nothing: no ECG on this job.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1935.'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '1912', rr: 18, o2: 'RA', spo2: 96, bp: '128/74', hr: 96, temp: 37.6, gcs: 14, evm: [4, 4, 6], pupils: ['+', '+'], pain: 7, bgl: 7.2 },
      { time: '1935', pain: 3 },
      { time: '2000', rr: 16, o2: 'RA', spo2: 96, bp: '124/72', hr: 90, temp: 37.5, gcs: 14, evm: [4, 4, 6], pain: 2 }
    ],
    drugs: [
      ['1855', 'TV off, one voice, LOWLINE'],
      ['1912', 'Obs, BGL, PAINAD 7, SAT +2'],
      ['1918', 'Toilet (with husband)'],
      ['1922', 'Paracetamol', '1000', 'mg', 'Oral'],
      ['1935', 'EOC Clinician consult'],
      ['1948', 'Walked to stretcher'],
      ['2003', 'Handover Cummins Hosp']
    ],
    marks: [['front', 50, 98, 'P', 6]]
  },
  joanneAR: {
    label: 'Jo-Anne, 84: dementia and changed behaviour (AR)',
    short: 'Jo-Anne (AR)',
    walk: '/modules/dementia-ao/?scope=ar',
    walkStudent: '/modules/dementia-ao/?scope=ar&mode=student',
    note: 'Main path: she settles; the EOC Clinician advises transport to Cummins Hospital with Ray, clinical support cancelled.',
    // The Ambulance Responder version of Jo-Anne (CPP-052-AR): no SAT or NEWS2; clinical support requested; EOC Clinician
    // 1935: transport to Cummins Hospital, clinical support cancelled (owner, 28 Nov 2026). From /modules/dementia-ao/?scope=ar. Times 1855 (TV off) and 1948 (left scene) are DSY's; the rest are the walk-through's.
    // Pain is scored with PAINAD (CTL-094, 0 to 10) because she can't rate her pain with a number.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Acute behavioural disturbance in a person living with Alzheimer\'s disease. ?Delirium, ?UTI. Lower abdo pain (PAINAD 7).',
      recommendation:
        'Transported voluntarily to Cummins Hospital with husband Ray on EOC Clinician advice (1935, clinical support cancelled). More confused than her usual since yesterday, ' +
        'urinary frequency + stinging, temp 37.6, PAINAD 7 to 2. Paracetamol 1 g 1922. What helped: one voice, TV off, ' +
        'hearing aids in, Ray beside her, not correcting her. Handed over 2003 (ISBAR).'
    },
    sections: {
      pc: 'Agitated since this evening, not recognising husband, pushed his hand away. More confused than her usual since yesterday.',
      phx: 'Alzheimer\'s disease (dx 6 yrs). HTN. OA knees. Hearing aids. Usually knows husband + home, needs help with dressing + tablets.',
      medn: 'Donepezil, amlodipine, paracetamol 1 g mane (last 0800). Nil allergies.',
      hx: 'Per husband Ray: since yesterday more confused, up most of last night, urinary frequency, says it stings, urine smells strong. Hardly drinking, skipped tea. Tonight says "a strange man" is in the house, wants to go home to Mum. Pushed Ray\'s hand away when he helped with her cardigan. Nil falls, nil head strike. Ray has hardly slept for 2 nights.',
      oa: '84F walking between kitchen table + hallway door, cardigan half on. Staring, raised voice, repeating the same questions. TV loud. Husband at front door, tired, no injuries. Nil weapons, nil threats.',
      cns: 'GCS 14 (E4 V4 M6), confused, oriented to person only (usually knows Ray + home). PEARL. Moves all 4 limbs. BGL 7.2.\nMSE: Appearance: cardigan half on, unsteady. Behaviour: pacing, restless. Conversation: loud, fast, repetitive. Mood: anxious, frightened. Perception: believes a stranger is in the house (does not recognise husband). Cognition: as above. Insight: poor.',
      skin: 'Warm, dry, normal colour. Temp 37.6.',
      cvs: 'Pulse 96 regular. BP 128/74.',
      resp: 'RR 18, nil resp distress. SpO2 96% RA.',
      pain: 'Unable to rate with a number. Rubbing lower abdo, grimaces when she shifts. PAINAD 7 (breathing 0, vocalisation 1, face 2, body 2, consolability 2). PAINAD 3 at 1935, 2 at 2000.',
      care: 'Risk assessment (CTL-011): dementia a risk factor, nil high-risk behaviours. One crew member talking, TV off, husband to the lounge with AO2. LOWLINE, acknowledged + redirected (talked about her mum, the farm at Lock), not corrected. Hearing aids found on bench, she put them in herself.\nObs one step at a time with consent. Walked to the toilet with Ray 1918, calmer after. 1922 paracetamol 1 g oral, taken from Ray. Clinical support requested en route to scene.\n1935 EOC Clinician (treatment + transport): de-escalation worked, transport to Cummins Hospital if she agrees, clinical support cancelled, repeated back. Agreed to go with Ray (voluntary). Walked to stretcher with her rug. Nil lights or sirens, cabin lights low, Ray beside her. PAINAD 2 en route.'
    },
    tips: {
      pc: 'Use person-first words: "a person living with dementia", "changed behaviour", not "demented" or "difficult".',
      cns: 'CPP-052-AR: perform an MSE as per CTL-056. Put it here or in the clinical text, under its headings.',
      pain: 'PAINAD goes on the obs chart\'s pain line as a 0 to 10 score: write "PAINAD" next to it so nobody reads it as her own rating.',
      care: 'Times and wording will differ. The key facts: the risk assessment, what you changed, what settled her, PAINAD before and after, the consult and its advice, and that care was voluntary.',
      provisional: 'Other fair answers: "Agitation, ?delirium secondary to UTI", "BPSD with ?UTI". Keep the "?" when you can\'t confirm it.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Not a falls job. Leave blank.',
      body: 'Front figure: P (pain) over the lower abdomen.',
      ecg: 'Nothing: no ECG on this job.',
      info: 'Not ticked: transported.', consult: 'Ticked: EOC Clinician consulted at 1935 regarding treatment and transport (CPP-052-AR).'
    },
    ticks: ['medsHanded', 'consult'],
    obs: [
      { time: '1912', rr: 18, o2: 'RA', spo2: 96, bp: '128/74', hr: 96, temp: 37.6, gcs: 14, evm: [4, 4, 6], pupils: ['+', '+'], pain: 7, bgl: 7.2 },
      { time: '1935', pain: 3 },
      { time: '2000', rr: 16, o2: 'RA', spo2: 96, bp: '124/72', hr: 90, temp: 37.5, gcs: 14, evm: [4, 4, 6], pain: 2 }
    ],
    drugs: [
      ['1855', 'TV off, one voice, LOWLINE'],
      ['1912', 'Obs, BGL, PAINAD 7'],
      ['1918', 'Toilet (with husband)'],
      ['1922', 'Paracetamol', '1000', 'mg', 'Oral'],
      ['1935', 'EOC: transport, clin support cancelled'],
      ['1948', 'Walked to stretcher'],
      ['2003', 'Handover Cummins Hosp']
    ],
    marks: [['front', 50, 98, 'P', 6]]
  },
  sam: {
    label: 'Sam, 38: refusal against advice (AO)',
    short: 'Sam',
    walk: '/modules/refusal-ao/',
    note: 'Treated and not transported: a valid refusal against advice after the EOC Clinician consult.',
    protocol: 'CPP-056-AO Refusal Against Advice - AO (with CPP-009-AO Hypoglycaemia - AO)',
    // Case card (DSY-written, from the walk-through): shown by the "case card" link in the trainer.
    caseCard: {
      dispatch: 'Saturday in March, 0948. Tumby Bay crew. P2 altered conscious state, 38M, type 1 diabetic, house in the Tumby Bay township. Caller: partner Kirsty. Found in the bathroom, sweaty, "not making sense", told her to get out. Live remarks: his meter says 2.3; he doesn\'t want an ambulance.',
      arrival: '0955. Sam sitting on the bathroom floor in running gear, pale, drenched in sweat. "Get out of my house. I don\'t need you." Swearing, asks the time twice in a minute, pulls his hand away. Partner Kirsty and son Jack (9, in cricket whites) in the house.',
      history: 'T1DM since age 12, on insulin. Ran ~10 km early, took breakfast insulin, only had a coffee. Own meter 2.3 at 0945. No fall, no head knock, no alcohol. Previous hypos, never this bad. NKA. Jack\'s cricket final at 1300.',
      course: '0955 refuses all care: can\'t retain information. Invalid refusal.\n0958 EOC Clinician: Kirsty (partner) consents as Person Responsible; oral glucose if he can swallow, no restraint, BGL in 10 to 15 min.\n1000 strong cough; oral glucose 15 g from Kirsty.\n1012 BGL 4.8, GCS 15. 1015 toast eaten.\n1020 BGL 6.4, alert, oriented, apologetic. Refuses transport (wants to go to Jack\'s final). VIRCA repeated: valid. Offered Kirsty taking Jack while he goes: declined.\n1025 EOC Clinician speaks to Sam; still refuses; EOC Clinician: valid, respect it; Kirsty to stay with him; eat, check BGL more often, call 000 if it comes back, GP this week; AMA form and leave a copy.\n1030 AMA form signed. 1045 BGL 6.6. Copy left. 1052 clear, not transported.'
    },
    // From /modules/refusal-ao/. All times are the walk-through's. VIRCA lines follow the CTL-126 PCR headings.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Hypoglycaemia (BGL 2.3), resolved with oral glucose. T1DM: insulin + run with little breakfast. Valid refusal against advice (transport).',
      recommendation:
        'Treated and not transported (TNT): valid refusal of transport after EOC Clinician consult 1025 (EOC Clinician spoke to pt). AMA form completed + signed, ' +
        'copy of all documentation left with pt. BGL 2.3 to 6.6 after oral glucose 15 g + toast. Advice to pt + partner: eat now + regularly, check BGL more often today, ' +
        'partner to stay with him today, call 000 if sweaty, confused or hard to wake, see GP this week. Can call 000 again at any time.',
      infoText: 'Hypo advice + when to call 000 (verbal, to pt + partner); copy of AMA form + PCR'
    },
    sections: {
      pc: 'Found confused + sweaty in bathroom, told partner to get out. T1DM. BGL 2.3.',
      phx: 'Type 1 diabetes since age 12. Previous hypos, "never this bad" (partner).',
      medn: 'Insulin (usual breakfast dose today).',
      hx: 'Ran ~10 km early this morning, took breakfast insulin, only had a coffee. Partner found him in bathroom ~0945, sweaty, "not making sense", told her to get out. Own meter 0945: 2.3. Nil fall, nil head strike known, nil alcohol. Partner called SAAS.',
      oa: '38M sitting on bathroom floor in running gear, pale + drenched in sweat. Swearing, "get out of my house, I don\'t need you", asked the time twice in a minute. Pulled hand away. Partner + son (9) in house, safe.',
      cns: 'GCS 14 (E4 V4 M6), confused, unable to retain information (repeating questions). Strong cough on request. 1012 + 1020: GCS 15, alert, oriented x3, recalls events from ~1005, apologetic. Moves all 4 limbs.',
      skin: 'Pale, diaphoretic. 1020: warm, dry, normal colour.',
      cvs: 'Pulse 112 regular. BP declined (pulled arm away) 0957. 1012: P 96, BP 130/80. 1020: P 88, BP 128/78.',
      resp: 'RR 20, nil resp distress. SpO2 98% RA. 1020: RR 16, SpO2 99% RA.',
      pain: 'Nil pain, 0/10.',
      survey: '',
      care: '0955 refusing all care ("get out"). VIRCA: C absent (unable to retain or use info, BGL 2.3, metabolic cause), unable to take in I or R: INVALID refusal.\n' +
        '0958 EOC Clinician consult: invalid refusal; partner Kirsty (domestic partner, close + continuing relationship, present + willing) as Person Responsible consented; plan: oral glucose if able to swallow, nil restraint, call back if unable, BGL in 10-15 min. Repeated back.\n' +
        '1000 strong cough on request; oral glucose 15 g, taken from partner in small amounts. Nil restraint used.\n' +
        '1012 BGL 4.8, GCS 15; EOC Clinician updated. 1015 toast + peanut butter eaten.\n' +
        '1020 BGL 6.4, GCS 15. Refuses transport. VIRCA repeated:\n' +
        'V: own decision; partner would prefer he went but says it is his decision; nil pressure from others.\n' +
        'I: told ?hypo from insulin + run with little breakfast; protocol advises transport + hospital review; risk of further hypo today while insulin active; can call 000 again at any time.\n' +
        'R: refuses transport to Tumby Bay Hospital. Accepts assessment, BGL checks, food.\n' +
        'C: explains in own words what happened + the risk, recalls it 5 min later, weighs it against son\'s cricket final 1300, states decision clearly. Barrier: son\'s final; offered partner taking son while he attends hospital: declined.\n' +
        'A: see recommendation.\n' +
        '1025 EOC Clinician consult, spoke to pt; still refuses; EOC Clinician: valid refusal, respect it; advice as recommendation. Repeated back.\n' +
        '1030 AMA form completed with pt + partner, signed. 1045 BGL 6.6. Copy of all documentation left with pt. 1052 clear, not transported.'
    },
    tips: {
      care: 'Two refusals, two VIRCA results. Write the evidence for each and why the answer changed. CPP-056-AO also asks for the attempts to contact an SDM or PR and any restraint used for the invalid part: "nil restraint" is worth a line.',
      recommendation: 'For a patient treated and not transported, this box is the referral plan: what to do, who is with them, and what should make them call again.',
      cns: 'Capacity is not the GCS (CPP-056-AO). Write what showed you he could or could not retain and use the information.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.', ecg: 'Nothing: no ECG on this job.',
      info: 'Ticked: verbal advice to Sam and Kirsty, and a copy of the AMA form and PCR left with Sam.', consult: 'Ticked: EOC Clinician consulted at 0958 and 1025 (and updated at 1012).'
    },
    ticks: ['info', 'consult'],
    obs: [
      { time: '0957', rr: 20, o2: 'RA', spo2: 98, hr: 112, gcs: 14, evm: [4, 4, 6], bgl: 2.3 },
      { time: '1012', rr: 18, o2: 'RA', spo2: 98, bp: '130/80', hr: 96, gcs: 15, evm: [4, 5, 6], bgl: 4.8 },
      { time: '1020', rr: 16, o2: 'RA', spo2: 99, bp: '128/78', hr: 88, temp: 36.6, gcs: 15, evm: [4, 5, 6], bgl: 6.4 },
      { time: '1045', bgl: 6.6 }
    ],
    drugs: [
      ['0945', 'BGL 2.3 (own meter, partner)'],
      ['0958', 'EOC Clinician consult (invalid refusal)'],
      ['1000', 'Oral glucose paste', '15', 'g', 'Oral'],
      ['1015', 'Toast + peanut butter eaten'],
      ['1020', 'VIRCA: valid refusal of transport'],
      ['1025', 'EOC Clinician consult (spoke to pt)'],
      ['1030', 'AMA form signed, copy left'],
      ['1052', 'Clear: not transported']
    ],
    marks: []
  },

  samAR: {
    label: 'Sam, 38: refusal against advice (AR)',
    short: 'Sam (AR)',
    walk: '/modules/refusal-ao/?scope=ar',
    walkStudent: '/modules/refusal-ao/?scope=ar&mode=student',
    note: 'Treated and not transported: the EOC Clinician accepted the refusal after the consult (AR version).',
    protocol: 'CPP-058-AR Refusal Against Advice - AR (with CPP-031-AR Hypoglycaemia - AR)',
    // The Ambulance Responder version of Sam (CPP-058-AR): consent can't be gained at first, so the crew consults; later
    // the EOC Clinician accepts his refusal; VIRCA headings used to describe capacity, AMA form as advised (owner, 28 Nov 2026).
    // Case card (DSY-written, from the walk-through): shown by the "case card" link in the trainer.
    caseCard: {
      dispatch: 'Saturday in March, 0948. Tumby Bay crew. P2 altered conscious state, 38M, type 1 diabetic, house in the Tumby Bay township. Caller: partner Kirsty. Found in the bathroom, sweaty, "not making sense", told her to get out. Live remarks: his meter says 2.3; he doesn\'t want an ambulance.',
      arrival: '0955. Sam sitting on the bathroom floor in running gear, pale, drenched in sweat. "Get out of my house. I don\'t need you." Swearing, asks the time twice in a minute, pulls his hand away. Partner Kirsty and son Jack (9, in cricket whites) in the house.',
      history: 'T1DM since age 12, on insulin. Ran ~10 km early, took breakfast insulin, only had a coffee. Own meter 2.3 at 0945. No fall, no head knock, no alcohol. Previous hypos, never this bad. NKA. Jack\'s cricket final at 1300.',
      course: '0955 refuses all care: can\'t retain information. Consent can\'t be gained.\n0958 EOC Clinician consult: Kirsty (partner) consents as Person Responsible; oral glucose if he can swallow, no restraint, BGL in 10 to 15 min.\n1000 strong cough; oral glucose 15 g from Kirsty.\n1012 BGL 4.8, GCS 15. 1015 toast eaten.\n1020 BGL 6.4, alert, oriented, apologetic. Refuses transport (wants to go to Jack\'s final). VIRCA headings repeated for the call. Offered Kirsty taking Jack while he goes: declined.\n1025 EOC Clinician speaks to Sam; still refuses; EOC Clinician accepts the refusal; Kirsty to stay with him; eat, check BGL more often, call 000 if it comes back, GP this week; AMA form and leave a copy.\n1030 AMA form signed. 1045 BGL 6.6. Copy left. 1052 clear, not transported.'
    },
    // From /modules/refusal-ao/. All times are the walk-through's. VIRCA lines follow the CTL-126 PCR headings.
    text: {
      allergies: 'Nil known',
      communicable: 'Nil known',
      provisional: 'Hypoglycaemia (BGL 2.3), resolved with oral glucose. T1DM: insulin + run with little breakfast. Refusal of transport accepted by EOC Clinician.',
      recommendation:
        'Treated and not transported (TNT): refusal of transport accepted by EOC Clinician 1025 (EOC Clinician spoke to pt). AMA form completed + signed as EOC Clinician advised, ' +
        'copy of all documentation left with pt. BGL 2.3 to 6.6 after oral glucose 15 g + toast. Advice to pt + partner: eat now + regularly, check BGL more often today, ' +
        'partner to stay with him today, call 000 if sweaty, confused or hard to wake, see GP this week. Can call 000 again at any time.',
      infoText: 'Hypo advice + when to call 000 (verbal, to pt + partner); copy of AMA form + PCR'
    },
    sections: {
      pc: 'Found confused + sweaty in bathroom, told partner to get out. T1DM. BGL 2.3.',
      phx: 'Type 1 diabetes since age 12. Previous hypos, "never this bad" (partner).',
      medn: 'Insulin (usual breakfast dose today).',
      hx: 'Ran ~10 km early this morning, took breakfast insulin, only had a coffee. Partner found him in bathroom ~0945, sweaty, "not making sense", told her to get out. Own meter 0945: 2.3. Nil fall, nil head strike known, nil alcohol. Partner called SAAS.',
      oa: '38M sitting on bathroom floor in running gear, pale + drenched in sweat. Swearing, "get out of my house, I don\'t need you", asked the time twice in a minute. Pulled hand away. Partner + son (9) in house, safe.',
      cns: 'GCS 14 (E4 V4 M6), confused, unable to retain information (repeating questions). Strong cough on request. 1012 + 1020: GCS 15, alert, oriented x3, recalls events from ~1005, apologetic. Moves all 4 limbs.',
      skin: 'Pale, diaphoretic. 1020: warm, dry, normal colour.',
      cvs: 'Pulse 112 regular. BP declined (pulled arm away) 0957. 1012: P 96, BP 130/80. 1020: P 88, BP 128/78.',
      resp: 'RR 20, nil resp distress. SpO2 98% RA. 1020: RR 16, SpO2 99% RA.',
      pain: 'Nil pain, 0/10.',
      survey: '',
      care: '0955 refusing all care ("get out"). Consent unable to be gained: C absent (unable to retain or use info, BGL 2.3, metabolic cause), unable to take in I or R.\n' +
        '0958 EOC Clinician consult (CPP-058-AR): pt unable to make decision; partner Kirsty (domestic partner, close + continuing relationship, present + willing) as Person Responsible consented; plan: oral glucose if able to swallow, nil restraint, call back if unable, BGL in 10-15 min. Repeated back.\n' +
        '1000 strong cough on request; oral glucose 15 g, taken from partner in small amounts. Nil restraint used.\n' +
        '1012 BGL 4.8, GCS 15; EOC Clinician updated. 1015 toast + peanut butter eaten.\n' +
        '1020 BGL 6.4, GCS 15. Refuses transport. VIRCA headings for the consult:\n' +
        'V: own decision; partner would prefer he went but says it is his decision; nil pressure from others.\n' +
        'I: told ?hypo from insulin + run with little breakfast; protocol advises transport + hospital review; risk of further hypo today while insulin active; can call 000 again at any time.\n' +
        'R: refuses transport to Tumby Bay Hospital. Accepts assessment, BGL checks, food.\n' +
        'C: explains in own words what happened + the risk, recalls it 5 min later, weighs it against son\'s cricket final 1300, states decision clearly. Barrier: son\'s final; offered partner taking son while he attends hospital: declined.\n' +
        'A: see recommendation.\n' +
        '1025 EOC Clinician consult, spoke to pt; still refuses; EOC Clinician accepted refusal; advice as recommendation; AMA form as advised. Repeated back.\n' +
        '1030 AMA form completed with pt + partner, signed. 1045 BGL 6.6. Copy of all documentation left with pt. 1052 clear, not transported.'
    },
    tips: {
      care: 'Two refusals, two consults. Write what you found under each VIRCA heading, who decided, and why the answer changed. Kirsty\'s consent and "nil restraint" are worth a line.',
      recommendation: 'For a patient treated and not transported, this box is the referral plan: what to do, who is with them, and what should make them call again.',
      cns: 'Capacity is not the GCS. Write what showed you he could or could not retain and use the information.'
    },
    reveal: {
      pi: 'Nothing: not a long lie.', falls: 'Nothing: not a fall.', body: 'Nothing to mark.', ecg: 'Nothing: no ECG on this job.',
      info: 'Ticked: verbal advice to Sam and Kirsty, and a copy of the AMA form and PCR left with Sam.', consult: 'Ticked: EOC Clinician consulted at 0958 and 1025 (and updated at 1012).'
    },
    ticks: ['info', 'consult'],
    obs: [
      { time: '0957', rr: 20, o2: 'RA', spo2: 98, hr: 112, gcs: 14, evm: [4, 4, 6], bgl: 2.3 },
      { time: '1012', rr: 18, o2: 'RA', spo2: 98, bp: '130/80', hr: 96, gcs: 15, evm: [4, 5, 6], bgl: 4.8 },
      { time: '1020', rr: 16, o2: 'RA', spo2: 99, bp: '128/78', hr: 88, temp: 36.6, gcs: 15, evm: [4, 5, 6], bgl: 6.4 },
      { time: '1045', bgl: 6.6 }
    ],
    drugs: [
      ['0945', 'BGL 2.3 (own meter, partner)'],
      ['0958', 'EOC Clinician consult (no consent)'],
      ['1000', 'Oral glucose paste', '15', 'g', 'Oral'],
      ['1015', 'Toast + peanut butter eaten'],
      ['1020', 'Refuses transport: VIRCA headings'],
      ['1025', 'EOC Clinician accepts refusal'],
      ['1030', 'AMA form signed, copy left'],
      ['1052', 'Clear: not transported']
    ],
    marks: []
  }
};
