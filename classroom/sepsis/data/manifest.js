// Sepsis case night. The slides are built from the live content files, not copied:
//   /microlearning/sepsis/content.js  (the intro video and the protocol)
//   /modules/sepsis/content.js  (Robert's walk-through: story, break points, decision tiles, debrief)
// data/build.js holds this deck's settings; /classroom/case-night/auto-build.js turns them into slide sections.
window.DRIVE_SECTIONS = [];
(function () {
  var v = '?v=20261203c';
  document.write('<script src="/microlearning/sepsis/content.js' + v + '" charset="utf-8"><\/script>');
  document.write('<script>window.DECK_ML = window.MODULE;<\/script>');
  document.write('<script src="/modules/sepsis/content.js' + v + '" charset="utf-8"><\/script>');
  document.write('<script>window.DECK_WT = window.MODULE;<\/script>');
  document.write('<script src="data/build.js' + v + '" charset="utf-8"><\/script>');
  document.write('<script src="/classroom/case-night/auto-build.js' + v + '" charset="utf-8"><\/script>');
})();
