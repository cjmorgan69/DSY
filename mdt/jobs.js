/* MDT simulator job library: one job per converted walk-through scenario (/modules/<name>/).
   Time, place, caller and MDT text come from each scenario's "Dispatch and en route" section.
   Live remarks (lines starting +M, arriving M minutes after dispatch) are DSY-written to fit each scenario's
   arrival scene and need the owner's review.
   Surnames, caller numbers, street details and towns the scenario leaves unnamed are DSY-invented.
   Type codes are left blank because the real SACAD codes are not known. */
window.MDT_JOBS = [
  { id:'asthma', label:'Asthma: Karen, 45 (rural homestead, 0215)', scenario:'/modules/asthma-ao/',
    priority:'2', startTime:'02:15', typeName:'Breathing problems', town:'Cummins', street:'HOMESTEAD 20 KM NORTH',
    note:'45F DIFFICULTY BREATHING', patient:'MITCHELL, KAREN', age:'45Y', weight:'', caller:'HUSBAND (ON SCENE)',
    remarks:'DIFFICULTY BREATHING - "CANT GET HER BREATH"\nKNOWN ASTHMATIC - USING VENTOLIN WITHOUT RELIEF\nPATIENT AWAKE AND SITTING UP\nRURAL HOMESTEAD - SEALED ROAD ACCESS\n+3 HUSBAND: SHE IS USING HER PUFFER AGAIN - NO BETTER\n+8 HUSBAND WILL MEET CREW AT THE DOOR - PORCH LIGHT ON',
    expected:'CUMMINS HOSPITAL, about 30 minutes (scenario)' },
  { id:'chest-pain', label:'Chest pain: Graham, 62 (rural property, 2115)', scenario:'/modules/chest-pain/',
    priority:'2', startTime:'21:15', typeName:'Chest pain', town:'Arno Bay', street:'FARM 9 KM WEST',
    note:'62M CHEST PAIN - CARDIAC HX', patient:'HOLLOWAY, GRAHAM', age:'62Y', weight:'', caller:'WIFE (ON SCENE)',
    remarks:'CHEST PAIN FOR 30 MINUTES\nKNOWN ANGINA - HAS OWN GTN - PAIN NOT RESOLVING WITH OWN GTN\nWIFE ON SCENE\nSEALED ROAD THEN 2 KM DIRT - GATE OPEN - LIGHTS ON\nNEAREST PARAMEDIC CREW 55 MINUTES - MEDSTAR TBC\n+4 WIFE ADVISES PAIN UNCHANGED - PT PALE AND SWEATY\n+10 GATE OPEN - LIGHTS ON - WIFE WILL WAIT AT FRONT DOOR',
    unitLoc:'CLEVE AMBULANCE STATION',
    expected:'CLEVE HOSPITAL, about 20 minutes (scenario)',
    // Link from the scenario customiser (Supabase public.scenarios, slug chest-pain-ao).
    // Town-house wording and the remark timing below are DSY-written.
    customSlug:'chest-pain-ao',
    customDefaults:{ patient:'Graham', age:'62', partner:'wife', setting:'farm', town:'', station:'', hospital:'',
      transport:'20', backup_name:'paramedic crew', backup_mins:'55', dispatch:'21:15', response:'17' },
    custom(v){
      const U = x => String(x||'').trim().toUpperCase(), P = U(v.partner) || 'WIFE', farm = v.setting !== 'town';
      const town = String(v.town||'').trim() || 'Arno Bay', drive = Math.max(5, +v.response || 17);
      const early = Math.max(1, Math.round(drive*0.25)), late = Math.max(early+1, Math.round(drive*0.6));
      return {
        patient:'HOLLOWAY, ' + (U(v.patient) || 'GRAHAM'), age:(+v.age || 62) + 'Y', caller:P + ' (ON SCENE)',
        town, street: farm ? 'FARM 9 KM WEST' : 'HOUSE IN TOWN', station:String(v.station||'').trim(),
        unitLoc: U(v.station || v.town || 'Cleve') + ' AMBULANCE STATION', startTime:v.dispatch || '21:15',
        note:(+v.age || 62) + 'M CHEST PAIN - CARDIAC HX',
        remarks:['CHEST PAIN FOR 30 MINUTES','KNOWN ANGINA - HAS OWN GTN - PAIN NOT RESOLVING WITH OWN GTN', P + ' ON SCENE',
          farm ? 'SEALED ROAD THEN 2 KM DIRT - GATE OPEN - LIGHTS ON' : 'HOUSE IN TOWN - LIGHTS ON',
          'NEAREST ' + (U(v.backup_name) || 'PARAMEDIC CREW') + ' ' + (+v.backup_mins || 55) + ' MINUTES - MEDSTAR TBC',
          '+' + early + ' ' + P + ' ADVISES PAIN UNCHANGED - PT PALE AND SWEATY',
          '+' + late + ' ' + (farm ? 'GATE OPEN - ' : '') + 'LIGHTS ON - ' + P + ' WILL WAIT AT FRONT DOOR'].join('\n'),
        expected:(String(v.hospital||'').trim() || 'Cleve Hospital') + ', about ' + (+v.transport || 20) + ' minutes (customised scenario)'
      };
    } },
  { id:'envenomation', label:'Snake bite: Greg, 52 (Wangary, 1432)', scenario:'/modules/envenomation/',
    priority:'2', startTime:'14:32', typeName:'Snake bite', town:'Wangary', street:'RURAL PROPERTY',
    note:'52M SNAKE BITE', patient:'THOMPSON, GREG', age:'52Y', weight:'', caller:'WIFE (DENISE)',
    unitLoc:'CUMMINS AMBULANCE STATION',
    remarks:'BITTEN RIGHT LOWER LEG ABOUT 15 MIN AGO - BROWN SNAKE ABOUT 1.5 M\nCONSCIOUS - BREATHING - AMBULANT\nNOW SITTING ON BACK VERANDAH\nGRAVEL DRIVEWAY 200 M TO HOMESTEAD\nDOGS WILL BE SECURED\n+6 PT REMAINS CONSCIOUS - SITTING ON BACK VERANDAH\n+15 DOG NOW PENNED - SNAKE NOT SIGHTED SINCE',
    expected:'PORT LINCOLN HOSPITAL (scenario)',
    // Link from the scenario customiser (Supabase public.scenarios, slug envenomation-ao). Remark timing is DSY-written.
    customSlug:'envenomation-ao',
    customDefaults:{ patient:'Greg', age:'52', partner:'wife', partner_name:'Denise', town:'Wangary', station:'Cummins',
      hospital_town:'Port Lincoln', transport:'30', dispatch:'14:32', response:'25' },
    custom(v){
      const U = x => String(x||'').trim().toUpperCase(), P = U(v.partner) || 'WIFE', drive = Math.max(5, +v.response || 25);
      const early = Math.max(1, Math.round(drive*0.25)), late = Math.max(early+1, Math.round(drive*0.6));
      const town = String(v.town||'').trim(), station = String(v.station||'').trim() || 'Cummins';
      return {
        patient:'THOMPSON, ' + (U(v.patient) || 'GREG'), age:(+v.age || 52) + 'Y', caller:P + ' (' + (U(v.partner_name) || 'DENISE') + ')',
        town: town || 'Wangary', street:'RURAL PROPERTY', station, unitLoc:U(station) + ' AMBULANCE STATION', startTime:v.dispatch || '14:32',
        note:(+v.age || 52) + 'M SNAKE BITE',
        remarks:['BITTEN RIGHT LOWER LEG ABOUT 15 MIN AGO - BROWN SNAKE ABOUT 1.5 M','CONSCIOUS - BREATHING - AMBULANT','NOW SITTING ON BACK VERANDAH',
          'GRAVEL DRIVEWAY 200 M TO HOMESTEAD','DOGS WILL BE SECURED','+' + early + ' PT REMAINS CONSCIOUS - SITTING ON BACK VERANDAH',
          '+' + late + ' DOG NOW PENNED - SNAKE NOT SIGHTED SINCE'].join('\n'),
        expected:U(v.hospital_town || 'Port Lincoln') + ' HOSPITAL, about ' + (+v.transport || 30) + ' minutes (customised scenario)'
      };
    } },
  { id:'anaphylaxis', label:'Anaphylaxis: David, 54 (bee sting, 1430)', scenario:'/modules/anaphylaxis/',
    priority:'1', startTime:'14:30', typeName:'Allergic reaction', town:'Cowell', street:'RURAL PROPERTY 10 KM SOUTH',
    note:'54M ALLERGIC REACTION - DIFF BREATHING', patient:'COLLINS, DAVID', age:'54Y', weight:'', caller:'WIFE (ON SCENE)',
    remarks:'STUNG BY A BEE - KNOWN BEE ALLERGY\nINCREASING DIFFICULTY BREATHING\nHAS AN EPIPEN - NOT USED\n+2 WIFE: SWELLING TO LIPS AND AROUND EYES\n+5 EPIPEN EXPIRED LAST YEAR - HAS TAKEN AN ANTIHISTAMINE TABLET\n+8 WIFE REPORTS BREATHING WORSE - AUDIBLE WHEEZE',
    expected:'Nearest hospital, about 25 minutes (scenario)',
    // Link from the scenario customiser (Supabase public.scenarios, slug anaphylaxis-ao). Remark timing is DSY-written.
    customSlug:'anaphylaxis-ao',
    customDefaults:{ patient:'David', age:'54', partner:'wife', town:'', station:'', hospital:'', transport:'25', dispatch:'14:30', response:'12' },
    custom(v){
      const U = x => String(x||'').trim().toUpperCase(), P = U(v.partner) || 'WIFE', drive = Math.max(5, +v.response || 12);
      const a = Math.max(1, Math.round(drive*0.17)), b = Math.max(a+1, Math.round(drive*0.42)), c = Math.max(b+1, Math.round(drive*0.67));
      const station = String(v.station||'').trim(), out = {
        patient:'COLLINS, ' + (U(v.patient) || 'DAVID'), age:(+v.age || 54) + 'Y', caller:P + ' (ON SCENE)',
        town:String(v.town||'').trim() || 'Cowell', station, startTime:v.dispatch || '14:30',
        note:(+v.age || 54) + 'M ALLERGIC REACTION - DIFF BREATHING',
        remarks:['STUNG BY A BEE - KNOWN BEE ALLERGY','INCREASING DIFFICULTY BREATHING','HAS AN EPIPEN - NOT USED',
          '+' + a + ' ' + P + ': SWELLING TO LIPS AND AROUND EYES','+' + b + ' EPIPEN EXPIRED LAST YEAR - HAS TAKEN AN ANTIHISTAMINE TABLET',
          '+' + c + ' ' + P + ' REPORTS BREATHING WORSE - AUDIBLE WHEEZE'].join('\n'),
        expected:(String(v.hospital||'').trim() || 'Nearest hospital') + ', about ' + (+v.transport || 25) + ' minutes (customised scenario)'
      };
      if (station || v.town) out.unitLoc = U(station || v.town) + ' AMBULANCE STATION';
      return out;
    } },
  { id:'stroke', label:'Stroke: Frank, 78 (Coffin Bay, mid-morning)', scenario:'/modules/stroke-AO/',
    priority:'2', startTime:'11:00', typeName:'Possible stroke', town:'Coffin Bay', street:'HOUSE, ESPLANADE',
    note:'78M POSSIBLE STROKE', patient:'ABERNETHY, FRANK', age:'78Y', weight:'', caller:'WIFE (MARGARET, DISTRESSED)',
    remarks:'DROPPED HIS CUP - FACE DROOPY ON ONE SIDE - CANT SPEAK PROPERLY\nSTARTED ABOUT 45 MIN AGO AT MORNING TEA\nCONSCIOUS AND BREATHING - NO FALL - NO SEIZURE\nHX PER CALLER: HIGH BP, HEART TABLETS, DIABETES\nSINGLE STOREY HOUSE - FRONT DOOR UNLOCKED - NO DOGS\n+3 WIFE: RIGHT ARM WEAK - SPEECH STILL SLURRED\n+6 PT REMAINS CONSCIOUS - SITTING AT KITCHEN TABLE',
    expected:'PORT LINCOLN HOSPITAL (STS), about 35 minutes (scenario)' },
  { id:'hypo', label:'Hypoglycaemia: Ron, 67 (farm near Cummins, 1715)', scenario:'/modules/hypoglycaemia-ao/',
    priority:'2', startTime:'17:15', typeName:'Altered conscious state', town:'Cummins', street:'FARM 5 KM OUT',
    note:'67M ALTERED CONSCIOUS STATE', patient:'KILPATRICK, RON', age:'67Y', weight:'', caller:'WIFE (LYN)',
    remarks:'FOUND IN MACHINERY SHED - SWEATY AND "NOT MAKING SENSE"\nDIABETIC ON INSULIN\nBREATHING - NO FALL REPORTED\nGRAVEL DRIVEWAY - SHED BEHIND THE HOUSE\n+2 WIFE (LYN): SEEDING ALL DAY - MISSED LUNCH\n+5 PT STILL CONFUSED AND SWEATY - BREATHING NORMALLY - SITTING ON SHED FLOOR',
    expected:'CUMMINS HOSPITAL, about 10 minutes (scenario)' },
  { id:'sepsis', label:'Sepsis: Robert, 71 (near Tumby Bay, 2115)', scenario:'/modules/sepsis/',
    priority:'1', startTime:'21:15', typeName:'Fever, altered conscious state', town:'Tumby Bay', street:'FARM 12 KM NE',
    note:'71M FEVER - CONFUSION', patient:'PATTERSON, ROBERT', age:'71Y', weight:'', caller:'WIFE (JEAN)',
    remarks:'FEVER - CONFUSION - DIFFICULT TO ROUSE\nUNWELL 2 DAYS: FEVER, RIGORS, REDUCED URINE OUTPUT\nWIFE: "BURNING HOT AND NOT MAKING SENSE"\nHX: T2DM, CKD, ENLARGED PROSTATE, 3 UTIS IN 12 MONTHS - NKA\n8 KM SEALED THEN 4 KM DIRT - GATE OPEN\n+3 WIFE (JEAN): NOW HARDER TO ROUSE - GROANS ONLY\n+6 PORCH LIGHT ON - GATE OPEN',
    expected:'TUMBY BAY HOSPITAL, about 15 minutes (scenario)' },
  { id:'pain', label:'Pain: Gary, 58 (fall from shed roof, 1845)', scenario:'/modules/pain-management/',
    priority:'2', startTime:'18:45', typeName:'Fall from height', town:'Cummins', street:'FARM, BOUNDARY RD',
    note:'58M FALL FROM HEIGHT - LEG INJURY', patient:'FINNEGAN, GARY', age:'58Y', weight:'', caller:'WIFE (MARGARET)',
    remarks:'FELL ABOUT 2 M FROM SHED ROOF ONTO CONCRETE\nLEFT LEG INJURED - IN A LOT OF PAIN\nCONSCIOUS AND BREATHING\nSHED 80 M FROM HOUSE DOWN A GRAVEL TRACK\n+3 WIFE (MARGARET): STILL LYING ON CONCRETE - BLANKET OVER HIM\n+6 PT CALLING OUT IN PAIN - CONSCIOUS - WIFE WILL MEET CREW AT GATE',
    expected:'Nearest country hospital, about 30 minutes (scenario)' },
  { id:'acpo', label:'ACPO: Kevin, 72 (township, 0247)', scenario:'/modules/APO/',
    priority:'2', startTime:'02:47', typeName:'Breathing problems', town:'Port Neill', street:'HOUSE IN TOWNSHIP',
    note:'72M BREATHING PROBLEMS', patient:'OSBORNE, KEVIN', age:'72Y', weight:'', caller:'WIFE (JOAN)',
    remarks:'SUDDEN SHORTNESS OF BREATH - CANT LIE DOWN\nWIFE: "HES GONE GREY"\nCARDIAC HISTORY - DETAILS UNKNOWN\nWIFE WILL MEET CREW AT FRONT DOOR\n+3 WIFE: BREATHING NOISY - SAYS HE CANT GET HIS BREATH\n+8 LIGHTS ON - WIFE WILL MEET CREW AT FRONT DOOR',
    expected:'Nearest hospital, about 30 minutes (scenario)' },
  { id:'headache', label:'Headache: Ian, 62 (Coffin Bay caravan park, 1423)', scenario:'/modules/headache%20-ao/',
    priority:'2', startTime:'14:23', typeName:'Headache', town:'Coffin Bay', street:'CARAVAN PARK, SITE 47',
    note:'62M SEVERE HEADACHE', patient:'MCALLISTER, IAN', age:'62Y', weight:'', caller:'WIFE (SANDRA)',
    remarks:'SUDDEN ONSET ABOUT 45 MIN AGO\nWIFE: "WORST HEADACHE EVER"\nCONSCIOUS AND BREATHING - NO TRAUMA REPORTED\nSITE 47 NEAR THE WATERFRONT LOOP\n+2 PT HOLDING HIS HEAD - SAYS LIGHT HURTS HIS EYES\n+5 WIFE (SANDRA) WILL MEET CREW AT PARK ENTRANCE',
    expected:'PORT LINCOLN HOSPITAL, about 35 to 40 minutes (scenario)' },
  { id:'nausea', label:'Nausea and vomiting: Helen, 62 (farm near Cummins, 2035)', scenario:'/modules/nausea-vomiting/',
    priority:'2', startTime:'20:35', typeName:'Nausea and vomiting', town:'Cummins', street:'FARM 5 KM WEST',
    note:'62F PERSISTENT N&V', patient:'HENLEY, HELEN', age:'62Y', weight:'', caller:'HUSBAND (DAVID)',
    remarks:'VOMITING FOR 8 HOURS - CANT KEEP FLUIDS DOWN\nNEARLY FAINTED WALKING FROM THE BATHROOM\nSEALED ROAD THEN 200 M GRAVEL DRIVEWAY\nGATE OPEN - LIGHTS ON\n+2 HUSBAND: STILL VOMITING - NOW ON BATHROOM FLOOR\n+5 SYMPTOMS STARTED AROUND LUNCHTIME AFTER LEFTOVER CHICKEN',
    expected:'CUMMINS HOSPITAL, about 7 minutes (scenario)' },
  { id:'mva', label:'MVA rollover: Jason, 34 (Tod Highway near Cummins, 1730)', scenario:'/modules/mva-ao/',
    priority:'1', startTime:'17:30', typeName:'Motor vehicle accident', town:'Cummins', street:'TOD HWY 9 KM SOUTH OF CUMMINS',
    note:'34M MVA - SINGLE VEHICLE ROLLOVER', patient:'FIELDING, JASON', age:'34Y', weight:'', caller:'PASSING MOTORIST (ON SCENE)',
    unitLoc:'CUMMINS AMBULANCE STATION',
    remarks:'SINGLE VEHICLE ROLLOVER - UTE ON ROOF IN TABLE DRAIN\nONE OCCUPANT - OUT OF VEHICLE AND WALKING\nHOLDING LEFT SIDE\nPOLICE AND CFS NOTIFIED\nNEAREST PARAMEDIC CREW PORT LINCOLN 40 MINUTES IF REQUESTED\n+4 CALLER: PT STILL WALKING AROUND - WONT SIT DOWN\n+9 CALLER PARKED BEHIND VEHICLE - HAZARD LIGHTS ON',
    expected:'PORT LINCOLN HOSPITAL, about 50 minutes; EOC Clinician arranges retrieval (scenario)',
    // Link from the scenario customiser (Supabase public.scenarios, slug mva-ao). Remark timing is DSY-written.
    customSlug:'mva-ao',
    customDefaults:{ patient:'Jason', age:'34', road:'Tod Highway', town:'Cummins', km:'9', station:'Cummins',
      dir:'south', backup_town:'Port Lincoln', backup_mins:'40', hospital_town:'Port Lincoln', transport:'50', dispatch:'17:30', response:'12' },
    custom(v){
      const U = x => String(x||'').trim().toUpperCase(), drive = Math.max(5, +v.response || 12);
      const early = Math.max(1, Math.round(drive*0.33)), late = Math.max(early+1, Math.round(drive*0.75));
      const town = String(v.town||'').trim() || 'Cummins', station = String(v.station||'').trim() || town;
      const road = U(v.road || 'Tod Highway').replace(/\bHIGHWAY\b/, 'HWY'), km = +v.km || 9;
      return {
        patient:'FIELDING, ' + (U(v.patient) || 'JASON'), age:(+v.age || 34) + 'Y', town, station,
        street:road + ' ' + km + ' KM ' + (U(v.dir) || 'SOUTH') + ' OF ' + U(town), unitLoc:U(station) + ' AMBULANCE STATION', startTime:v.dispatch || '17:30',
        note:(+v.age || 34) + 'M MVA - SINGLE VEHICLE ROLLOVER',
        remarks:['SINGLE VEHICLE ROLLOVER - UTE ON ROOF IN TABLE DRAIN','ONE OCCUPANT - OUT OF VEHICLE AND WALKING','HOLDING LEFT SIDE','POLICE AND CFS NOTIFIED',
          'NEAREST PARAMEDIC CREW ' + U(v.backup_town || 'Port Lincoln') + ' ' + (+v.backup_mins || 40) + ' MINUTES IF REQUESTED',
          '+' + early + ' CALLER: PT STILL WALKING AROUND - WONT SIT DOWN', '+' + late + ' CALLER PARKED BEHIND VEHICLE - HAZARD LIGHTS ON'].join('\n'),
        expected:U(v.hospital_town || 'Port Lincoln') + ' HOSPITAL, about ' + (+v.transport || 50) + ' minutes; EOC Clinician arranges retrieval (customised scenario)'
      };
    } },
  { id:'falls', label:'Falls: Mavis, 81 (long lie, Cummins, 0630)', scenario:'/modules/falls-ao/',
    priority:'2', startTime:'06:30', typeName:'Fall', town:'Cummins', street:'HOUSE IN TOWNSHIP',
    note:'81F FALL - ON FLOOR - CANT GET UP', patient:'TRELOAR, MAVIS', age:'81Y', weight:'', caller:'PERSONAL ALARM MONITORING SERVICE',
    unitLoc:'CUMMINS AMBULANCE STATION',
    remarks:'PENDANT ALARM ACTIVATED - PT ANSWERED MONITORING SERVICE\nPT ON BATHROOM FLOOR - CANT GET UP\nPT STATES ON FLOOR "SINCE ABOUT 3"\nLIVES ALONE - KEY SAFE BY FRONT DOOR - CODE 4471\nDAUGHTER (SUE) IN PORT LINCOLN NOTIFIED\n+3 MONITORING SERVICE: PT STILL TALKING - SAYS SHE IS COLD\n+6 FRONT PORCH LIGHT ON',
    expected:'CUMMINS HOSPITAL, about 5 minutes (scenario)' },
  { id:'dementia', label:'Dementia: Jo-Anne, 84 (farmhouse near Cummins, 1840)', scenario:'/modules/dementia-ao/',
    priority:'2', startTime:'18:40', typeName:'Behavioural disturbance', town:'Cummins', street:'FARMHOUSE 12 KM NORTH',
    note:'84F AGITATED - HX DEMENTIA', patient:'SMITH, JO-ANNE', age:'84Y', weight:'', caller:'HUSBAND - RAY (ON SCENE)',
    unitLoc:'CUMMINS AMBULANCE STATION',
    remarks:'HX DEMENTIA - AGITATED - DOES NOT RECOGNISE HUSBAND\nPUSHED HUSBAND AWAY - NO INJURIES\nNO WEAPONS - NO THREATS\nHUSBAND SAFE - WILL WAIT AT FRONT DOOR\n+4 HUSBAND: PT WALKING UP AND DOWN KITCHEN - SAYS SHE WANTS TO GO HOME TO MUM\n+9 HUSBAND HAS TURNED TV DOWN - FRONT LIGHT ON',
    expected:'CUMMINS HOSPITAL, about 15 minutes (scenario)' },
  { id:'refusal', label:'Refusal against advice: Sam, 38 (Tumby Bay, 0948)', scenario:'/modules/refusal-ao/',
    priority:'2', startTime:'09:48', typeName:'Altered conscious state', town:'Tumby Bay', street:'HOUSE IN TOWNSHIP',
    note:'38M ALTERED CONSCIOUS STATE - DIABETIC', patient:'BRENNAN, SAM', age:'38Y', weight:'', caller:'PARTNER (KIRSTY)',
    unitLoc:'TUMBY BAY AMBULANCE STATION',
    remarks:'FOUND IN BATHROOM - SWEATY AND "NOT MAKING SENSE"\nTYPE 1 DIABETIC\nPT TOLD PARTNER TO GET OUT - NO WEAPONS - NO THREATS\nBREATHING - NO FALL REPORTED\n+2 PARTNER: HIS METER SAYS 2.3 - WENT FOR A RUN THIS MORNING\n+4 PARTNER: SAYS HE DOESNT WANT AN AMBULANCE - SHE WILL MEET CREW AT FRONT DOOR',
    expected:'Not transported: valid refusal against advice after EOC Clinician consult (scenario). Clear from scene (hold MOBILE 2 s); TUMBY BAY HOSPITAL (5 minutes) if he changes his mind' },
  // Seizures (28 Nov 2026): Josh, 27, a 21st in a shearing shed about 15 km from Cleve. Remark timing is DSY-written:
  // the second seizure starts at 2150 (+10), while the crew is en route.
  { id:'seizures', label:'Seizures: Josh, 27 (near Cleve, 2140)', scenario:'/modules/seizures-ao/',
    priority:'1', startTime:'21:40', typeName:'Seizure', town:'Cleve', street:'RURAL PROPERTY 15 KM FROM TOWN',
    note:'27M SEIZURE - KNOWN EPILEPTIC', patient:'MERRICK, JOSH', age:'27Y', weight:'', caller:'FRIEND (ELLIE)',
    unitLoc:'CLEVE AMBULANCE STATION',
    remarks:'21ST BIRTHDAY PARTY IN A SHEARING SHED\nSEIZURE ABOUT 2137 - LASTED ABOUT 2 MIN - NOW CONFUSED\nKNOWN EPILEPTIC - HAS BEEN DRINKING\nGRAVEL TRACK TO THE SHED - LIGHTS ON\n+4 FRIEND: HAS NOT TAKEN HIS TABLETS FOR 2 DAYS\n+10 FITTING AGAIN - NOT WOKEN UP PROPERLY SINCE THE FIRST ONE',
    expected:'CLEVE HOSPITAL, about 20 minutes: the closest ED, early notification (scenario)' },
  // Amputation and haemorrhage (28 Nov 2026): Tom, 46, hand caught in a grain auger at a field bin about 18 km north of
  // Kimba. Remark timing is DSY-written: the faint feeling at 1538 (+8), while the crew is en route.
  { id:'amputation', label:'Amputation: Tom, 46 (near Kimba, 1530)', scenario:'/modules/amputation-ao/',
    priority:'1', startTime:'15:30', typeName:'Traumatic injury', town:'Kimba', street:'RURAL PROPERTY 18 KM N OF TOWN - FIELD BIN SITE',
    note:'46M HAND CAUGHT IN GRAIN AUGER - HEAVY BLEEDING', patient:'ASHDALE, TOM', age:'46Y', weight:'', caller:'WIFE (KATE)',
    unitLoc:'KIMBA AMBULANCE STATION',
    remarks:'RIGHT HAND CAUGHT IN GRAIN AUGER\n"BLEEDING EVERYWHERE - TWO FINGERS ARE OFF"\nAUGER NOW STOPPED - PT CONSCIOUS\nFIELD BIN 2 KM UP FARM TRACK FROM HOUSE - WIFE TO MEET CREW AT GATE\n+8 PATIENT FEELING FAINT - WIFE PRESSING A TOWEL ON IT',
    expected:'KIMBA HOSPITAL, about 20 minutes, as the EOC Clinician advised (scenario)' },
  // Narcotic overdose (28 Nov 2026): Dorothy, 74, prescribed opioids (patches and oxycodone), at home in Cowell. Remark
  // timing is DSY-written: the extra tablets at 1043 (+3), while the crew is en route.
  { id:'overdose', label:'Narcotic overdose: Dorothy, 74 (Cowell, 1040)', scenario:'/modules/overdose-ao/',
    priority:'1', startTime:'10:40', typeName:'Unconscious / hard to wake', town:'Cowell', street:'HOUSE IN TOWNSHIP',
    note:'74F HARD TO WAKE - BREATHING SLOW', patient:'AINSBY, DOROTHY', age:'74Y', weight:'', caller:'HUSBAND (BILL)',
    unitLoc:'COWELL AMBULANCE STATION',
    remarks:'"SHE WONT WAKE UP PROPERLY AND SHES SNORING FUNNY"\nON PAIN PATCHES AND TABLETS FOR HER BACK\nFRONT DOOR OPEN\n+3 HUSBAND SAYS SHE HAD SOME EXTRA PAIN TABLETS IN THE NIGHT',
    expected:'COWELL HOSPITAL, about 5 minutes: transport to definitive care, notify (scenario)' },
  // Cardiac arrest (29 Nov 2026): Ross, 66, collapsed on the green at the Streaky Bay bowls club at 1408, bystander CPR,
  // club AED. Remark timing is DSY-written: the club AED shock at 1412 (+1). The ending is the facilitator's choice.
  { id:'cardiac-arrest', label:'Cardiac arrest: Ross, 66 (Streaky Bay, 1411)', scenario:'/modules/cardiac-arrest-ao/',
    priority:'1', startTime:'14:11', typeName:'Cardiac arrest', town:'Streaky Bay', street:'BOWLS CLUB - ON THE GREEN',
    note:'66M CARDIAC ARREST - CPR IN PROGRESS', patient:'HALVERSON, ROSS', age:'66Y', weight:'', caller:'CLUB MEMBER',
    unitLoc:'STREAKY BAY AMBULANCE STATION',
    remarks:'COLLAPSED WHILE BOWLING ABOUT 1408\nNOT BREATHING PROPERLY - BYSTANDER CPR IN PROGRESS\nCLUB AED ON THE WAY\nWIFE (CAROL) ON SCENE\n+1 CLUB AED HAS GIVEN 1 SHOCK - CPR CONTINUING',
    expected:'Depends on the ending the facilitator chose: A, the Regional Team Leader arrives; B, resuscitation ceased on EOC Clinician advice; C, STREAKY BAY HOSPITAL (5 minutes) with a second crew (scenario)' },
  // Not starting CPR (1 Dec 2026): Keith, 79, found unresponsive in bed by his wife Joan at 0655, Wudinna, WU181.
  { id:'not-starting-cpr', label:'Not starting CPR: Keith, 79 (Wudinna, 0659)', scenario:'/modules/not-starting-cpr-ao/',
    priority:'1', startTime:'06:59', typeName:'? Cardiac arrest', town:'Wudinna', street:'HOUSE IN TOWNSHIP',
    note:'79M ? CARDIAC ARREST - FOUND IN BED', patient:'MARLOWE, KEITH', age:'79Y', weight:'', caller:'WIFE (JOAN)',
    unitLoc:'WUDINNA AMBULANCE STATION',
    remarks:'FOUND UNRESPONSIVE IN BED BY WIFE ABOUT 0655\nNOT BREATHING - CALLER SAYS HE IS COLD\nCALLER NOT DOING CPR\nBACK BEDROOM - FRONT DOOR OPEN\n+2 WIFE ASKING IF SHE SHOULD CALL THEIR DAUGHTER',
    expected:'Depends on the ending: A, obvious signs of death; B, ACD refusing CPR; C, CPR started then ceased on EOC Clinician advice. No transport: SAPOL attend (scenario)' },
  // Children's cardiac arrest (1 Dec 2026): Archie, 2, pulled from the toddler pool at the Cummins swimming pool at 1510, CU81.
  { id:'cardiac-arrest-paeds', label:'Cardiac arrest (child): Archie, 2 (Cummins, 1512)', scenario:'/modules/cardiac-arrest-paeds-ao/',
    priority:'1', startTime:'15:12', typeName:'Drowning / cardiac arrest', town:'Cummins', street:'SWIMMING POOL',
    note:'2M ? DROWNING - NOT BREATHING', patient:'WESTBROOK, ARCHIE', age:'2Y', weight:'', caller:'POOL MANAGER',
    unitLoc:'CUMMINS AMBULANCE STATION',
    remarks:'PULLED FROM TODDLER POOL ABOUT 1510\nLIFEGUARD DOING CPR\nPOOL AED ON THE WAY\nMOTHER (JESS) ON SCENE\n+1 AED APPLIED - NO SHOCK ADVISED - CPR CONTINUING',
    expected:'CUMMINS HOSPITAL, about 3 minutes: A, signs of life, transport and notify; B, transport under CPR; C, signs of life then re-arrest en route (scenario)' },
  // Burns (1 Dec 2026): Daniel, 42, diesel flash burn to the face at a fire pit, Port Neill, 1845 (after 1800, so PT181).
  { id:'burns', label:'Burns: Daniel, 42 (Port Neill, 1845)', scenario:'/modules/burns/',
    priority:'2', startTime:'18:45', typeName:'Burns', town:'Port Neill', street:'RURAL BLOCK - EDGE OF TOWN',
    note:'42M FACIAL BURNS - FIRE PIT', patient:'HARTLEY, DANIEL', age:'42Y', weight:'', caller:'FRIEND',
    unitLoc:'PORT NEILL AMBULANCE STATION',
    remarks:'FACIAL BURNS FROM FIRE PIT - DIESEL USED AS ACCELERANT\nPT CONSCIOUS AND BREATHING\nFRIENDS COOLING WITH A HOSE ABOUT 10 MIN\nHAZARDS: FIRE PIT STATUS UNKNOWN - DIESEL ON SCENE\nNEAREST PARAMEDIC CREW ABOUT 45 MIN IF REQUESTED\n+4 CALLER: STILL COOLING - PT SAYS HIS FACE IS STINGING',
    expected:'TUMBY BAY HOSPITAL, about 25 minutes; paramedic crew meets you on the way (scenario)' },
  // Spinal precautions (1 Dec 2026): Neil, 67, fell from a ladder, knocked out, now at the kitchen table, Tumby Bay, 1426 (TB81).
  { id:'spinal', label:'Spinal precautions: Neil, 67 (Tumby Bay, 1426)', scenario:'/modules/spinal-ao/',
    priority:'2', startTime:'14:26', typeName:'Fall from ladder', town:'Tumby Bay', street:'HOUSE IN TOWNSHIP',
    note:'67M FALL FROM LADDER - BRIEF LOC', patient:'HADDON, NEIL', age:'67Y', weight:'', caller:'WIFE (JAN)',
    unitLoc:'TUMBY BAY AMBULANCE STATION',
    remarks:'FELL FROM LADDER CLEANING GUTTERS ONTO TIMBER DECKING\nKNOCKED OUT FOR A COUPLE OF MINUTES PER WIFE - NOW AWAKE AND TALKING\nWIFE AND NEIGHBOUR HAVE HELPED HIM INSIDE\nCOMPLAINING OF LEFT HIP PAIN\n+1 PT SITTING AT KITCHEN TABLE - KEEPS ASKING WHAT HAPPENED',
    expected:'TUMBY BAY HOSPITAL, about 4 minutes: spinal precautions, the hospital arranges any transfer on (scenario)' },
  // Pregnancy and birth (1 Dec 2026): Emma, 29, 39 weeks, second baby, imminent birth at a farmhouse near Elliston, 0355 (EL181).
  { id:'pregnancy', label:'Pregnancy and birth: Emma, 29 (near Elliston, 0355)', scenario:'/modules/pregnancy-birth-ao/',
    priority:'1', startTime:'03:55', typeName:'Labour / imminent birth', town:'Elliston', street:'FARMHOUSE - ABOUT 20 KM FROM TOWN',
    note:'29F 39 WEEKS - LABOUR - URGE TO PUSH', patient:'WHITFIELD, EMMA', age:'29Y', weight:'', caller:'PARTNER (BEN)',
    unitLoc:'ELLISTON AMBULANCE STATION',
    remarks:'39 WEEKS PREGNANT - 2ND BABY - NO PROBLEMS THIS PREGNANCY\nCONTRACTIONS ABOUT 2 MIN APART - SAYS SHE NEEDS TO PUSH\nWATERS BROKE ABOUT 0330 - CLEAR\nBIRTH BOOKED AT PORT LINCOLN HOSPITAL\n+3 PARTNER: SHE IS ON HANDS AND KNEES IN THE LOUNGE ROOM - PORCH LIGHT ON',
    expected:'Birth on scene; then PORT LINCOLN HOSPITAL (booked), about 2 hours, as the EOC Clinician and MedSTAR Kids advise (scenario)' },
  // Newborn care (2 Dec 2026): Lucy, 31, 39 weeks, third baby, fast labour at a farmhouse south of Arno Bay, 2140 (PT181).
  // The baby is born flat after the crew arrives (walk-through endings A, B, C).
  { id:'newborn', label:'Newborn care: Lucy, 31, and her baby (south of Arno Bay, 2140)', scenario:'/modules/newborn-care-ao/',
    priority:'1', startTime:'21:40', typeName:'Labour / imminent birth', town:'Arno Bay', street:'FARMHOUSE - COAST ROAD SOUTH OF TOWN',
    note:'31F 39 WEEKS - 3RD BABY - FAST LABOUR', patient:'ASHDOWN, LUCY', age:'31Y', weight:'', caller:'PARTNER (MARK)',
    unitLoc:'PORT NEILL AMBULANCE STATION',
    remarks:'39 WEEKS PREGNANT - 3RD BABY - PREVIOUS BIRTHS FAST\nCONTRACTIONS EVERY 2 MIN\nBIRTH BOOKED AT PORT LINCOLN HOSPITAL\nCLINICAL SUPPORT REQUESTED\n+3 PARTNER: WATERS HAVE BROKEN - HE SAYS THEY LOOK A BIT GREEN',
    expected:'Birth on scene; baby needs resuscitation. Then CLEVE HOSPITAL (closest ED) or PORT LINCOLN HOSPITAL, depending on the ending, as the EOC Clinician and MedSTAR Kids advise (scenario)' },
  // Postpartum haemorrhage (6 Dec 2026): Megan, 34, 38 weeks, fourth baby, quick birth at home in Streaky Bay with the
  // crew there, then a PPH 20 minutes later (walk-through endings A, B, C). 1510, SB81.
  { id:'pph', label:'Postpartum haemorrhage: Megan, 34 (Streaky Bay, 1510)', scenario:'/modules/pph-ao/',
    priority:'1', startTime:'15:10', typeName:'Labour / imminent birth', town:'Streaky Bay', street:'HOUSE - TOWNSHIP',
    note:'34F 38 WEEKS - 4TH BABY - STRONG LABOUR', patient:'ARDLEY, MEGAN', age:'34Y', weight:'', caller:'PARTNER (RHYS)',
    unitLoc:'STREAKY BAY AMBULANCE STATION',
    remarks:'38 WEEKS PREGNANT - 4TH BABY - LAST BIRTH UNDER 2 HOURS\nCONTRACTIONS EVERY 2 MIN\nBIRTH BOOKED AT PORT LINCOLN HOSPITAL\n+3 PARTNER: WATERS BROKE AT 1500 - CLEAR - FRONT DOOR OPEN',
    expected:'Birth on scene, then a PPH: STREAKY BAY HOSPITAL (about 5 minutes), early notification, as the EOC Clinician advises (scenario)' }
];

/* Links from the scenario customiser (Supabase public.scenarios) for the jobs that have no custom() of their own.
   The job's own text is reused: the patient's first name and age, the person with them (WIFE, HUSBAND or PARTNER and
   their name), the town, the station, the page time and the hospital are swapped in, and the live remark times are
   scaled to the customised drive time. This mapping is DSY-written. */
(function () {
  const U = x => String(x || '').trim().toUpperCase();
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const link = (id, slug, defaults, hospital) => {
    const j = window.MDT_JOBS.find(x => x.id === id); if (!j || j.custom) return;
    j.customSlug = slug; j.customDefaults = defaults;
    j.custom = v => {
      const d = defaults, swap = (s, from, to) => from && to && from !== to ? s.replace(new RegExp('\\b' + esc(from) + '\\b', 'g'), to) : s;
      let text = [j.caller, j.remarks];
      if (d.partner) text = text.map(s => swap(s, U(d.partner), U(v.partner)));
      if (d.partner_name) text = text.map(s => swap(s, U(d.partner_name), U(v.partner_name)));
      const drive = +v.response || +d.response, base = +d.response;
      let last = 0;
      const remarks = text[1].split('\n').map(line => line.replace(/^\+(\d+)/, (_, m) => {
        last = Math.max(last + 1, Math.round(+m * (base ? drive / base : 1))); return '+' + last;
      })).join('\n');
      const first = U(v.patient) || U(d.patient), age = +v.age || +d.age, station = String(v.station || '').trim();
      const out = { patient: j.patient.split(',')[0] + ', ' + first, age: age + 'Y', caller: text[0], remarks,
        note: j.note.replace(/^\d+/, age), town: String(v.town || '').trim() || j.town,
        expected: hospital(v) + ', about ' + (+v.transport || +d.transport) + ' minutes (customised scenario)' };
      if (v.dispatch) out.startTime = v.dispatch;
      if (station) { out.station = station; out.unitLoc = U(station) + ' AMBULANCE STATION'; }
      else if (String(v.town || '').trim()) out.unitLoc = U(v.town) + ' AMBULANCE STATION';
      return out;
    };
  };
  const town = (key, d) => v => U(v[key] || d) + ' HOSPITAL';
  link('asthma', 'asthma-ao', { patient:'Karen', age:'45', partner:'husband', response:'12', transport:'30', dispatch:'02:15' },
    v => String(v.hospital || '').trim() || 'Cummins Hospital');
  link('stroke', 'stroke-ao', { patient:'Frank', age:'78', partner:'wife', partner_name:'Margaret', town:'Coffin Bay', station:'Coffin Bay', sts:'Port Lincoln', transport:'35' },
    v => U(v.sts || 'Port Lincoln') + ' HOSPITAL (STS)');
  link('hypo', 'hypoglycaemia-ao', { patient:'Ron', age:'67', partner:'wife', partner_name:'Lyn', town:'Cummins', station:'Cummins', hospital_town:'Cummins', response:'10', transport:'10', dispatch:'17:15' },
    town('hospital_town', 'Cummins'));
  link('sepsis', 'sepsis-ao', { patient:'Robert', age:'71', partner:'wife', partner_name:'Jean', town:'Tumby Bay', station:'Tumby Bay', hospital_town:'Tumby Bay', response:'10', transport:'15', dispatch:'21:15' },
    town('hospital_town', 'Tumby Bay'));
  link('pain', 'pain-ao', { patient:'Gary', age:'58', partner:'wife', partner_name:'Margaret', town:'Cummins', station:'Cummins', response:'10', transport:'30', dispatch:'18:45' },
    v => String(v.hospital || '').trim() || 'Nearest country hospital');
  link('acpo', 'acpo-ao', { patient:'Kevin', age:'72', partner:'wife', partner_name:'Joan', response:'13', transport:'30', dispatch:'02:47' },
    v => String(v.hospital || '').trim() || 'Nearest hospital');
  link('headache', 'headache-ao', { patient:'Ian', age:'62', partner:'wife', partner_name:'Sandra', town:'Coffin Bay', station:'Coffin Bay', hospital_town:'Port Lincoln', response:'8', transport:'35', dispatch:'14:23' },
    town('hospital_town', 'Port Lincoln'));
  link('nausea', 'nausea-ao', { patient:'Helen', age:'62', partner:'husband', partner_name:'David', town:'Cummins', station:'Cummins', response:'8', transport:'7', dispatch:'20:35' },
    v => U(v.hospital || 'Cummins Hospital'));
  link('falls', 'falls-ao', { patient:'Mavis', age:'81', town:'Cummins', station:'Cummins', hospital_town:'Cummins', response:'8', transport:'5', dispatch:'06:30' },
    town('hospital_town', 'Cummins'));
  link('dementia', 'dementia-ao', { patient:'Jo-Anne', age:'84', partner:'husband', partner_name:'Ray', town:'Cummins', station:'Cummins', hospital_town:'Cummins', response:'12', transport:'15', dispatch:'18:40' },
    town('hospital_town', 'Cummins'));
  link('seizures', 'seizures-ao', { patient:'Josh', age:'27', partner_name:'Ellie', town:'Cleve', station:'Cleve', hospital_town:'Cleve', response:'13', transport:'20', dispatch:'21:40' },
    v => U(v.hospital_town || 'Cleve') + ' HOSPITAL: the closest ED, early notification');
  link('refusal', 'refusal-ao', { patient:'Sam', age:'38', partner_name:'Kirsty', town:'Tumby Bay', station:'Tumby Bay', response:'7', transport:'5', dispatch:'09:48' },
    v => 'Not transported: valid refusal against advice (scenario). Clear from scene (hold MOBILE 2 s); ' + U(v.hospital || 'Tumby Bay Hospital') + ' if he changes his mind');
  link('amputation', 'amputation-ao', { patient:'Tom', age:'46', partner:'wife', partner_name:'Kate', town:'Kimba', station:'Kimba', hospital_town:'Kimba', response:'15', transport:'20', dispatch:'15:30' },
    v => U(v.hospital_town || 'Kimba') + ' HOSPITAL, as the EOC Clinician advised');
  link('pregnancy', 'pregnancy-birth-ao', { patient:'Emma', age:'29', partner:'partner', partner_name:'Ben', town:'Elliston', station:'Elliston', hospital_town:'Port Lincoln', response:'15', transport:'120', dispatch:'03:55' },
    v => 'Birth on scene; then ' + U(v.hospital_town || 'Port Lincoln') + ' HOSPITAL (booked) as the EOC Clinician advises');
  link('newborn', 'newborn-care-ao', { patient:'Lucy', age:'31', partner:'partner', partner_name:'Mark', town:'Arno Bay', station:'Port Neill', hospital_town:'Cleve', response:'15', transport:'35', dispatch:'21:40' },
    v => 'Birth on scene; then ' + U(v.hospital_town || 'Cleve') + ' HOSPITAL (closest ED) if unstable, as the EOC Clinician advises');
  link('pph', 'pph-ao', { patient:'Megan', age:'34', partner:'partner', partner_name:'Rhys', town:'Streaky Bay', station:'Streaky Bay', hospital_town:'Streaky Bay', response:'6', transport:'5', dispatch:'15:10' },
    v => 'Birth on scene, then a PPH: ' + U(v.hospital_town || 'Streaky Bay') + ' HOSPITAL, early notification, as the EOC Clinician advises');
  link('burns', 'burns-ao', { patient:'Daniel', age:'42', town:'Port Neill', station:'Port Neill', hospital_town:'Tumby Bay', response:'12', transport:'25', dispatch:'18:45' },
    v => U(v.hospital_town || 'Tumby Bay') + ' HOSPITAL: airway watch; paramedic crew meets you on the way');
  link('cardiac-arrest-paeds', 'cardiac-arrest-paeds-ao', { patient:'Archie', age:'2', partner_name:'Jess', town:'Cummins', station:'Cummins', hospital_town:'Cummins', response:'5', transport:'3', dispatch:'15:12' },
    v => U(v.hospital_town || 'Cummins') + ' HOSPITAL: transport and notify; under CPR if no signs of life');
  link('not-starting-cpr', 'not-starting-cpr-ao', { patient:'Keith', age:'79', partner:'wife', partner_name:'Joan', town:'Wudinna', station:'Wudinna', response:'5', dispatch:'06:59' },
    v => 'Depends on the ending: no transport; SAPOL attend (' + U(v.town || 'Wudinna') + ')');
  link('cardiac-arrest', 'cardiac-arrest-ao', { patient:'Ross', age:'66', partner:'wife', partner_name:'Carol', town:'Streaky Bay', station:'Streaky Bay', hospital_town:'Streaky Bay', response:'8', transport:'5', dispatch:'14:11' },
    v => 'Depends on the ending: A, clinical support arrives; B, resuscitation ceased on EOC Clinician advice; C, ' + U(v.hospital_town || 'Streaky Bay') + ' HOSPITAL with a second crew');
  link('overdose', 'overdose-ao', { patient:'Dorothy', age:'74', partner:'husband', partner_name:'Bill', town:'Cowell', station:'Cowell', hospital_town:'Cowell', response:'6', transport:'5', dispatch:'10:40' },
    v => U(v.hospital_town || 'Cowell') + ' HOSPITAL: transport to definitive care, notify');
})();

/* Eyre Peninsula call signs (owner, 11 and 16 Nov 2026): team letters + 81 for jobs between 0800 and 1800, + 181
   between 1800 and 0800. The MDT uses this for library and customised jobs; a station not listed here keeps the
   call sign already on the setup screen. */
window.MDT_TEAMS = { 'TUMBY BAY':'TB', 'CUMMINS':'CU', 'PORT NEILL':'PT', 'COFFIN BAY':'CF', 'CLEVE':'CL', 'COWELL':'CW',
  'KIMBA':'KI', 'LOCK':'LK', 'STREAKY BAY':'SB', 'PORT KENNY':'PK', 'WUDINNA':'WU', 'ELLISTON':'EL' };
window.MDT_CALLSIGN = function (unitLoc, time) {
  const place = String(unitLoc || '').toUpperCase().replace(/\s*AMBULANCE STATION\s*$/, '').trim();
  const t = window.MDT_TEAMS[place]; if (!t) return '';
  const m = String(time || '').match(/^(\d{1,2}):?(\d{2})/), mins = m ? +m[1] * 60 + +m[2] : 12 * 60;
  return t + (mins >= 8 * 60 && mins < 18 * 60 ? '81' : '181');
};
