/* The modules on the microlearning landing pages, by audience, in display order. Each name is a folder under
   /microlearning/ with a content.js. Add a name here when you create a module.
   ao: /microlearning/ao/   paramedic: /microlearning/paramedic/   rn: /microlearning/rn/ (navy theme)   leaders: /microlearning/leaders/ (Team Leaders, leader sign-in) */
window.MODULE_LISTS = {
  ao: ["stroke", "envenomation", "hypoglycaemia", "chest-pain", "anaphylaxis", "asthma", "sepsis", "falls", "pain", "acpo", "headache", "nausea", "burns", "mva-baseline", "spinal", "dementia", "refusal", "seizures", "amputation", "overdose", "cardiac-arrest", "cardiac-arrest-paeds", "not-starting-cpr", "pregnancy-birth", "newborn-care", "pph", "bushfire"],
  paramedic: ["stroke-p", "dehydration-p", "acpo-p", "tbi", "crush", "faint-or-fit", "asthma-copd", "severe-asthma", "motorcycle-trauma"],
  rn: ["sepsis-nursing", "asthma-copd-ed"],
  leaders: ["leaders-dashboard", "leaders-people", "leaders-gaps", "leaders-training-nights", "leaders-relief", "leaders-team-page"]
};
window.MODULE_LIST = window.MODULE_LISTS.ao;
/* Headings on a group page: these modules show first under the heading, the rest of the group's list after them. */
window.MODULE_SECTIONS = {
  paramedic: [{ title: "Paramedic First Response", text: "Refreshers for regional paramedics on a first response job: the key interventions and treatments in your guidelines, the EOC Clinician for advice, and how you can help the crew and the local hospital. Each topic has a module and a practice walk-through (linked at the end of the module).", modules: ["stroke-p", "dehydration-p", "acpo-p", "severe-asthma", "motorcycle-trauma"],
    links: [{ label: "Walk-through only (no module yet): Anaphylaxis, Leah, 43", href: "/modules/anaphylaxis-p/" }] }]
};
