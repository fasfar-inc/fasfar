/* Language Solo — language app based on the English Solo / Fassa method. No build step, no account. */
(function () {
  'use strict';

  var LANGS = window.SOLO_LANGS;
  var C = window.SOLO_CONTENT;
  var I18N = window.SOLO_I18N;
  var COL = {}; LANGS.forEach(function (l, i) { COL[l.code] = i; });
  var CATS = ['pronouns', 'time', 'home', 'food', 'useful', 'greetings'];
  var ROUTINES = [
    { id: 'morning', min: '5–10' },
    { id: 'listen', min: '15–30' },
    { id: 'mirror', min: '5' },
    { id: 'journal', min: '10–15' }
  ];
  var KEY = 'solo.v1';
  var app = document.getElementById('app');

  /* ---------- storage ---------- */
  function defaults() {
    return { nick: '', home: null, target: null, xp: 0, streak: { last: null, count: 0 },
      done: {}, notebook: {}, fassa: {}, routine: {}, journal: {} };
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var d = defaults(), o = JSON.parse(raw); for (var k in o) d[k] = o[k]; return d; }
    } catch (e) {}
    return defaults();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  var S = load();

  /* ---------- helpers ---------- */
  function guessLang() {
    var n = ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').slice(0, 2).toLowerCase();
    return COL[n] !== undefined ? n : 'en';
  }
  function ui() { return S.home || V.uiLang || guessLang(); }
  function t(key, vars) {
    var d = I18N[ui()] || I18N.en;
    var s = d[key] !== undefined ? d[key] : I18N.en[key];
    if (s === undefined) return key;
    if (typeof s === 'string' && vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] !== undefined ? vars[k] : m; });
    return s;
  }
  function lname(code) { return (I18N[ui()] || I18N.en).langNames[code]; }
  function native(code) { for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i]; }
  function pick(row, lang) { return row.split('|')[COL[lang]]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[.,!?¿¡؟،:;'"’]/g, '').replace(/\s+/g, ' ').trim(); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dayNumber() { var d = new Date(); return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5); }
  function bucket(name) { if (!S[name][S.target]) S[name][S.target] = {}; return S[name][S.target]; }
  function tgtAttr(lang) { return 'lang="' + lang + '" dir="' + native(lang).dir + '"'; }

  function streakNow() {
    var last = S.streak.last; if (!last) return 0;
    var y = new Date(); y.setDate(y.getDate() - 1);
    return (last === dayKey() || last === dayKey(y)) ? S.streak.count : 0;
  }
  function markActive() {
    var today = dayKey(); if (S.streak.last === today) return;
    var y = new Date(); y.setDate(y.getDate() - 1);
    S.streak.count = S.streak.last === dayKey(y) ? S.streak.count + 1 : 1;
    S.streak.last = today; save();
  }

  /* ---------- speech ---------- */
  var canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  function speak(text, lang) {
    if (!canSpeak) { toast(t('no_voice')); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text), L = native(lang);
      u.lang = L.speech; u.rate = 0.9;
      var voices = window.speechSynthesis.getVoices() || [];
      var v = voices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(lang) === 0; });
      if (v.length) u.voice = v.filter(function (x) { return x.lang === L.speech; })[0] || v[0];
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function sayBtn(text, lang, big) {
    return '<button class="say' + (big ? ' say-big' : '') + '" data-act="say" data-text="' + esc(text) + '" data-lang="' + lang + '" aria-label="' + esc(t('listen')) + '">' + ICON.speaker + '</button>';
  }

  /* ---------- icons ---------- */
  var ICON = {
    speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-2.5 1.2-4 2.5-5 .2 2 1 3 2 3.5C11 8.5 11.5 5 12 2z" fill="currentColor"/></svg>',
    learn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5C6 5 9 5 12 7c3-2 6-2 9-.5V19c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 7v12.5" stroke="currentColor" stroke-width="1.8"/></svg>',
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    notebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 3v18M12 8h4M12 12h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    words: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18 8.5 6h1L14 18M5.6 14h6.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 10h5M15 14h5M15 18h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    morning: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M7 17a5 5 0 0 1 10 0" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 6v3M5 10l1.5 1.5M19 10l-1.5 1.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    noon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="currentColor"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    evening: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14.5A8 8 0 0 1 9.5 5a8 8 0 1 0 9.5 9.5z" fill="currentColor"/></svg>'
  };

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.hidden = true; }, 1800);
  }

  /* ---------- view state ---------- */
  var V = { name: 'onboard', step: 0, uiLang: null };
  function go(name, extra) {
    V = { name: name };
    if (extra) for (var k in extra) V[k] = extra[k];
    render(); window.scrollTo(0, 0);
  }

  /* ---------- lesson data ---------- */
  function lesson(id) { for (var i = 0; i < C.lessons.length; i++) if (C.lessons[i].id === id) return C.lessons[i]; }
  function rowsFor(id) {
    if (id.indexOf('w:') === 0) return C.words[id.slice(2)].map(function (r) { return { r: r, k: 'w' }; });
    var out = [];
    lesson(id).items.forEach(function (it) {
      out.push({ r: it.x, k: it.ex ? 'w' : 's' });
      if (it.ex) out.push({ r: it.ex, k: 's' });
    });
    return out;
  }
  function makeQuiz(id) {
    var rows = rowsFor(id), n = Math.min(8, rows.length);
    var pool = shuffle(rows.slice()).slice(0, n);
    return pool.map(function (item, i) {
      var tgt = pick(item.r, S.target);
      var toks = tgt.split(/\s+/);
      if (item.k === 's' && i % 3 === 2 && toks.length >= 3 && toks.length <= 8) {
        var sh = shuffle(toks.slice());
        if (sh.join(' ') === toks.join(' ')) sh.reverse();
        return { type: 'build', row: item.r, answer: tgt, bank: sh.map(function (w, j) { return { w: w, id: j }; }), built: [] };
      }
      var t2h = i % 2 === 0;
      var from = t2h ? S.target : S.home, to = t2h ? S.home : S.target;
      var answer = pick(item.r, to), seen = {}, opts = [answer];
      seen[norm(answer)] = 1;
      var same = rows.filter(function (o) { return o.k === item.k && o.r !== item.r; });
      var others = rows.filter(function (o) { return o.k !== item.k; });
      shuffle(same).concat(shuffle(others)).forEach(function (o) {
        var v = pick(o.r, to);
        if (opts.length < 4 && !seen[norm(v)]) { seen[norm(v)] = 1; opts.push(v); }
      });
      return { type: 'mc', row: item.r, prompt: pick(item.r, from), from: from, to: to, answer: answer, options: shuffle(opts) };
    });
  }

  /* ---------- render ---------- */
  function render() {
    var lang = ui();
    document.documentElement.lang = lang;
    document.documentElement.dir = native(lang).dir;
    var html;
    if (!S.nick || !S.home || !S.target) { if (V.name !== 'onboard') V = { name: 'onboard', step: 0 }; }
    switch (V.name) {
      case 'onboard': html = vOnboard(); break;
      case 'lesson': html = vLesson(); break;
      case 'routine': html = shell(vRoutine(), 'routine'); break;
      case 'notebook': html = shell(vNotebook(), 'notebook'); break;
      case 'words': html = shell(vWords(), 'words'); break;
      case 'settings': html = shell(vSettings(), 'settings'); break;
      default: html = shell(vHome(), 'home');
    }
    app.innerHTML = html;
    var f = app.querySelector('[data-autofocus]'); if (f) try { f.focus({ preventScroll: true }); } catch (e) {}
  }

  function topbar() {
    var n = streakNow();
    return '<header class="topbar"><div class="brand"><span class="mark" aria-hidden="true">LS</span><span>Language Solo</span></div>' +
      '<div class="top-stats"><span class="pill pill-flame' + (n ? ' on' : '') + '" title="' + esc(t('streak', { n: n })) + '">' + ICON.flame + '<b>' + n + '</b></span>' +
      '<span class="pill"><b>' + S.xp + '</b> XP</span>' +
      '<button class="pill pill-lang" data-act="tab" data-tab="settings" title="' + esc(t('learning', { lang: lname(S.target) })) + '">' + S.home.toUpperCase() + ' → ' + S.target.toUpperCase() + '</button></div></header>';
  }
  function shell(body, tab) {
    var tabs = [['home', 'learn', 'tab_learn'], ['routine', 'sun', 'tab_routine'], ['notebook', 'notebook', 'tab_notebook'], ['words', 'words', 'tab_words'], ['settings', 'gear', 'tab_settings']];
    return topbar() + '<main class="main">' + body + '</main><nav class="tabbar">' + tabs.map(function (x) {
      return '<button data-act="tab" data-tab="' + x[0] + '" class="' + (tab === x[0] ? 'active' : '') + '"' + (tab === x[0] ? ' aria-current="page"' : '') + '>' + ICON[x[1]] + '<span>' + esc(t(x[2])) + '</span></button>';
    }).join('') + '</nav>';
  }

  /* ----- onboarding ----- */
  function vOnboard() {
    var step = V.step || 0, body = '';
    var dots = '<div class="dots" aria-hidden="true">' + [0, 1, 2].map(function (i) { return '<i class="' + (i <= step ? 'on' : '') + '"></i>'; }).join('') + '</div>';
    if (step === 0) {
      body = '<h1 class="ob-title">' + esc(t('nick_q')) + '</h1>' +
        '<form data-form="nick" class="stack"><label class="sr" for="nick">' + esc(t('nick_ph')) + '</label>' +
        '<input id="nick" class="field field-big" maxlength="24" autocomplete="nickname" placeholder="' + esc(t('nick_ph')) + '" value="' + esc(S.nick || V.nick || '') + '" data-autofocus>' +
        '<p class="hint">' + esc(t('nick_hint')) + '</p><button class="btn btn-primary" type="submit">' + esc(t('next')) + '</button></form>';
    } else if (step === 1) {
      body = '<h1 class="ob-title">' + esc(t('speak_q')) + '</h1><p class="hint">' + esc(t('speak_hint')) + '</p>' + langGrid('home', V.home || null) +
        '<div class="row-btns"><button class="btn btn-ghost" data-act="ob-back">' + esc(t('back')) + '</button><button class="btn btn-primary" data-act="ob-home"' + (V.home ? '' : ' disabled') + '>' + esc(t('next')) + '</button></div>';
    } else {
      body = '<h1 class="ob-title">' + esc(t('learn_q')) + '</h1>' + langGrid('target', V.target || null, V.home) +
        '<div class="row-btns"><button class="btn btn-ghost" data-act="ob-back">' + esc(t('back')) + '</button><button class="btn btn-primary" data-act="ob-finish"' + (V.target ? '' : ' disabled') + '>' + esc(t('lets_go')) + '</button></div>';
    }
    return '<div class="onboard"><div class="ob-hero"><div class="brand brand-lg"><span class="mark" aria-hidden="true">LS</span><span>Language Solo</span></div>' +
      '<p class="ob-tag">' + esc(t('tagline')) + '</p>' + dayStrip() + '</div><div class="ob-card">' + dots + body + '</div></div>';
  }
  function dayStrip() {
    return '<div class="daystrip" aria-hidden="true"><span>' + ICON.morning + '<em>' + esc(t('tag_past')) + '</em></span><span>' + ICON.noon + '<em>' + esc(t('tag_present')) + '</em></span><span>' + ICON.evening + '<em>' + esc(t('tag_future')) + '</em></span></div>';
  }
  function langGrid(kind, selected, exclude) {
    return '<div class="lang-grid" role="radiogroup">' + LANGS.map(function (l) {
      if (l.code === exclude) return '';
      var on = selected === l.code;
      return '<button role="radio" aria-checked="' + on + '" class="lang' + (on ? ' on' : '') + '" data-act="pick-' + kind + '" data-code="' + l.code + '">' +
        '<span class="code">' + l.code.toUpperCase() + '</span><span class="nat" lang="' + l.code + '" dir="' + l.dir + '">' + esc(l.native) + '</span>' +
        (l.code !== ui() ? '<span class="loc">' + esc(lname(l.code)) + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }

  /* ----- home ----- */
  function vHome() {
    var done = bucket('done'), doneCount = C.lessons.filter(function (l) { return done[l.id] !== undefined; }).length;
    var nextId = (C.lessons.filter(function (l) { return done[l.id] === undefined; })[0] || {}).id;
    var verbs = lesson('verbs').items, verb = verbs[dayNumber() % verbs.length];
    var f = bucket('fassa')[dayKey()] || {};
    var slots = [['p', 'morning', 'morning_past'], ['n', 'noon', 'noon_present'], ['f', 'evening', 'evening_future']];
    var vt = pick(verb.x, S.target);

    var h = '<section class="hello"><h1>' + esc(t('hi', { name: S.nick })) + '</h1><p>' + esc(t('learning', { lang: lname(S.target) })) + ' · ' + esc(t('lessons_n', { a: doneCount, b: C.lessons.length })) + '</p>' +
      '<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="' + C.lessons.length + '" aria-valuenow="' + doneCount + '"><i style="width:' + (doneCount / C.lessons.length * 100) + '%"></i></div></section>';

    h += '<section class="card fassa"><div class="card-head"><div><p class="eyebrow">' + esc(t('fassa_title')) + '</p><h2>' + esc(t('fassa_intro')) + '</h2></div></div>' +
      '<div class="verb"><span class="verb-label">' + esc(t('verb_today')) + '</span><div class="verb-row"><strong ' + tgtAttr(S.target) + '>' + esc(vt) + '</strong>' + sayBtn(vt, S.target) + '</div><span class="verb-tr">' + esc(pick(verb.x, S.home)) + '</span></div>' +
      '<ol class="slots">' + slots.map(function (s) {
        return '<li class="slot slot-' + s[1] + '"><label for="fassa-' + s[0] + '">' + ICON[s[1]] + '<span>' + esc(t(s[2])) + '</span></label>' +
          '<input id="fassa-' + s[0] + '" class="field" ' + tgtAttr(S.target) + ' data-field="fassa" data-slot="' + s[0] + '" value="' + esc(f[s[0]] || '') + '" placeholder="' + esc(t('your_sentence', { lang: lname(S.target) })) + '"></li>';
      }).join('') + '</ol></section>';

    h += '<section><h2 class="sec-title">' + esc(t('ch1')) + '</h2><ol class="lessons">' + C.lessons.map(function (l, i) {
      var best = done[l.id], isNext = l.id === nextId;
      return '<li><button class="lesson-row' + (isNext ? ' next' : '') + (best !== undefined ? ' done' : '') + '" data-act="open-lesson" data-id="' + l.id + '">' +
        '<span class="num">' + (best !== undefined ? ICON.check : (i + 1)) + '</span><span class="lr-text"><b>' + esc(t('L_' + l.id + '_t')) + '</b><small>' + esc(t('L_' + l.id + '_d')) + '</small></span>' +
        '<span class="lr-meta">' + (best !== undefined ? esc(t('best', { n: best })) : esc(t('cards', { n: l.items.length }))) + '</span></button></li>';
    }).join('') + '</ol></section>';

    h += '<section><h2 class="sec-title">' + esc(t('ch2')) + '</h2><button class="card card-link" data-act="tab" data-tab="routine"><span>' + ICON.sun + '</span><span class="lr-text"><b>' + esc(t('r_title')) + '</b><small>' + esc(t('ch2_d')) + '</small></span></button></section>';
    h += '<p class="mindset">“' + esc(t('mindset')) + '”</p>';
    return h;
  }

  /* ----- lesson ----- */
  function vLesson() {
    var id = V.id, isWords = id.indexOf('w:') === 0;
    var title = isWords ? t('cat_' + id.slice(2)) : t('L_' + id + '_t');
    var head = '<header class="lesson-top"><button class="icon-btn" data-act="' + (isWords ? 'tab' : 'tab') + '" data-tab="' + (isWords ? 'words' : 'home') + '" aria-label="' + esc(t('back')) + '">' + ICON.back + '</button><h1>' + esc(title) + '</h1></header>';
    if (V.phase === 'quiz') return head + '<main class="main">' + vQuiz() + '</main>';
    if (V.phase === 'result') return head + '<main class="main">' + vResult() + '</main>';

    var body = '';
    if (!isWords) body += '<p class="tip">' + esc(t('L_' + id + '_tip')) + '</p>';
    body += '<div class="study-tools"><span class="muted">' + esc(t('cards', { n: isWords ? C.words[id.slice(2)].length : lesson(id).items.length })) + '</span><button class="btn btn-small btn-ghost" data-act="toggle-tr">' + esc(t(V.hideTr ? 'show_tr' : 'hide_tr')) + '</button></div>';
    var items = isWords ? C.words[id.slice(2)].map(function (r) { return { x: r }; }) : lesson(id).items;
    var lastG = null, list = '';
    items.forEach(function (it) {
      if (it.g && it.g !== lastG) { list += '<li class="group"><span class="tag tag-' + it.g + '">' + esc(t(it.g)) + '</span></li>'; lastG = it.g; }
      var tx = pick(it.x, S.target);
      list += '<li class="study' + (it.who ? ' who-' + it.who : '') + '">' + (it.who ? '<span class="who">' + it.who + '</span>' : '') +
        '<div class="study-main"><p class="tx" ' + tgtAttr(S.target) + '>' + esc(tx) + '</p>' +
        (V.hideTr ? '' : '<p class="tr" ' + tgtAttr(S.home) + '>' + esc(pick(it.x, S.home)) + '</p>') +
        (it.ex ? '<p class="ex"><span ' + tgtAttr(S.target) + '>' + esc(pick(it.ex, S.target)) + '</span>' + sayBtn(pick(it.ex, S.target), S.target) + (V.hideTr ? '' : '<span class="tr" ' + tgtAttr(S.home) + '>' + esc(pick(it.ex, S.home)) + '</span>') + '</p>' : '') +
        '</div>' + sayBtn(tx, S.target) + '</li>';
    });
    body += '<ul class="study-list">' + list + '</ul>';
    body += '<div class="sticky-cta"><button class="btn btn-primary btn-wide" data-act="start-quiz">' + esc(t('start_quiz')) + '</button></div>';
    return head + '<main class="main">' + body + '</main>';
  }

  function vQuiz() {
    var q = V.quiz[V.qi], total = V.quiz.length;
    var h = '<div class="qprogress"><span>' + esc(t('quiz_progress', { a: V.qi + 1, b: total })) + '</span><div class="meter"><i style="width:' + (V.qi / total * 100) + '%"></i></div></div>';
    if (q.type === 'mc') {
      h += '<p class="q-ask">' + esc(q.from === S.target ? t('q_pick_tr') : t('q_pick_target', { lang: lname(S.target) })) + '</p>' +
        '<div class="q-prompt"><p ' + tgtAttr(q.from) + '>' + esc(q.prompt) + '</p>' + (q.from === S.target ? sayBtn(q.prompt, S.target, true) : '') + '</div>' +
        '<div class="options">' + q.options.map(function (o, i) {
          var cls = '';
          if (V.answered) { if (o === q.answer) cls = ' right'; else if (i === V.picked) cls = ' wrong'; }
          return '<button class="opt' + cls + '" data-act="pick-opt" data-i="' + i + '" ' + tgtAttr(q.to) + (V.answered ? ' disabled' : '') + '>' + esc(o) + '</button>';
        }).join('') + '</div>';
    } else {
      var used = {}; q.built.forEach(function (id) { used[id] = 1; });
      h += '<p class="q-ask">' + esc(t('q_build')) + '</p><div class="q-prompt"><p ' + tgtAttr(S.home) + '>' + esc(pick(q.row, S.home)) + '</p></div>' +
        '<div class="build-line" ' + tgtAttr(S.target) + '>' + (q.built.length ? q.built.map(function (id) {
          return '<button class="chip chip-in" data-act="unbuild" data-id="' + id + '"' + (V.answered ? ' disabled' : '') + '>' + esc(q.bank[id].w) + '</button>';
        }).join('') : '<span class="muted">' + esc(t('q_tap_hint')) + '</span>') + '</div>' +
        '<div class="bank" ' + tgtAttr(S.target) + '>' + q.bank.map(function (b) {
          return '<button class="chip' + (used[b.id] ? ' used' : '') + '" data-act="build" data-id="' + b.id + '"' + (used[b.id] || V.answered ? ' disabled' : '') + '>' + esc(b.w) + '</button>';
        }).join('') + '</div>';
      if (!V.answered) h += '<button class="btn btn-primary btn-wide" data-act="check-build"' + (q.built.length ? '' : ' disabled') + '>' + esc(t('check')) + '</button>';
    }
    if (V.answered) {
      var answerText = q.type === 'mc' ? q.answer : q.answer;
      var answerLang = q.type === 'mc' ? q.to : S.target;
      h += '<div class="feedback ' + (V.ok ? 'ok' : 'ko') + '" role="status"><p class="fb-title">' + esc(V.ok ? t('correct') : t('wrong')) + '</p>' +
        (V.ok ? '' : '<p ' + tgtAttr(answerLang) + '>' + esc(answerText) + '</p>') +
        '<div class="fb-row">' + sayBtn(pick(q.row, S.target), S.target) + '<button class="btn btn-primary" data-act="next-q" data-autofocus>' + esc(t('continue')) + '</button></div></div>';
    }
    return h;
  }

  function vResult() {
    var pct = Math.round(V.score / V.quiz.length * 100);
    var isWords = V.id.indexOf('w:') === 0;
    return '<section class="result"><div class="score-ring" style="--p:' + pct + '"><span>' + pct + '%</span></div><h2>' + esc(t('result_title')) + '</h2>' +
      '<p>' + esc(t('result_score', { a: V.score, b: V.quiz.length })) + '</p><p class="xp-gain">+' + (V.score * 10) + ' XP</p>' +
      '<div class="stack"><button class="btn btn-primary" data-act="start-quiz">' + esc(t('retry')) + '</button>' +
      '<button class="btn btn-ghost" data-act="tab" data-tab="' + (isWords ? 'words' : 'home') + '">' + esc(isWords ? t('w_title') : t('back_lessons')) + '</button></div></section>';
  }

  /* ----- routine ----- */
  function vRoutine() {
    var today = dayKey(), done = bucket('routine')[today] || {};
    var q = C.quotes[dayNumber() % C.quotes.length], qt = pick(q, S.target);
    var h = '<section class="page-head"><h1>' + esc(t('r_title')) + '</h1><p>' + esc(t('r_intro')) + '</p></section>';
    h += '<section class="card quote"><p class="eyebrow">' + esc(t('quote_today')) + '</p><blockquote ' + tgtAttr(S.target) + '>' + esc(qt) + '</blockquote><div class="quote-foot"><span class="tr">' + esc(pick(q, S.home)) + '</span>' + sayBtn(qt, S.target) + '</div></section>';
    h += '<ol class="routines">' + ROUTINES.map(function (r) {
      var on = !!done[r.id];
      var steps = t('r_' + r.id + '_steps');
      return '<li class="card routine' + (on ? ' is-done' : '') + '"><div class="routine-head"><div><h2>' + esc(t('r_' + r.id + '_t')) + '</h2><p class="muted">' + esc(t('minutes', { n: r.min })) + ' · ' + esc(t('r_' + r.id + '_goal')) + '</p></div>' +
        '<button class="tick' + (on ? ' on' : '') + '" data-act="routine" data-id="' + r.id + '" aria-pressed="' + on + '" aria-label="' + esc(t('done_today')) + '">' + ICON.check + '</button></div>' +
        '<ul class="steps">' + steps.map(function (s) { return '<li>' + esc(s.replace('{lang}', lname(S.target))) + '</li>'; }).join('') + '</ul>' +
        (r.id === 'journal' ? '<label class="sr" for="journal">' + esc(t('r_journal_t')) + '</label><textarea id="journal" class="field paper" rows="5" data-field="journal" placeholder="' + esc(t('journal_ph')) + '">' + esc(bucket('journal')[today] || '') + '</textarea>' : '') +
        '</li>';
    }).join('') + '</ol>';
    h += '<p class="mindset">“' + esc(t('mindset')) + '”</p>';
    return h;
  }

  /* ----- notebook ----- */
  function notes() {
    if (!S.notebook[S.target]) {
      var ex = [lesson('verbs').items[8].ex, lesson('everyday').items[3].x];
      S.notebook[S.target] = ex.map(function (r, i) { return { id: 'ex' + i, h: pick(r, S.home), t: pick(r, S.target), ex: true }; });
      save();
    }
    return S.notebook[S.target];
  }
  function vNotebook() {
    var list = notes();
    var h = '<section class="page-head"><h1>' + esc(t('nb_title')) + '</h1><p>' + esc(t('nb_intro')) + '</p></section>';
    if (V.review) return h + vReview();
    h += '<ol class="nb-steps">' + t('nb_steps').map(function (s) { return '<li>' + esc(s.replace('{home}', lname(S.home)).replace('{target}', lname(S.target))) + '</li>'; }).join('') + '</ol>';
    h += '<form class="card paper-card stack" data-form="note"><label class="sr" for="nb-h">' + esc(t('nb_home_ph', { lang: lname(S.home) })) + '</label>' +
      '<input id="nb-h" class="field" ' + tgtAttr(S.home) + ' placeholder="' + esc(t('nb_home_ph', { lang: lname(S.home) })) + '" maxlength="200">' +
      '<label class="sr" for="nb-t">' + esc(t('nb_target_ph', { lang: lname(S.target) })) + '</label>' +
      '<input id="nb-t" class="field" ' + tgtAttr(S.target) + ' placeholder="' + esc(t('nb_target_ph', { lang: lname(S.target) })) + '" maxlength="200">' +
      '<button class="btn btn-primary" type="submit">' + esc(t('nb_add')) + '</button></form>';
    h += '<div class="study-tools"><span class="muted">' + esc(t('nb_count', { n: list.length })) + '</span>' + (list.length ? '<button class="btn btn-small btn-accent" data-act="nb-review">' + ICON.evening + esc(t('nb_review')) + '</button>' : '') + '</div>';
    if (!list.length) h += '<p class="empty">' + esc(t('nb_empty')) + '</p>';
    else h += '<ul class="notes">' + list.map(function (n) {
      return '<li><div class="note-text"><p class="tx" ' + tgtAttr(S.target) + '>' + esc(n.t) + '</p><p class="tr">' + esc(n.h) + (n.ex ? ' <span class="badge">' + esc(t('nb_example')) + '</span>' : '') + '</p></div>' +
        sayBtn(n.t, S.target) + '<button class="icon-btn del" data-act="nb-del" data-id="' + n.id + '" aria-label="' + esc(t('nb_delete')) + '">×</button></li>';
    }).join('') + '</ul>';
    return h;
  }
  function vReview() {
    var r = V.review;
    if (!r.queue.length) return '<section class="card review"><p class="review-done">' + ICON.evening + '<span>' + esc(t('nb_done')) + '</span></p><button class="btn btn-primary" data-act="nb-close">' + esc(t('continue')) + '</button></section>';
    var n = r.queue[0];
    return '<section class="card review paper-card"><p class="muted">' + r.queue.length + '</p><p class="review-h">' + esc(n.h) + '</p>' +
      (r.shown ? '<div class="review-t"><p ' + tgtAttr(S.target) + '>' + esc(n.t) + '</p>' + sayBtn(n.t, S.target, true) + '</div>' +
        '<div class="row-btns"><button class="btn btn-ghost" data-act="nb-again">' + esc(t('nb_again')) + '</button><button class="btn btn-primary" data-act="nb-knew">' + esc(t('nb_knew')) + '</button></div>'
        : '<button class="btn btn-primary btn-wide" data-act="nb-show" data-autofocus>' + esc(t('nb_show')) + '</button>') +
      '<button class="btn btn-small btn-ghost" data-act="nb-close">' + esc(t('back')) + '</button></section>';
  }

  /* ----- words ----- */
  function vWords() {
    var cat = V.cat || 'pronouns', q = norm(V.q || '');
    var h = '<section class="page-head"><h1>' + esc(t('w_title')) + '</h1></section>';
    h += '<label class="sr" for="wsearch">' + esc(t('w_search')) + '</label><input id="wsearch" class="field search" type="search" data-field="wsearch" placeholder="' + esc(t('w_search')) + '" value="' + esc(V.q || '') + '">';
    h += '<div class="chips-row" role="tablist">' + CATS.map(function (c) {
      return '<button role="tab" aria-selected="' + (!q && c === cat) + '" class="cat' + (!q && c === cat ? ' on' : '') + '" data-act="cat" data-cat="' + c + '">' + esc(t('cat_' + c)) + '</button>';
    }).join('') + '</div><div id="wlist">' + wordList(cat, q) + '</div>';
    return h;
  }
  function wordList(cat, q) {
    var rows = q ? CATS.reduce(function (a, c) { return a.concat(C.words[c]); }, []).filter(function (r) { return norm(pick(r, S.target)).indexOf(q) > -1 || norm(pick(r, S.home)).indexOf(q) > -1; }) : C.words[cat];
    var h = rows.length ? '<ul class="wlist">' + rows.map(function (r) {
      var tx = pick(r, S.target);
      return '<li><span class="w-t" ' + tgtAttr(S.target) + '>' + esc(tx) + '</span><span class="w-h" ' + tgtAttr(S.home) + '>' + esc(pick(r, S.home)) + '</span>' + sayBtn(tx, S.target) + '</li>';
    }).join('') + '</ul>' : '<p class="empty">' + esc(t('w_none')) + '</p>';
    if (!q) h += '<div class="sticky-cta"><button class="btn btn-primary btn-wide" data-act="practice" data-cat="' + cat + '">' + esc(t('w_practice')) + ' · ' + esc(t('words_n', { n: rows.length })) + '</button></div>';
    return h;
  }

  /* ----- settings ----- */
  function opts(sel, exclude) {
    return LANGS.map(function (l) { return '<option value="' + l.code + '"' + (l.code === sel ? ' selected' : '') + (l.code === exclude ? ' disabled' : '') + '>' + esc(l.native) + (l.code !== ui() ? ' · ' + esc(lname(l.code)) : '') + '</option>'; }).join('');
  }
  function vSettings() {
    var h = '<section class="page-head"><h1>' + esc(t('s_title')) + '</h1></section>';
    h += '<form class="card stack" data-form="settings"><label for="s-nick">' + esc(t('s_nick')) + '</label><input id="s-nick" class="field" maxlength="24" value="' + esc(S.nick) + '">' +
      '<label for="s-home">' + esc(t('s_speak')) + '</label><select id="s-home" class="field">' + opts(S.home) + '</select>' +
      '<label for="s-target">' + esc(t('s_learn')) + '</label><select id="s-target" class="field">' + opts(S.target) + '</select>' +
      '<p class="hint err" id="s-err" hidden>' + esc(t('same_lang')) + '</p><button class="btn btn-primary" type="submit">' + esc(t('s_save')) + '</button></form>';
    h += '<section class="card about"><h2>' + esc(t('s_about_t')) + '</h2><p>' + esc(t('s_about')) + '</p></section>';
    h += '<section class="card danger">' + (V.confirmReset
      ? '<p>' + esc(t('s_reset_q')) + '</p><div class="row-btns"><button class="btn btn-ghost" data-act="reset-cancel">' + esc(t('s_cancel')) + '</button><button class="btn btn-danger" data-act="reset-yes">' + esc(t('s_reset_yes')) + '</button></div>'
      : '<button class="btn btn-ghost btn-danger-text" data-act="reset">' + esc(t('s_reset')) + '</button>') + '</section>';
    return h;
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
    var a = b.getAttribute('data-act'), d = b.dataset;
    switch (a) {
      case 'say': speak(d.text, d.lang); break;
      case 'tab': go(d.tab); break;
      case 'ob-back': V.step = Math.max(0, V.step - 1); render(); break;
      case 'pick-home': V.home = d.code; V.uiLang = d.code; if (V.target === d.code) V.target = null; render(); break;
      case 'ob-home': V.step = 2; render(); break;
      case 'pick-target': V.target = d.code; render(); break;
      case 'ob-finish':
        S.nick = V.nick; S.home = V.home; S.target = V.target; save(); go('home'); break;
      case 'open-lesson': go('lesson', { id: d.id, phase: 'study' }); break;
      case 'toggle-tr': V.hideTr = !V.hideTr; render(); break;
      case 'start-quiz': V.phase = 'quiz'; V.quiz = makeQuiz(V.id); V.qi = 0; V.score = 0; V.answered = false; render(); window.scrollTo(0, 0); break;
      case 'pick-opt': {
        var q = V.quiz[V.qi]; V.picked = +d.i; V.answered = true; V.ok = q.options[V.picked] === q.answer;
        if (V.ok) V.score++; render(); break;
      }
      case 'build': V.quiz[V.qi].built.push(+d.id); render(); break;
      case 'unbuild': { var bl = V.quiz[V.qi].built; bl.splice(bl.indexOf(+d.id), 1); render(); break; }
      case 'check-build': {
        var qb = V.quiz[V.qi];
        var got = qb.built.map(function (id) { return qb.bank[id].w; }).join(' ');
        V.answered = true; V.ok = norm(got) === norm(qb.answer); if (V.ok) V.score++; render(); break;
      }
      case 'next-q':
        if (V.qi + 1 < V.quiz.length) { V.qi++; V.answered = false; V.picked = null; render(); }
        else {
          var pct = Math.round(V.score / V.quiz.length * 100);
          if (V.id.indexOf('w:') !== 0) { var dn = bucket('done'); dn[V.id] = Math.max(dn[V.id] || 0, pct); }
          S.xp += V.score * 10; markActive(); save(); V.phase = 'result'; render(); window.scrollTo(0, 0);
        }
        break;
      case 'routine': {
        var rb = bucket('routine'), k = dayKey(); rb[k] = rb[k] || {}; rb[k][d.id] = !rb[k][d.id];
        if (rb[k][d.id]) { markActive(); S.xp += 5; }
        save(); render(); break;
      }
      case 'nb-del': S.notebook[S.target] = notes().filter(function (n) { return n.id !== d.id; }); save(); render(); break;
      case 'nb-review': V.review = { queue: shuffle(notes().slice()).slice(0, 5), shown: false }; render(); break;
      case 'nb-show': V.review.shown = true; render(); break;
      case 'nb-knew': V.review.queue.shift(); V.review.shown = false; if (!V.review.queue.length) { markActive(); S.xp += 5; save(); } render(); break;
      case 'nb-again': V.review.queue.push(V.review.queue.shift()); V.review.shown = false; render(); break;
      case 'nb-close': V.review = null; render(); break;
      case 'cat': V.cat = d.cat; V.q = ''; render(); break;
      case 'practice': go('lesson', { id: 'w:' + d.cat, phase: 'study' }); V.phase = 'quiz'; V.quiz = makeQuiz(V.id); V.qi = 0; V.score = 0; V.answered = false; render(); break;
      case 'reset': V.confirmReset = true; render(); break;
      case 'reset-cancel': V.confirmReset = false; render(); break;
      case 'reset-yes': try { localStorage.removeItem(KEY); } catch (err) {} S = defaults(); V = { name: 'onboard', step: 0 }; render(); break;
    }
  });

  document.addEventListener('submit', function (e) {
    var f = e.target.getAttribute('data-form'); if (!f) return;
    e.preventDefault();
    if (f === 'nick') {
      var v = document.getElementById('nick').value.trim(); if (!v) { document.getElementById('nick').focus(); return; }
      V.nick = v; V.step = 1; V.home = V.home || null; render();
    } else if (f === 'note') {
      var hEl = document.getElementById('nb-h'), tEl = document.getElementById('nb-t');
      var hv = hEl.value.trim(), tv = tEl.value.trim();
      if (!hv || !tv) { (hv ? tEl : hEl).focus(); return; }
      notes().unshift({ id: 'n' + Date.now(), h: hv, t: tv }); markActive(); save(); render();
      var nh = document.getElementById('nb-h'); if (nh) nh.focus();
    } else if (f === 'settings') {
      var nick = document.getElementById('s-nick').value.trim(), home = document.getElementById('s-home').value, target = document.getElementById('s-target').value;
      if (home === target) { document.getElementById('s-err').hidden = false; return; }
      if (nick) S.nick = nick; S.home = home; S.target = target; save(); render(); toast(t('s_saved'));
    }
  });

  var saveTimer;
  document.addEventListener('input', function (e) {
    var el = e.target, f = el.getAttribute('data-field'); if (!f) return;
    if (f === 'wsearch') { V.q = el.value; document.getElementById('wlist').innerHTML = wordList(V.cat || 'pronouns', norm(el.value)); syncCats(!!norm(el.value)); return; }
    if (f === 'fassa') { var fb = bucket('fassa'), k = dayKey(); fb[k] = fb[k] || {}; fb[k][el.dataset.slot] = el.value; }
    if (f === 'journal') bucket('journal')[dayKey()] = el.value;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { if (el.value.trim()) markActive(); save(); }, 500);
  });
  document.addEventListener('change', function (e) {
    if (e.target.getAttribute('data-field') === 'fassa' && e.target.value.trim()) toast(t('saved'));
  });
  function syncCats(searching) {
    app.querySelectorAll('.cat').forEach(function (c) { var on = !searching && c.dataset.cat === (V.cat || 'pronouns'); c.classList.toggle('on', on); c.setAttribute('aria-selected', on); });
  }

  /* ---------- boot ---------- */
  if (S.nick && S.home && S.target) V = { name: 'home' };
  if (canSpeak) { try { window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged = function () {}; } catch (e) {} }
  render();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !window.SOLO_NO_SW) {
    try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) {}
  }
})();
