// ── Question banks ───────────────────────────────────────────────────────────
// question.js is the master list, but the site doesn't load it: it's too big.
// Each level and subject has its own file in /banks/ (made by
// tools/build-banks.js), and a page only downloads the ones it needs.
//
// MSMath, HSBiology and the rest exist from the start as empty objects and are
// filled in place, so code can hold on to them before the questions arrive.
(function (root) {
  const LEVELS = ['MS', 'HS'];
  const SUBJECTS = ['Math', 'Physics', 'Chemistry', 'Biology', 'EarthSpace', 'Energy'];
  const done = {}, loading = {};
  LEVELS.forEach(l => SUBJECTS.forEach(s => { root[l + s] = {}; }));

  const known = (level, subject) => LEVELS.includes(level) && SUBJECTS.includes(subject);

  function one(level, subject) {
    const name = level + subject;
    if (!known(level, subject) || done[name]) return Promise.resolve();
    if (!loading[name]) {
      loading[name] = fetch('/banks/' + level + '-' + subject + '.json')
        .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(data => { Object.assign(root[name], data); done[name] = true; })
        .finally(() => { delete loading[name]; });   // a failure can be retried
    }
    return loading[name];
  }

  function load(level, subjects) {
    return Promise.all([].concat(subjects).map(s => one(level, s)));
  }
  function ready(level, subjects) {
    return [].concat(subjects).every(s => !known(level, s) || done[level + s]);
  }
  // For saved questions (review queue, bookmarks), which may lack a level.
  function loadFor(items) {
    return Promise.all(items.map(i => {
      const subject = i.subjectName || i.subject;
      return Promise.all((LEVELS.includes(i.level) ? [i.level] : LEVELS).map(l => one(l, subject)));
    }));
  }
  // Runs fn once the questions are here, or says why it couldn't.
  function failed() {
    alert("Couldn't load the questions. Check your internet connection and try again.");
  }

  root.SBBank = { load, ready, loadFor, failed };
})(window);
