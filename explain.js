// Answer explanations: the "WHY?" box under an answer.
//
// The text lives in /explanations/<level>-<subject>.json, one file per level
// and subject so a session only downloads what it needs. Those files are built
// by tools/build-explanations.js. Each question is looked up by a hash of its
// text, so moving questions around in question.js can't mix explanations up.
(function (root) {
  // cyrb53: a small, fast string hash. The build script checks for collisions.
  function hash(str) {
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      a = Math.imul(a ^ ch, 2654435761);
      b = Math.imul(b ^ ch, 1597334677);
    }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
  }

  const files = {};
  function load(level, subject) {
    const name = level + '-' + subject;
    if (!files[name]) {
      files[name] = fetch('/explanations/' + name + '.json')
        .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .catch(() => { delete files[name]; return null; });   // try again next time
    }
    return files[name];
  }

  // Resolves to { text, topics: [{ term, subject, level }] }, or null.
  function find(level, subject, question) {
    return load(level, subject).then(file => {
      const hit = file && file.questions[hash(question)];
      if (!hit) return null;
      return {
        text: hit[0],
        topics: hit.slice(1).map(i => {
          const [term, subj, lv] = file.topics[i];
          return { term, subject: subj, level: lv };
        }),
      };
    });
  }

  function topicUrl(t) {
    return `/LearnTopics-${t.level}/?subject=${encodeURIComponent(t.subject)}&topic=${encodeURIComponent(t.term)}`;
  }
  function searchUrl(question) {
    const cut = question.indexOf('W) ');
    const stem = (cut > 0 ? question.slice(0, cut) : question).trim();
    return 'https://www.google.com/search?q=' + encodeURIComponent(stem.slice(0, 250));
  }
  function reportUrl(level, subject, question, answer) {
    const body = `**Level:** ${level === 'MS' ? 'Middle School' : 'High School'}\n**Subject:** ${subject}\n\n` +
      `**Question:** ${question}\n\n**Listed answer:** ${answer}\n\n**What looks wrong:** `;
    return 'https://github.com/NihalSahni/nihalsahni.github.io/issues/new?labels=incorrect-question&title=' +
      encodeURIComponent('[QUESTION] ' + question.slice(0, 70)) + '&body=' + encodeURIComponent(body);
  }

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function link(cls, text, href) {
    const a = el('a', cls, text);
    a.href = href;
    a.target = '_blank';     // a new tab, so the practice session isn't lost
    a.rel = 'noopener';
    return a;
  }

  // Returns an element straight away and fills it in once the file has loaded.
  function box({ level, subject, question, answer, open }) {
    const wrap = el('div', 'why');
    find(level, subject, question).then(info => {
      if (info) {
        const d = el('details', 'why-box');
        d.open = !!open;
        d.appendChild(el('summary', 'why-title', 'WHY?'));
        d.appendChild(el('p', 'why-text', info.text));
        if (info.topics.length) {
          const row = el('div', 'why-topics');
          row.appendChild(el('span', 'why-label', 'STUDY THIS:'));
          info.topics.forEach(t => row.appendChild(link('why-topic',
            t.term.replace(/ \((Detailed )?Basic\)$/, '') + (t.level !== level ? ' (high school)' : ''), topicUrl(t))));
          d.appendChild(row);
        }
        wrap.appendChild(d);
      }
      const foot = el('div', 'why-foot');
      if (!info) foot.appendChild(link('why-link', 'LOOK IT UP', searchUrl(question)));
      foot.appendChild(link('why-link', 'REPORT A MISTAKE', reportUrl(level, subject, question, answer)));
      (wrap.querySelector('details') || wrap).appendChild(foot);
    });
    return wrap;
  }

  const api = { hash, load, find, box, topicUrl, searchUrl, reportUrl };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SBExplain = api;
})(typeof window !== 'undefined' ? window : globalThis);
