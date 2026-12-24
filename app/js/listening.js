/* Mô-đun Listening (10 đề KET gốc: Part 1 + Part 4 + Part 5 = 150 câu)
 * Lưu trữ cục bộ Zero-PII tại localStorage['ta1_listening_v1'].
 * Export normalizeAnswer & gradeFillAnswer trên window.TA1Listening để test Node.js.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'ta1_listening_v1';
  var SPEEDS = [0.85, 1, 1.15];

  /* ===== Grading Logic (pure, Node-testable) ===== */
  function normalizeAnswer(raw, kind) {
    var s = String(raw == null ? '' : raw)
      .trim()
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[–—]/g, '-')
      .replace(/½/g, ' 1/2 ')
      .replace(/\s+/g, ' ')
      .replace(/\.+$/, '')
      .trim();

    if (!s) return '';

    if (kind === 'phone') {
      return s.replace(/[\s\-.()]+/g, '');
    }

    if (kind === 'price') {
      var p = s.replace(/[£€$]/g, '').replace(/\s+/g, ' ').trim();
      if (/^\d+(?:\.\d+)?$/.test(p)) {
        var n = parseFloat(p);
        return Number.isFinite(n) ? String(n) : p;
      }
      return p;
    }

    if (kind === 'time') {
      var t = s
        .replace(/:/g, '.')
        .replace(/\s*(?:a\.?\s*m\.?|p\.?\s*m\.?)\s*$/i, '')
        .trim();
      if (/^\d{1,2}\.\d{1,2}$/.test(t)) {
        var parts = t.split('.');
        var hh = String(parseInt(parts[0], 10));
        var mm = parts[1].length === 1 ? parts[1] + '0' : parts[1];
        return mm === '00' ? hh : hh + '.' + mm;
      }
      if (/^0\d$/.test(t)) {
        return String(parseInt(t, 10));
      }
      return t;
    }

    if (kind === 'date') {
      return s
        .replace(/(\d)(st|nd|rd|th)\b/g, '$1')
        .replace(/\s+/g, ' ')
        .trim();
    }

    return s;
  }

  function gradeFillAnswer(userInput, question) {
    var kind = (question && question.kind) || 'text';
    var normalized = normalizeAnswer(userInput, kind);
    if (!normalized) return false;
    var accepted = (question && Array.isArray(question.accepted)) ? question.accepted : [];
    for (var i = 0; i < accepted.length; i++) {
      if (normalizeAnswer(accepted[i], kind) === normalized) {
        return true;
      }
    }
    return false;
  }

  /* ===== Storage ===== */
  function loadProgress() {
    if (typeof localStorage === 'undefined') return {};
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(data) {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) { /* storage disabled or full */ }
  }

  /* ===== Browser State ===== */
  var state = {
    filter: 'all',
    activeTestId: null,
    activePart: 'part1',
    answers: {},
    submitted: false,
    showKeys: true,
    showInlineSheet: false,
    audioError: false,
    speedIdx: 1,
    progress: {}
  };

  function getData() {
    return window.TA1_LISTENING_DATA || { templates: [], tests: [] };
  }

  function getTest(id) {
    var tests = getData().tests;
    for (var i = 0; i < tests.length; i++) {
      if (tests[i].id === id) return tests[i];
    }
    return null;
  }

  function emptyAnswers() {
    return { p1: {}, p4: {}, p5: {} };
  }

  function cloneAnswers(src) {
    var out = emptyAnswers();
    if (!src) return out;
    ['p1', 'p4', 'p5'].forEach(function (k) {
      if (src[k] && typeof src[k] === 'object') {
        Object.keys(src[k]).forEach(function (q) {
          out[k][q] = src[k][q];
        });
      }
    });
    return out;
  }

  function countFilled(test, partKey) {
    var bucket = partKey === 'part1' ? 'p1' : (partKey === 'part4' ? 'p4' : 'p5');
    var qs = test[partKey].questions;
    var ans = state.answers[bucket] || {};
    var n = 0;
    for (var i = 0; i < qs.length; i++) {
      if (String(ans[qs[i].num] || '').trim() !== '') n++;
    }
    return n;
  }

  function scoreTest(test, ans) {
    var s1 = 0, s4 = 0, s5 = 0;
    test.part1.questions.forEach(function (q) {
      if (String((ans.p1 && ans.p1[q.num]) || '').toUpperCase() === q.answer) s1++;
    });
    test.part4.questions.forEach(function (q) {
      if (gradeFillAnswer(ans.p4 && ans.p4[q.num], q)) s4++;
    });
    test.part5.questions.forEach(function (q) {
      if (gradeFillAnswer(ans.p5 && ans.p5[q.num], q)) s5++;
    });
    return { p1: s1, p4: s4, p5: s5, total: s1 + s4 + s5, max: 15 };
  }

  function toTenScale(score, max) {
    return ((score / (max || 15)) * 10).toFixed(1).replace(/\.0$/, '');
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  /* ===== Audio Dock Controller ===== */
  function getDockEls() {
    return {
      dock: document.getElementById('audio-dock'),
      audio: document.getElementById('audio-el'),
      play: document.getElementById('dock-play'),
      icon: document.getElementById('dock-play-icon'),
      back: document.getElementById('dock-back'),
      fwd: document.getElementById('dock-fwd'),
      label: document.getElementById('dock-label'),
      time: document.getElementById('dock-time'),
      seek: document.getElementById('dock-seek'),
      speed: document.getElementById('dock-speed')
    };
  }

  function setPlayIcon(playing) {
    var els = getDockEls();
    if (!els.icon || !els.play) return;
    if (playing) {
      els.icon.innerHTML = '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>';
      els.play.setAttribute('aria-label', 'Tạm dừng bài nghe');
    } else {
      els.icon.innerHTML = '<path d="M8 5.5v13l10.5-6.5z"/>';
      els.play.setAttribute('aria-label', 'Phát bài nghe');
    }
  }

  function hideAudioDock() {
    var els = getDockEls();
    if (els.audio) els.audio.pause();
    if (els.dock) els.dock.hidden = true;
    document.body.classList.remove('has-audio-dock');
    setPlayIcon(false);
  }

  function loadPartAudio(test, partKey) {
    var els = getDockEls();
    if (!els.dock || !els.audio || !window.TA1App) return;
    var part = test[partKey];
    var partLabel = partKey === 'part1' ? 'Part 1 (Q1–5)' : (partKey === 'part4' ? 'Part 4 (Q16–20)' : 'Part 5 (Q21–25)');
    var src = window.TA1App.encodeAssetPath(part.audio);

    state.audioError = false;
    updateAudioErrorBanner();

    els.dock.hidden = false;
    document.body.classList.add('has-audio-dock');
    if (els.label) els.label.textContent = test.title + ' · ' + partLabel;

    if (els.audio.dataset.src !== src) {
      els.audio.pause();
      els.audio.dataset.src = src;
      els.audio.src = src;
      els.audio.playbackRate = SPEEDS[state.speedIdx];
      if (els.seek) els.seek.value = '0';
      if (els.time) els.time.textContent = '00:00 / 00:00';
      setPlayIcon(false);
      els.audio.load();
    }
  }

  function updateAudioErrorBanner() {
    var el = document.getElementById('listening-audio-error');
    if (el) el.hidden = !state.audioError;
  }

  function bindAudioDock() {
    var els = getDockEls();
    if (!els.audio || els.audio.dataset.bound === '1') return;
    els.audio.dataset.bound = '1';

    els.play.addEventListener('click', function () {
      if (els.audio.paused) {
        var p = els.audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () {
            state.audioError = true;
            updateAudioErrorBanner();
            setPlayIcon(false);
          });
        }
      } else {
        els.audio.pause();
      }
    });

    els.back.addEventListener('click', function () {
      els.audio.currentTime = Math.max(0, (els.audio.currentTime || 0) - 5);
    });

    els.fwd.addEventListener('click', function () {
      var dur = Number.isFinite(els.audio.duration) ? els.audio.duration : 0;
      els.audio.currentTime = dur ? Math.min(dur, (els.audio.currentTime || 0) + 5) : (els.audio.currentTime || 0) + 5;
    });

    els.speed.addEventListener('click', function () {
      state.speedIdx = (state.speedIdx + 1) % SPEEDS.length;
      var spd = SPEEDS[state.speedIdx];
      els.audio.playbackRate = spd;
      els.speed.textContent = spd + 'x';
    });

    els.seek.addEventListener('input', function () {
      if (!Number.isFinite(els.audio.duration) || els.audio.duration <= 0) return;
      els.audio.currentTime = (parseFloat(els.seek.value) / 100) * els.audio.duration;
    });

    els.audio.addEventListener('play', function () { setPlayIcon(true); });
    els.audio.addEventListener('pause', function () { setPlayIcon(false); });
    els.audio.addEventListener('ended', function () { setPlayIcon(false); });
    els.audio.addEventListener('loadedmetadata', function () {
      state.audioError = false;
      updateAudioErrorBanner();
      if (els.time) els.time.textContent = formatTime(els.audio.currentTime) + ' / ' + formatTime(els.audio.duration);
    });
    els.audio.addEventListener('timeupdate', function () {
      var dur = els.audio.duration;
      if (Number.isFinite(dur) && dur > 0) {
        if (els.seek) els.seek.value = String((els.audio.currentTime / dur) * 100);
        if (els.time) els.time.textContent = formatTime(els.audio.currentTime) + ' / ' + formatTime(dur);
      }
    });
    els.audio.addEventListener('error', function () {
      state.audioError = true;
      updateAudioErrorBanner();
      setPlayIcon(false);
    });
  }

  /* ===== Shared Templates Accordion (#044) ===== */
  function renderTemplateBoxHtml(defaultOpenFirst) {
    var esc = window.TA1App.escapeHtml;
    var templates = getData().templates;
    var itemsHtml = templates.map(function (tpl, idx) {
      var openCls = defaultOpenFirst && idx === 0 ? ' open' : '';
      var liHtml = tpl.items.map(function (it) {
        return '<li><strong>' + esc(it.label) + ':</strong> ' + esc(it.text) + '</li>';
      }).join('');
      return (
        '<div class="u044-it' + openCls + '">' +
        '<button class="u044-q" type="button" aria-expanded="' + (openCls ? 'true' : 'false') + '">' +
        '<span class="u044-n">' + esc(tpl.num) + '</span>' +
        '<span class="u044-t">' + esc(tpl.title) + '</span>' +
        '<span class="u044-pm" aria-hidden="true"></span>' +
        '</button>' +
        '<div class="u044-body" role="region"><div><div class="u044-a">' +
        '<p>' + esc(tpl.summary) + '</p>' +
        '<ul class="u044-list">' + liHtml + '</ul>' +
        '<p class="u044-sample">' + esc(tpl.sample) + '</p>' +
        '</div></div></div>' +
        '</div>'
      );
    }).join('');

    return (
      '<section class="template-box" aria-label="Mẫu để trả lời và chiến thuật Listening">' +
      '<div class="template-box-head"><span class="template-kicker">Mẫu để trả lời · Listening</span></div>' +
      '<h3>Cách ghi đáp án chuẩn &amp; tránh bẫy KET</h3>' +
      '<div class="ux u044" data-u044>' + itemsHtml + '</div>' +
      '</section>'
    );
  }

  /* ===== Magnetic Button Helper (#002) ===== */
  function renderMagneticBtn(id, label, doneLabel, onSun) {
    var esc = window.TA1App.escapeHtml;
    return (
      '<div class="ux u002' + (onSun ? ' u002--on-sun' : '') + '" data-state="idle" data-u002>' +
      '<div class="u002-mag">' +
      '<button id="' + esc(id) + '" class="u002-btn" type="button">' +
      '<span class="u002-fill" aria-hidden="true"></span>' +
      '<span class="u002-txt"><span>' + esc(label) + '</span><span aria-hidden="true">' + esc(doneLabel) + '</span></span>' +
      '<span class="u002-orb" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>' +
      '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>' +
      '</span>' +
      '</button>' +
      '</div>' +
      '</div>'
    );
  }

  /* ===== Render List View ===== */
  function renderListView() {
    var root = document.getElementById('listening-root');
    if (!root) return;
    hideAudioDock();

    var esc = window.TA1App.escapeHtml;
    var tests = getData().tests;
    var completed = 0;
    var sumTen = 0;
    var nextTest = tests[0];
    var foundNext = false;

    tests.forEach(function (t) {
      var p = state.progress[t.id];
      if (p && typeof p.bestScore === 'number') {
        completed++;
        sumTen += (p.bestScore / (p.total || 15)) * 10;
      } else if (!foundNext) {
        nextTest = t;
        foundNext = true;
      }
    });

    var avgLabel = completed > 0 ? (sumTen / completed).toFixed(1).replace(/\.0$/, '') : '—';
    var filtered = tests.filter(function (t) {
      return state.filter === 'all' || t.group === state.filter;
    });

    var rowsHtml = filtered.map(function (t) {
      var p = state.progress[t.id];
      var hasScore = p && typeof p.bestScore === 'number';
      var scoreText = hasScore
        ? p.bestScore + '/15 (' + toTenScale(p.bestScore, 15) + ' đ)'
        : 'Chưa làm';
      var badge = t.group === 'ket5' ? 'KET 5' : 'Trainer';
      return (
        '<li class="test-row">' +
        '<span class="test-code">' + esc(t.code) + '</span>' +
        '<div class="test-info">' +
        '<button type="button" class="test-title-btn" data-open-test="' + esc(t.id) + '">' + esc(t.title) + '</button>' +
        '<p class="test-sub">' + esc(t.subtitle) + '</p>' +
        '</div>' +
        '<div class="test-meta">' +
        '<span class="tag">' + badge + '</span>' +
        '<span class="score-pill' + (hasScore ? ' is-done' : '') + '">' + esc(scoreText) + '</span>' +
        '<button type="button" class="btn-link-open" data-open-test="' + esc(t.id) + '">' + (hasScore ? 'Làm lại' : 'Làm đề') + '</button>' +
        '</div>' +
        '</li>'
      );
    }).join('');

    var ctaLabel = completed === 0 ? 'Bắt đầu đề 01' : (completed >= tests.length ? 'Ôn lại đề 01' : 'Làm đề ' + nextTest.code);

    root.innerHTML =
      '<div class="section-heading">' +
      '<span class="eyebrow">Giữa kỳ · 10 đề KET gốc</span>' +
      '<h1 class="section-title">Listening</h1>' +
      '<p class="section-deck">Luyện trọn bộ 10 đề từ tài liệu gốc (KET 5 Test 1–4 và KET for Schools Trainer Test 1–6). Mỗi đề gồm Part 1, Part 4 và Part 5 kèm thanh nghe nổi và mẫu cách ghi đáp án.</p>' +
      '</div>' +
      '<div class="sunburst-band">' +
      '<div>' +
      '<div class="sunburst-stats">' +
      '<div class="stat-block"><span class="stat-figure">' + completed + '/10</span><span class="stat-label">Đề đã hoàn thành</span></div>' +
      '<div class="stat-block"><span class="stat-figure">' + avgLabel + '</span><span class="stat-label">Điểm TB (thang 10)</span></div>' +
      '</div>' +
      '<p class="sunburst-note">Tiến độ lưu 100% cục bộ trên trình duyệt — không cần tài khoản.</p>' +
      '</div>' +
      '<div class="sunburst-cta">' +
      renderMagneticBtn('btn-next-test', ctaLabel, 'Đang mở đề', true) +
      '</div>' +
      '</div>' +
      '<div class="filter-row" role="group" aria-label="Lọc bộ đề Listening">' +
      '<button type="button" class="filter-btn" data-filter="all" aria-pressed="' + (state.filter === 'all') + '">Tất cả (10)</button>' +
      '<button type="button" class="filter-btn" data-filter="ket5" aria-pressed="' + (state.filter === 'ket5') + '">KET 5 (4)</button>' +
      '<button type="button" class="filter-btn" data-filter="trainer" aria-pressed="' + (state.filter === 'trainer') + '">KET Trainer (6)</button>' +
      '</div>' +
      '<ul class="test-list">' + rowsHtml + '</ul>' +
      renderTemplateBoxHtml(true);

    root.querySelectorAll('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.filter = btn.dataset.filter;
        renderListView();
      });
    });

    root.querySelectorAll('[data-open-test]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openTest(btn.dataset.openTest);
      });
    });

    var nextBtn = document.getElementById('btn-next-test');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        openTest(nextTest.id);
      });
    }

    root.querySelectorAll('[data-u002]').forEach(window.TA1App.bindMagneticButton);
    root.querySelectorAll('[data-u044]').forEach(window.TA1App.initAccordion);
  }

  /* ===== Render Test Runner View ===== */
  function openTest(testId) {
    var test = getTest(testId);
    if (!test) return;
    state.activeTestId = test.id;
    state.activePart = 'part1';
    var saved = state.progress[test.id];
    if (saved && saved.lastAnswers) {
      state.answers = cloneAnswers(saved.lastAnswers);
      state.submitted = typeof saved.lastScore === 'number';
    } else {
      state.answers = emptyAnswers();
      state.submitted = false;
    }
    state.showKeys = true;
    state.showInlineSheet = false;
    renderRunnerView();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderSheetFigureHtml(test, src, label) {
    var esc = window.TA1App.escapeHtml;
    return (
      '<figure class="sheet-figure">' +
      '<button type="button" class="sheet-btn" data-zoom-src="' + esc(src) + '" data-zoom-cap="' + esc(test.title + ' · ' + label) + '">' +
      '<img src="' + esc(src) + '" alt="' + esc(label) + '" loading="lazy">' +
      '</button>' +
      '<figcaption class="sheet-caption">' +
      '<span>' + esc(label) + '</span>' +
      '<button type="button" class="zoom-btn" data-zoom-src="' + esc(src) + '" data-zoom-cap="' + esc(test.title + ' · ' + label) + '">Phóng to ảnh</button>' +
      '</figcaption>' +
      '</figure>'
    );
  }

  function renderMcqListHtml(questions) {
    var esc = window.TA1App.escapeHtml;
    var showFeedback = state.submitted && state.showKeys;
    return questions.map(function (q) {
      var picked = String(state.answers.p1[q.num] || '').toUpperCase();
      var correct = picked === q.answer;
      var rowCls = 'q-row-mcq' + (showFeedback ? (correct ? ' is-correct' : ' is-wrong') : '');
      var opts = ['A', 'B', 'C'].map(function (letter) {
        var sel = picked === letter;
        var keyCls = showFeedback && !correct && letter === q.answer ? ' is-key' : '';
        return (
          '<label class="mcq-opt' + (sel ? ' is-selected' : '') + keyCls + '">' +
          '<input type="radio" name="p1-q' + q.num + '" value="' + letter + '" data-p1-q="' + q.num + '"' + (sel ? ' checked' : '') + '>' +
          letter +
          '</label>'
        );
      }).join('');
      var fb = '';
      if (showFeedback) {
        fb = correct
          ? '<span class="q-feedback is-ok">Đúng</span>'
          : '<span class="q-feedback is-bad">Đáp án: ' + esc(q.answer) + '</span>';
      }
      return (
        '<li class="' + rowCls + '">' +
        '<div><span class="q-label-num">Câu ' + q.num + '</span>' + (fb ? '<div>' + fb + '</div>' : '') + '</div>' +
        '<div class="mcq-group" role="radiogroup" aria-label="Câu ' + q.num + '">' + opts + '</div>' +
        '</li>'
      );
    }).join('');
  }

  function renderPart1WorkspaceHtml(test) {
    var qs = test.part1.questions;
    var img0 = test.part1.images[0];
    var img1 = test.part1.images[1];
    return (
      '<div class="p1-stack">' +
      '<div class="p1-block">' +
      '<div class="exam-sheets">' + renderSheetFigureHtml(test, img0, 'Part 1 — Trang 1 (Ví dụ & Câu 1–2)') + '</div>' +
      '<div class="answer-panel answer-panel--inline">' +
      '<h2 class="answer-panel-title">Chọn đáp án · Câu 1–2</h2>' +
      '<ul class="q-list">' + renderMcqListHtml(qs.slice(0, 2)) + '</ul>' +
      '</div>' +
      '</div>' +
      '<div class="p1-block">' +
      '<div class="exam-sheets">' + renderSheetFigureHtml(test, img1, 'Part 1 — Trang 2 (Câu 3–5)') + '</div>' +
      '<div class="answer-panel answer-panel--inline">' +
      '<h2 class="answer-panel-title">Chọn đáp án · Câu 3–5</h2>' +
      '<ul class="q-list">' + renderMcqListHtml(qs.slice(2)) + '</ul>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function renderFillWorkspaceHtml(test, partKey) {
    var esc = window.TA1App.escapeHtml;
    var showFeedback = state.submitted && state.showKeys;
    var part = test[partKey];
    var bucket = partKey === 'part4' ? 'p4' : 'p5';
    var partTitle = partKey === 'part4' ? 'Part 4 · Câu 16–20' : 'Part 5 · Câu 21–25';
    var sheetLabel = (partKey === 'part4' ? 'Part 4 — ' : 'Part 5 — ') + part.title;

    var fillRows = part.questions.map(function (q) {
      var val = String(state.answers[bucket][q.num] || '');
      var correct = gradeFillAnswer(val, q);
      var rowCls = 'q-row-fill' + (showFeedback ? (correct ? ' is-correct' : ' is-wrong') : '');
      var placeholder = q.kind === 'time' ? 'vd: 7.30' : (q.kind === 'price' ? 'vd: 4.25' : (q.kind === 'phone' ? 'Nhập số điện thoại' : (q.kind === 'spelling' ? 'Nghe đánh vần...' : 'Nhập đáp án...')));
      var fb = '';
      if (showFeedback) {
        fb = correct
          ? '<p class="q-feedback is-ok">Chính xác — đáp án chuẩn: ' + esc(q.display) + '</p>'
          : '<p class="q-feedback is-bad">Chưa đúng — đáp án chuẩn: ' + esc(q.display) + '</p>';
      }
      return (
        '<li class="' + rowCls + '">' +
        '<label class="q-fill-label" for="fill-' + bucket + '-' + q.num + '">' +
        '<span class="q-label-num">Câu ' + q.num + '</span>' +
        '<span>' + esc(q.label) + '</span>' +
        '</label>' +
        '<div class="q-fill-control">' +
        (q.prefix ? '<span class="affix">' + esc(q.prefix) + '</span>' : '') +
        '<input id="fill-' + bucket + '-' + q.num + '" class="fill-input" type="text" autocomplete="off" spellcheck="false" data-fill-bucket="' + bucket + '" data-fill-q="' + q.num + '" value="' + esc(val) + '" placeholder="' + esc(placeholder) + '">' +
        (q.suffix ? '<span class="affix">' + esc(q.suffix) + '</span>' : '') +
        '</div>' +
        fb +
        '</li>'
      );
    }).join('');

    return (
      '<div class="exam-grid exam-grid--fill' + (state.showInlineSheet ? ' is-sheet-open' : '') + '">' +
      '<div class="exam-sheets exam-sheets--fill">' + renderSheetFigureHtml(test, part.image, sheetLabel) + '</div>' +
      '<div class="answer-panel">' +
      '<h2 class="answer-panel-title">Phiếu trả lời ' + esc(partTitle) + '</h2>' +
      '<div class="mobile-sheet-bar">' +
      '<button type="button" class="zoom-btn mobile-sheet-btn" data-zoom-src="' + esc(part.image) + '" data-zoom-cap="' + esc(test.title + ' · ' + sheetLabel) + '">Phóng to ảnh đề gốc</button>' +
      '<button id="btn-toggle-inline-sheet" type="button" class="zoom-btn mobile-sheet-btn" aria-expanded="' + String(state.showInlineSheet) + '">' + (state.showInlineSheet ? 'Ẩn ảnh đề' : 'Hiện ảnh tại đây') + '</button>' +
      '</div>' +
      '<ul class="q-list">' + fillRows + '</ul>' +
      '</div>' +
      '</div>'
    );
  }

  function updatePartTabCounts(test) {
    ['part1', 'part4', 'part5'].forEach(function (k) {
      var el = document.querySelector('[data-part-count="' + k + '"]');
      if (el) el.textContent = countFilled(test, k) + '/5';
    });
  }

  function renderRunnerView() {
    var root = document.getElementById('listening-root');
    var test = getTest(state.activeTestId);
    if (!root || !test) {
      renderListView();
      return;
    }

    var esc = window.TA1App.escapeHtml;
    var part = test[state.activePart];
    var scoreHtml = '';
    if (state.submitted) {
      var sc = scoreTest(test, state.answers);
      scoreHtml =
        '<div class="score-summary" role="status">' +
        '<div class="score-summary-head">' +
        '<span class="score-big">Kết quả: ' + sc.total + '/15 câu đúng</span>' +
        '<span class="score-ten">Quy đổi: ' + toTenScale(sc.total, 15) + ' / 10 điểm</span>' +
        '</div>' +
        '<div class="score-breakdown">' +
        '<span>Part 1: ' + sc.p1 + '/5</span>' +
        '<span>Part 4: ' + sc.p4 + '/5</span>' +
        '<span>Part 5: ' + sc.p5 + '/5</span>' +
        '</div>' +
        '</div>';
    }

    var noteHtml = part.note ? '<p class="part-note">' + esc(part.note) + '</p>' : '';

    root.innerHTML =
      '<div class="runner-top">' +
      '<button id="btn-back-list" class="back-btn" type="button">← Quay lại 10 đề</button>' +
      '<span class="tag">' + (test.group === 'ket5' ? 'KET 5' : 'KET Trainer') + ' · Đề ' + esc(test.code) + '</span>' +
      '</div>' +
      '<div class="runner-header">' +
      '<h1 class="runner-title">' + esc(test.title) + '</h1>' +
      '<p class="runner-subtitle">' + esc(test.subtitle) + '</p>' +
      '</div>' +
      '<div class="part-tabs" role="tablist" aria-label="Chọn phần bài nghe">' +
      '<button type="button" class="part-tab" role="tab" data-part="part1" aria-selected="' + (state.activePart === 'part1') + '">Part 1 · Q1–5 <span class="part-count" data-part-count="part1">' + countFilled(test, 'part1') + '/5</span></button>' +
      '<button type="button" class="part-tab" role="tab" data-part="part4" aria-selected="' + (state.activePart === 'part4') + '">Part 4 · Q16–20 <span class="part-count" data-part-count="part4">' + countFilled(test, 'part4') + '/5</span></button>' +
      '<button type="button" class="part-tab" role="tab" data-part="part5" aria-selected="' + (state.activePart === 'part5') + '">Part 5 · Q21–25 <span class="part-count" data-part-count="part5">' + countFilled(test, 'part5') + '/5</span></button>' +
      '</div>' +
      '<div id="listening-audio-error" class="audio-error"' + (state.audioError ? '' : ' hidden') + '>' +
      'Không tải được file nghe — hãy chạy <code>.\\serve.ps1</code> và mở <code>http://127.0.0.1:8080/app/</code>.' +
      '</div>' +
      scoreHtml +
      noteHtml +
      (state.activePart === 'part1'
        ? renderPart1WorkspaceHtml(test)
        : renderFillWorkspaceHtml(test, state.activePart)) +
      '<div class="runner-actions">' +
      renderMagneticBtn('btn-submit-test', 'Nộp & Chấm điểm cả đề', 'Đã chấm điểm', false) +
      '<button id="btn-reset-test" class="btn-secondary" type="button">Làm lại đề này</button>' +
      (state.submitted
        ? '<button id="btn-toggle-keys" class="btn-secondary" type="button">' + (state.showKeys ? 'Ẩn đáp án' : 'Hiện đáp án') + '</button>'
        : '') +
      '</div>' +
      renderTemplateBoxHtml(false);

    /* Bind runner events */
    document.getElementById('btn-back-list').addEventListener('click', function () {
      state.activeTestId = null;
      renderListView();
      window.scrollTo({ top: 0, behavior: 'auto' });
    });

    root.querySelectorAll('[data-part]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.activePart === btn.dataset.part) return;
        state.activePart = btn.dataset.part;
        state.showInlineSheet = false;
        renderRunnerView();
      });
    });

    var inlineSheetBtn = document.getElementById('btn-toggle-inline-sheet');
    if (inlineSheetBtn) {
      inlineSheetBtn.addEventListener('click', function () {
        state.showInlineSheet = !state.showInlineSheet;
        var grid = root.querySelector('.exam-grid--fill');
        if (grid) grid.classList.toggle('is-sheet-open', state.showInlineSheet);
        inlineSheetBtn.setAttribute('aria-expanded', String(state.showInlineSheet));
        inlineSheetBtn.textContent = state.showInlineSheet ? 'Ẩn ảnh đề' : 'Hiện ảnh tại đây';
      });
    }

    root.querySelectorAll('[data-zoom-src]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.TA1App.openLightbox(btn.dataset.zoomSrc, btn.dataset.zoomCap, btn);
      });
    });

    root.querySelectorAll('[data-p1-q]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        var qNum = radio.dataset.p1Q;
        state.answers.p1[qNum] = radio.value;
        var grp = radio.closest('.mcq-group');
        if (grp) {
          grp.querySelectorAll('.mcq-opt').forEach(function (lbl) {
            var inp = lbl.querySelector('input');
            lbl.classList.toggle('is-selected', Boolean(inp && inp.checked));
          });
        }
        updatePartTabCounts(test);
      });
    });

    var fillInputs = Array.prototype.slice.call(root.querySelectorAll('[data-fill-q]'));
    fillInputs.forEach(function (inp, idx) {
      inp.addEventListener('input', function () {
        state.answers[inp.dataset.fillBucket][inp.dataset.fillQ] = inp.value;
        updatePartTabCounts(test);
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          var next = fillInputs[idx + 1];
          if (next) next.focus();
          else document.getElementById('btn-submit-test').focus();
        }
      });
    });

    document.getElementById('btn-submit-test').addEventListener('click', function () {
      var sc = scoreTest(test, state.answers);
      state.submitted = true;
      state.showKeys = true;
      var prev = state.progress[test.id] || {};
      var best = typeof prev.bestScore === 'number' ? Math.max(prev.bestScore, sc.total) : sc.total;
      state.progress[test.id] = {
        bestScore: best,
        lastScore: sc.total,
        total: 15,
        lastAnswers: cloneAnswers(state.answers),
        updatedAt: new Date().toISOString()
      };
      saveProgress(state.progress);
      renderRunnerView();
      window.TA1App.toast('Đã chấm xong: ' + sc.total + '/15 (' + toTenScale(sc.total, 15) + ' đ)', { type: 'ok' });
    });

    document.getElementById('btn-reset-test').addEventListener('click', function () {
      var snapshot = {
        answers: cloneAnswers(state.answers),
        submitted: state.submitted
      };
      state.answers = emptyAnswers();
      state.submitted = false;
      renderRunnerView();
      window.TA1App.toast('Đã xóa nháp đề ' + test.code, {
        type: 'info',
        undoLabel: 'Hoàn tác',
        onUndo: function () {
          state.answers = snapshot.answers;
          state.submitted = snapshot.submitted;
          renderRunnerView();
        }
      });
    });

    var toggleKeysBtn = document.getElementById('btn-toggle-keys');
    if (toggleKeysBtn) {
      toggleKeysBtn.addEventListener('click', function () {
        state.showKeys = !state.showKeys;
        renderRunnerView();
      });
    }

    root.querySelectorAll('[data-u002]').forEach(window.TA1App.bindMagneticButton);
    root.querySelectorAll('[data-u044]').forEach(window.TA1App.initAccordion);

    loadPartAudio(test, state.activePart);
  }

  function onLeaveTab() {
    hideAudioDock();
  }

  function onEnterTab() {
    if (state.activeTestId) {
      var test = getTest(state.activeTestId);
      if (test) loadPartAudio(test, state.activePart);
    }
  }

  window.TA1Listening = {
    normalizeAnswer: normalizeAnswer,
    gradeFillAnswer: gradeFillAnswer,
    onLeaveTab: onLeaveTab,
    onEnterTab: onEnterTab
  };

  if (typeof document !== 'undefined') {
    function boot() {
      state.progress = loadProgress();
      bindAudioDock();
      renderListView();
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }
})();
