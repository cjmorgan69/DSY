// Children's cardiac arrest case night. The slides are built from the live content files, not copied:
//   /microlearning/cardiac-arrest-paeds/content.js  (the intro video and the key points)
//   /modules/cardiac-arrest-paeds-ao/content.js         (Archie's walk-through: story, break points, decision tiles, debrief)
// so a correction to the module or the walk-through shows up here too. Both files set window.MODULE, so each is
// saved under its own name straight after it loads. build.js then turns them into slide sections (AO version).
window.DRIVE_SECTIONS = [];
(function () {
  var v = '?v=20261203d';
  document.write('<script src="/microlearning/cardiac-arrest-paeds/content.js' + v + '" charset="utf-8"><\/script>');
  document.write('<script>window.CP_ML = window.MODULE;<\/script>');
  document.write('<script src="/modules/cardiac-arrest-paeds-ao/content.js' + v + '" charset="utf-8"><\/script>');
  document.write('<script>window.CP_WT = window.MODULE;<\/script>');
  document.write('<script src="data/build.js' + v + '" charset="utf-8"><\/script>');
})();
