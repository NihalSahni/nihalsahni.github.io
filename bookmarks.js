// ── Bookmarks ────────────────────────────────────────────────────────────────
// Saved questions, flashcards and study topics, kept in this browser.
// Each bookmark: { id, type, level, subject, front, back, extra, savedAt }
//   type:  'question' | 'flashcard' | 'topic'
//   front: the question / term,  back: the answer / definition
// The Saved page (/Saved/) lists them.
(function () {
  var KEY = 'sb_bookmarks';

  // Browse can draw thousands of save buttons at once, so remember the saved
  // ids instead of re-reading storage for every one.
  var idSet = null;

  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function save(list) {
    idSet = null;
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }
  function idFor(item) {
    return item.type + '|' + (item.level || '') + '|' + item.front;
  }

  function has(item) {
    if (!idSet) idSet = new Set(load().map(function (b) { return b.id; }));
    return idSet.has(idFor(item));
  }
  // Another tab changed the list.
  window.addEventListener('storage', function (e) { if (e.key === KEY) idSet = null; });

  // Adds the item if it isn't saved, removes it if it is. Returns the new state.
  function toggle(item) {
    var id = idFor(item);
    var list = load();
    var i = list.findIndex(function (b) { return b.id === id; });
    if (i >= 0) { list.splice(i, 1); save(list); return false; }
    list.push({
      id: id, type: item.type, level: item.level || '', subject: item.subject || '',
      front: String(item.front), back: item.back == null ? '' : String(item.back),
      extra: item.extra || '', savedAt: Date.now()
    });
    save(list);
    return true;
  }

  function remove(id) {
    save(load().filter(function (b) { return b.id !== id; }));
  }

  function paint(btn, saved) {
    btn.textContent = saved ? '★ SAVED' : '☆ SAVE';
    btn.classList.toggle('saved', saved);
    btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    btn.title = saved ? 'Remove from your saved list' : 'Save to view later on the Saved page';
  }

  // A ready-made save button for one item. Clicks don't reach the parent
  // (so it won't also flip a card or open a question).
  function button(item) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bm-btn';
    paint(btn, has(item));
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      paint(btn, toggle(item));
    });
    return btn;
  }

  // Point an existing button at a (new) item, e.g. when the flashcard changes.
  function bind(btn, item) {
    btn._bmItem = item;
    paint(btn, item ? has(item) : false);
    btn.disabled = !item;
    if (!btn._bmBound) {
      btn._bmBound = true;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (btn._bmItem) paint(btn, toggle(btn._bmItem));
      });
    }
  }

  window.SBBookmarks = { all: load, has: has, toggle: toggle, remove: remove, button: button, bind: bind };
})();
