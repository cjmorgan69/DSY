// Nausea and vomiting case night. The slides are built from the live content files, not copied:
//   /microlearning/nausea/content.js  (the intro video and the protocol)
//   /modules/nausea-vomiting/content.js  (Helen's walk-through: story, break points, decision tiles, debrief)
// data/build.js holds this deck's settings; /classroom/case-night/auto-build.js turns them into slide sections.
window.DRIVE_SECTIONS = [];
(function () {
  var v = '?v=20261203h';
  document.write('<script src="/microlearning/nausea/content.js' + v + '" charset="utf-8"><\/script>');
  document.write('<script>window.DECK_ML = window.MODULE;<\/script>');
  document.write('<script src="/modules/nausea-vomiting/content.js' + v + '" charset="utf-8"><\/script>');
  document.write('<script>window.DECK_WT = window.MODULE;<\/script>');
  document.write('<script src="data/build.js' + v + '" charset="utf-8"><\/script>');
  document.write('<script src="/classroom/case-night/auto-build.js' + v + '" charset="utf-8"><\/script>');
})();
