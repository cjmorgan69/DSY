// Narcotic overdose case night. The slides are built from the live content files, not copied:
//   /microlearning/overdose/content.js  (the intro video and the key points)
//   /modules/overdose-ao/content.js         (Dorothy's walk-through: story, break points, decision tiles, debrief)
// so a correction to the module or the walk-through shows up here too. Both files set window.MODULE, so each is
// saved under its own name straight after it loads. build.js then turns them into slide sections (AO version).
window.DRIVE_SECTIONS = [];
(function () {
  var v = '?v=20261207f';
  document.write('<script src="/microlearning/overdose/content.js' + v + '" charset="utf-8"><\/script>');
  document.write('<script>window.OD_ML = window.MODULE;<\/script>');
  document.write('<script src="/modules/overdose-ao/content.js' + v + '" charset="utf-8"><\/script>');
  document.write('<script>window.OD_WT = window.MODULE;<\/script>');
  document.write('<script src="data/build.js' + v + '" charset="utf-8"><\/script>');
})();
