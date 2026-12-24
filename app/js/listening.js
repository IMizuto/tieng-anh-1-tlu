/* Mô-đun Listening (10 đề KET gốc + 17 bài bổ trợ U1–U4 + 4 audio Workbook U1–U4)
 * Lưu trữ cục bộ Zero-PII tại localStorage['ta1_listening_v1'] và localStorage['ta1_listening_supp_v1'].
 * Export normalizeAnswer, gradeFillAnswer & gradeSuppItem trên (window|globalThis).TA1Listening để test Node.js.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'ta1_listening_v1';
  var SUPP_STORAGE_KEY = 'ta1_listening_supp_v1';
  var SPEEDS = [0.75, 0.85, 1, 1.15, 1.25];
  var rootObj = typeof window !== 'undefined' ? window : globalThis;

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

    if (kind === 'sentence') {
      return s
        .replace(/[?!.,;:]+/g, ' ')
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

  function gradeSuppItem(item, ansMap) {
    var correct = 0;
    var total = 0;
    var map = ansMap && typeof ansMap === 'object' ? ansMap : {};
    var sections = (item && Array.isArray(item.sections)) ? item.sections : [];
    sections.forEach(function (sec) {
      var qs = Array.isArray(sec.questions) ? sec.questions : [];
      qs.forEach(function (q) {
        total++;
        var val = map[q.num];
        if (q.type === 'choice') {
          if (String(val || '').trim().toLowerCase() === String(q.answer || '').trim().toLowerCase()) {
            correct++;
          }
        } else if (gradeFillAnswer(val, q)) {
          correct++;
        }
      });
    });
    return { correct: correct, total: total };
  }

  /* ===== Storage ===== */
  function loadJsonKey(key) {
    if (typeof localStorage === 'undefined') return {};
    try {
      var raw = localStorage.getItem(key);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveJsonKey(key, data) {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) { /* storage disabled or full */ }
  }

  function loadProgress() {
    return loadJsonKey(STORAGE_KEY);
  }

  function saveProgress(data) {
    saveJsonKey(STORAGE_KEY, data);
  }

  function loadSuppProgress() {
    return loadJsonKey(SUPP_STORAGE_KEY);
  }

  function saveSuppProgress(data) {
    saveJsonKey(SUPP_STORAGE_KEY, data);
  }

  /* ===== Browser State ===== */
  var state = {
    mode: 'ket',
    filter: 'all',
    suppUnit: 'all',
    activeTestId: null,
    activeSuppId: null,
    activePart: 'part1',
    answers: {},
    suppAnswers: {},
    submitted: false,
    suppSubmitted: false,
    showKeys: true,
    suppShowKeys: true,
    showInlineSheet: false,
    audioError: false,
    speedIdx: 2,
    loopA: null,
    loopB: null,
    progress: {},
    suppProgress: {}
  };

  function getData() {
    return rootObj.TA1_LISTENING_DATA || { templates: [], tests: [] };
  }

  function getSuppData() {
    return rootObj.TA1_LISTENING_SUPP_DATA || { activeTemplate: '', items: [] };
  }

  function getSuppItem(id) {
    var items = getSuppData().items;
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id) return items[i];
    }
    return null;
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
      ab: document.getElementById('dock-ab'),
      speed: document.getElementById('dock-speed')
    };
  }

  function clearAbLoop() {
    state.loopA = null;
    state.loopB = null;
    var abBtn = document.getElementById('dock-ab');
    if (abBtn) {
      abBtn.dataset.ab = 'off';
      abBtn.textContent = 'A–B';
      abBtn.setAttribute('aria-label', 'Đặt điểm lặp đoạn A-B');
    }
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
    clearAbLoop();
    if (els.dock) els.dock.hidden = true;
    document.body.classList.remove('has-audio-dock');
    setPlayIcon(false);
  }

  function loadAudioSource(label, relAudioPath) {
    var els = getDockEls();
    if (!els.dock || !els.audio || !window.TA1App) return;
    var src = window.TA1App.encodeAssetPath(relAudioPath);

    state.audioError = false;
    updateAudioErrorBanner();

    els.dock.hidden = false;
    document.body.classList.add('has-audio-dock');
    if (els.label) els.label.textContent = label;

    if (els.audio.dataset.src !== src) {
      els.audio.pause();
      clearAbLoop();
      els.audio.dataset.src = src;
      els.audio.src = src;
      els.audio.playbackRate = SPEEDS[state.speedIdx];
      if (els.seek) els.seek.value = '0';
      if (els.time) els.time.textContent = '00:00 / 00:00';
      setPlayIcon(false);
      els.audio.load();
    }
  }

  function loadPartAudio(test, partKey) {
    var part = test[partKey];
    var partLabel = partKey === 'part1' ? 'Part 1 (Q1–5)' : (partKey === 'part4' ? 'Part 4 (Q16–20)' : 'Part 5 (Q21–25)');
    loadAudioSource(test.title + ' · ' + partLabel, part.audio);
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

    if (els.ab) {
      els.ab.addEventListener('click', function () {
        var cur = els.audio.currentTime || 0;
        if (state.loopA === null) {
          state.loopA = cur;
          state.loopB = null;
          els.ab.dataset.ab = 'a';
          els.ab.textContent = 'A ' + formatTime(cur);
          els.ab.setAttribute('aria-label', 'Đã đặt điểm A, bấm tiếp để đặt điểm B');
        } else if (state.loopB === null) {
          if (cur <= state.loopA + 0.5) {
            if (window.TA1App) window.TA1App.toast('Hãy đặt điểm B sau điểm A ít nhất 1 giây.', { type: 'info' });
            return;
          }
          state.loopB = cur;
          els.ab.dataset.ab = 'active';
          els.ab.textContent = 'A↔B';
          els.ab.setAttribute('aria-label', 'Đang lặp đoạn A-B, bấm để tắt lặp');
          els.audio.currentTime = state.loopA;
          var p = els.audio.play();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        } else {
          clearAbLoop();
        }
      });
    }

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
      if (state.loopA !== null && state.loopB !== null && els.audio.currentTime >= state.loopB) {
        els.audio.currentTime = state.loopA;
      }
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

  /* ===== Mode Switcher & Render List View ===== */
  function renderModeSwitchHtml() {
    var modes = [
      { id: 'ket', label: '10 đề KET' },
      { id: 'supp', label: '17 bài bổ trợ U1–U4' },
      { id: 'workbook', label: '4 bài Workbook U1–U4' }
    ];
    return (
      '<div class="mode-switch" role="tablist" aria-label="Chọn nguồn bài nghe">' +
      modes.map(function (m) {
        return '<button type="button" class="mode-btn" role="tab" data-listen-mode="' + m.id + '" aria-selected="' + (state.mode === m.id) + '">' + m.label + '</button>';
      }).join('') +
      '</div>'
    );
  }

  function bindModeSwitch(root) {
    root.querySelectorAll('[data-listen-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.mode === btn.dataset.listenMode) return;
        state.mode = btn.dataset.listenMode;
        state.activeTestId = null;
        state.activeSuppId = null;
        renderListView();
      });
    });
  }

  function renderSuppListView(root) {
    var esc = window.TA1App.escapeHtml;
    var allItems = getSuppData().items.filter(function (it) {
      return it.group === state.mode;
    });
    var doneCount = 0;
    var nextItem = allItems[0];
    var foundNext = false;

    allItems.forEach(function (it) {
      var p = state.suppProgress[it.id];
      var done = Boolean(p && (it.hasKey ? typeof p.bestScore === 'number' : p.completed));
      if (done) doneCount++;
      else if (!foundNext) {
        nextItem = it;
        foundNext = true;
      }
    });

    var filtered = allItems.filter(function (it) {
      return state.mode !== 'supp' || state.suppUnit === 'all' || it.unit === Number(state.suppUnit);
    });

    var keyCount = allItems.filter(function (it) { return it.hasKey; }).length;
    var rowsHtml = filtered.map(function (it) {
      var p = state.suppProgress[it.id] || {};
      var badge = it.hasKey ? 'KEY + Script' : 'Nghe chủ động';
      var statusText = 'Chưa luyện';
      var isDone = false;
      if (it.hasKey && typeof p.bestScore === 'number') {
        statusText = p.bestScore + '/' + p.total + ' câu';
        isDone = true;
      } else if (!it.hasKey && p.completed) {
        statusText = 'Đã luyện';
        isDone = true;
      } else if (!it.hasKey && typeof p.notes === 'string' && p.notes.trim().length > 0) {
        statusText = 'Có ghi chú';
      }
      return (
        '<li class="test-row">' +
        '<span class="test-code">' + esc(it.code) + '</span>' +
        '<div class="test-info">' +
        '<button type="button" class="test-title-btn" data-open-supp="' + esc(it.id) + '">' + esc(it.title) + '</button>' +
        '<p class="test-sub">' + esc(it.subtitle) + '</p>' +
        '</div>' +
        '<div class="test-meta">' +
        '<span class="tag">' + badge + '</span>' +
        '<span class="score-pill' + (isDone ? ' is-done' : '') + '">' + esc(statusText) + '</span>' +
        '<button type="button" class="btn-link-open" data-open-supp="' + esc(it.id) + '">' + (isDone ? 'Mở lại' : 'Luyện nghe') + '</button>' +
        '</div>' +
        '</li>'
      );
    }).join('');

    var unitFilterHtml = '';
    if (state.mode === 'supp') {
      unitFilterHtml =
        '<div class="filter-row" role="group" aria-label="Lọc bài nghe bổ trợ theo Unit">' +
        '<button type="button" class="filter-btn" data-supp-unit="all" aria-pressed="' + (state.suppUnit === 'all') + '">Tất cả (17)</button>' +
        '<button type="button" class="filter-btn" data-supp-unit="1" aria-pressed="' + (String(state.suppUnit) === '1') + '">Unit 1 (7)</button>' +
        '<button type="button" class="filter-btn" data-supp-unit="2" aria-pressed="' + (String(state.suppUnit) === '2') + '">Unit 2 (2)</button>' +
        '<button type="button" class="filter-btn" data-supp-unit="3" aria-pressed="' + (String(state.suppUnit) === '3') + '">Unit 3 (5)</button>' +
        '<button type="button" class="filter-btn" data-supp-unit="4" aria-pressed="' + (String(state.suppUnit) === '4') + '">Unit 4 (3)</button>' +
        '</div>';
    }

    var isSupp = state.mode === 'supp';
    var eyebrow = isSupp ? 'Tài liệu bổ trợ · Compact PET U1–U4' : 'Sách bài tập · Compact Workbook CD U1–U4';
    var deck = isSupp
      ? 'Unit 1–2 có KEY và Tapescript gốc từ PDF. Unit 3–4 chưa có KEY PDF gốc trên đĩa nên dùng chế độ nghe chủ động (tốc độ 0.75x–1.25x, lặp đoạn A–B và ghi chú tự lưu).'
      : '4 file audio Unit 1–4 từ Compact Workbook CD dùng chế độ nghe chủ động với lặp đoạn A–B, tốc độ 0.75x–1.25x và ghi chú tự kiểm tra.';
    var ctaLabel = nextItem ? ('Mở ' + nextItem.code) : 'Mở bài đầu tiên';

    root.innerHTML =
      '<div class="section-heading">' +
      '<span class="eyebrow">' + esc(eyebrow) + '</span>' +
      '<h1 class="section-title">Listening</h1>' +
      '<p class="section-deck">' + esc(deck) + '</p>' +
      '</div>' +
      renderModeSwitchHtml() +
      '<div class="sunburst-band">' +
      '<div>' +
      '<div class="sunburst-stats">' +
      '<div class="stat-block"><span class="stat-figure">' + doneCount + '/' + allItems.length + '</span><span class="stat-label">Bài đã luyện</span></div>' +
      '<div class="stat-block"><span class="stat-figure">' + keyCount + '/' + allItems.length + '</span><span class="stat-label">Có KEY PDF gốc</span></div>' +
      '</div>' +
      '<p class="sunburst-note">Lưu ý: nhóm audio bổ trợ &amp; Workbook cần chạy cục bộ qua <code>.\\serve.ps1</code> (không đẩy lên GitHub Pages).</p>' +
      '</div>' +
      '<div class="sunburst-cta">' +
      renderMagneticBtn('btn-next-supp', ctaLabel, 'Đang mở bài', true) +
      '</div>' +
      '</div>' +
      unitFilterHtml +
      '<ul class="test-list">' + rowsHtml + '</ul>' +
      renderTemplateBoxHtml(false);

    bindModeSwitch(root);

    root.querySelectorAll('[data-supp-unit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.suppUnit = btn.dataset.suppUnit;
        renderListView();
      });
    });

    root.querySelectorAll('[data-open-supp]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openSuppItem(btn.dataset.openSupp);
      });
    });

    var nextBtn = document.getElementById('btn-next-supp');
    if (nextBtn && nextItem) {
      nextBtn.addEventListener('click', function () {
        openSuppItem(nextItem.id);
      });
    }

    root.querySelectorAll('[data-u002]').forEach(window.TA1App.bindMagneticButton);
    root.querySelectorAll('[data-u044]').forEach(window.TA1App.initAccordion);
  }

  function renderListView() {
    var root = document.getElementById('listening-root');
    if (!root) return;
    hideAudioDock();

    if (state.mode !== 'ket') {
      renderSuppListView(root);
      return;
    }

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
      renderModeSwitchHtml() +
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

    bindModeSwitch(root);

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

  /* ===== Supplementary / Workbook Runner ===== */
  function openSuppItem(id) {
    var item = getSuppItem(id);
    if (!item) return;
    state.activeSuppId = item.id;
    state.activeTestId = null;
    var saved = state.suppProgress[item.id] || {};
    state.suppAnswers = saved.lastAnswers && typeof saved.lastAnswers === 'object'
      ? Object.assign({}, saved.lastAnswers)
      : {};
    state.suppSubmitted = item.hasKey && typeof saved.lastScore === 'number';
    state.suppShowKeys = true;
    renderSuppRunnerView();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderSuppRunnerView() {
    var root = document.getElementById('listening-root');
    var item = getSuppItem(state.activeSuppId);
    if (!root || !item) {
      renderListView();
      return;
    }

    var esc = window.TA1App.escapeHtml;
    var saved = state.suppProgress[item.id] || {};
    var backLabel = item.group === 'supp' ? '← Quay lại 17 bài bổ trợ' : '← Quay lại 4 bài Workbook';
    var badgeLabel = item.hasKey ? 'KEY + Tapescript gốc' : 'Nghe chủ động';
    var noteHtml = item.note ? '<p class="part-note">' + esc(item.note) + '</p>' : '';

    var bodyHtml = '';
    if (item.hasKey) {
      var scoreHtml = '';
      if (state.suppSubmitted) {
        var sc = gradeSuppItem(item, state.suppAnswers);
        scoreHtml =
          '<div class="score-summary" role="status">' +
          '<div class="score-summary-head">' +
          '<span class="score-big">Kết quả: ' + sc.correct + '/' + sc.total + ' câu đúng</span>' +
          '<span class="score-ten">Quy đổi: ' + toTenScale(sc.correct, sc.total) + ' / 10 điểm</span>' +
          '</div>' +
          '</div>';
      }

      var sectionsHtml = (item.sections || []).map(function (sec) {
        var rows = (sec.questions || []).map(function (q) {
          var val = String(state.suppAnswers[q.num] || '');
          var showFb = state.suppSubmitted && state.suppShowKeys;
          if (q.type === 'choice') {
            var isOk = val.trim().toLowerCase() === String(q.answer).toLowerCase();
            var opts = q.options.map(function (opt) {
              var sel = val.trim().toLowerCase() === String(opt).toLowerCase();
              var keyCls = showFb && !isOk && String(opt).toLowerCase() === String(q.answer).toLowerCase() ? ' is-key' : '';
              return (
                '<label class="mcq-opt supp-opt' + (sel ? ' is-selected' : '') + keyCls + '">' +
                '<input type="radio" name="supp-' + esc(q.num) + '" value="' + esc(opt) + '" data-supp-choice="' + esc(q.num) + '"' + (sel ? ' checked' : '') + '>' +
                esc(opt) +
                '</label>'
              );
            }).join('');
            var fbC = showFb
              ? '<div class="q-fb ' + (isOk ? 'is-ok' : 'is-bad') + '">' + (isOk ? 'Đúng' : 'Đáp án: ' + esc(q.answer)) + '</div>'
              : '';
            return (
              '<div class="supp-q-row' + (showFb ? (isOk ? ' is-correct' : ' is-wrong') : '') + '">' +
              '<div class="supp-q-prompt">' + esc(q.prompt) + '</div>' +
              '<div class="supp-choice-group">' + opts + '</div>' +
              fbC +
              '</div>'
            );
          }

          var okFill = gradeFillAnswer(val, q);
          var fbF = showFb
            ? '<div class="q-fb ' + (okFill ? 'is-ok' : 'is-bad') + '">' + (okFill ? 'Đúng — ' + esc(q.display) : 'Đáp án gốc: ' + esc(q.display)) + '</div>'
            : '';
          return (
            '<div class="supp-q-row' + (showFb ? (okFill ? ' is-correct' : ' is-wrong') : '') + '">' +
            '<label class="supp-q-prompt" for="supp-in-' + esc(q.num) + '">' + esc(q.prompt) + '</label>' +
            '<input id="supp-in-' + esc(q.num) + '" class="fill-input" type="text" data-supp-fill="' + esc(q.num) + '" value="' + esc(val) + '" autocomplete="off" spellcheck="false" placeholder="Gõ câu trả lời...">' +
            fbF +
            '</div>'
          );
        }).join('');
        return '<section class="supp-section"><h2 class="supp-section-title">' + esc(sec.title) + '</h2>' + rows + '</section>';
      }).join('');

      var tsHtml = item.tapescript
        ? '<section class="template-box supp-ts-box" aria-label="Tapescript gốc">' +
          '<div class="ux u044" data-u044>' +
          '<div class="u044-it">' +
          '<button class="u044-q" type="button" aria-expanded="false">' +
          '<span class="u044-n">TS</span>' +
          '<span class="u044-t">Tapescript gốc (trích từ KEY PDF)</span>' +
          '<span class="u044-pm" aria-hidden="true"></span>' +
          '</button>' +
          '<div class="u044-body" role="region"><div><div class="u044-a">' +
          '<pre class="tapescript-pre">' + esc(item.tapescript) + '</pre>' +
          '</div></div></div>' +
          '</div></div></section>'
        : '';

      bodyHtml =
        scoreHtml +
        sectionsHtml +
        '<div class="runner-actions">' +
        renderMagneticBtn('btn-submit-supp', 'Nộp & Chấm điểm', 'Đã chấm điểm', false) +
        '<button id="btn-reset-supp" class="btn-secondary" type="button">Làm lại bài này</button>' +
        (state.suppSubmitted
          ? '<button id="btn-toggle-supp-keys" class="btn-secondary" type="button">' + (state.suppShowKeys ? 'Ẩn đáp án' : 'Hiện đáp án') + '</button>'
          : '') +
        '</div>' +
        tsHtml;
    } else {
      var done = Boolean(saved.completed);
      var noteVal = typeof saved.notes === 'string' ? saved.notes : '';
      bodyHtml =
        '<div class="supp-notice" role="note">' +
        '<strong>Chế độ nghe chủ động:</strong> Tệp này chưa có KEY PDF gốc trên đĩa nên web <em>không tự bịa đáp án</em>. Hãy dùng nút <strong>A–B</strong> trên thanh nghe nổi để lặp câu khó, chỉnh tốc độ <code>0.75x–1.25x</code> và ghi chú lại bên dưới.' +
        '</div>' +
        '<section class="supp-note-box">' +
        '<div class="supp-note-head">' +
        '<label for="supp-note-ta" class="supp-section-title">Ghi chú tự kiểm tra</label>' +
        '<button id="btn-insert-supp-tpl" class="btn-secondary" type="button">Chèn mẫu ghi chú 2 lần nghe</button>' +
        '</div>' +
        '<textarea id="supp-note-ta" class="supp-note-ta" rows="7" placeholder="Ghi từ khóa, con số, bẫy phủ định hoặc câu cần nghe lại...">' + esc(noteVal) + '</textarea>' +
        '<div class="runner-actions">' +
        '<button id="btn-toggle-supp-done" class="btn-secondary' + (done ? ' is-done' : '') + '" type="button" aria-pressed="' + done + '">' + (done ? 'Đã luyện xong (bấm để bỏ dấu)' : 'Đánh dấu đã luyện xong') + '</button>' +
        '<span id="supp-save-hint" class="supp-save-hint">Tự động lưu cục bộ</span>' +
        '</div>' +
        '</section>';
    }

    root.innerHTML =
      '<div class="runner-top">' +
      '<button id="btn-back-supp" class="back-btn" type="button">' + backLabel + '</button>' +
      '<span class="tag">Unit ' + item.unit + ' · ' + badgeLabel + '</span>' +
      '</div>' +
      '<div class="runner-header">' +
      '<h1 class="runner-title">' + esc(item.title) + '</h1>' +
      '<p class="runner-subtitle">' + esc(item.subtitle) + '</p>' +
      '</div>' +
      '<div id="listening-audio-error" class="audio-error"' + (state.audioError ? '' : ' hidden') + '>' +
      'Không tải được file nghe bổ trợ. Nhóm bài này không nằm trên GitHub Pages — hãy chạy <code>.\\serve.ps1</code> và mở <code>http://127.0.0.1:8080/app/</code>.' +
      '</div>' +
      noteHtml +
      bodyHtml +
      renderTemplateBoxHtml(false);

    document.getElementById('btn-back-supp').addEventListener('click', function () {
      state.activeSuppId = null;
      renderListView();
      window.scrollTo({ top: 0, behavior: 'auto' });
    });

    if (item.hasKey) {
      root.querySelectorAll('[data-supp-choice]').forEach(function (radio) {
        radio.addEventListener('change', function () {
          state.suppAnswers[radio.dataset.suppChoice] = radio.value;
          var grp = radio.closest('.supp-choice-group');
          if (grp) {
            grp.querySelectorAll('.mcq-opt').forEach(function (lbl) {
              var inp = lbl.querySelector('input');
              lbl.classList.toggle('is-selected', Boolean(inp && inp.checked));
            });
          }
        });
      });

      root.querySelectorAll('[data-supp-fill]').forEach(function (inp) {
        inp.addEventListener('input', function () {
          state.suppAnswers[inp.dataset.suppFill] = inp.value;
        });
      });

      document.getElementById('btn-submit-supp').addEventListener('click', function () {
        var sc = gradeSuppItem(item, state.suppAnswers);
        state.suppSubmitted = true;
        state.suppShowKeys = true;
        var prev = state.suppProgress[item.id] || {};
        state.suppProgress[item.id] = {
          bestScore: typeof prev.bestScore === 'number' ? Math.max(prev.bestScore, sc.correct) : sc.correct,
          lastScore: sc.correct,
          total: sc.total,
          lastAnswers: Object.assign({}, state.suppAnswers),
          updatedAt: new Date().toISOString()
        };
        saveSuppProgress(state.suppProgress);
        renderSuppRunnerView();
        window.TA1App.toast('Đã chấm xong: ' + sc.correct + '/' + sc.total + ' câu đúng', { type: 'ok' });
      });

      document.getElementById('btn-reset-supp').addEventListener('click', function () {
        state.suppAnswers = {};
        state.suppSubmitted = false;
        renderSuppRunnerView();
        window.TA1App.toast('Đã xóa nháp ' + item.code, { type: 'info' });
      });

      var tkBtn = document.getElementById('btn-toggle-supp-keys');
      if (tkBtn) {
        tkBtn.addEventListener('click', function () {
          state.suppShowKeys = !state.suppShowKeys;
          renderSuppRunnerView();
        });
      }
    } else {
      var ta = document.getElementById('supp-note-ta');
      var hint = document.getElementById('supp-save-hint');
      var persistNote = function () {
        var prev = state.suppProgress[item.id] || {};
        prev.notes = ta.value;
        prev.updatedAt = new Date().toISOString();
        state.suppProgress[item.id] = prev;
        saveSuppProgress(state.suppProgress);
        if (hint) hint.textContent = 'Đã lưu lúc ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      };
      if (ta) {
        ta.addEventListener('input', persistNote);
        ta.addEventListener('blur', persistNote);
      }

      var tplBtn = document.getElementById('btn-insert-supp-tpl');
      if (tplBtn && ta) {
        tplBtn.addEventListener('click', function () {
          var tpl = getSuppData().activeTemplate || '';
          ta.value = ta.value.trim() ? (ta.value.trim() + '\n\n' + tpl) : tpl;
          persistNote();
          ta.focus();
          window.TA1App.toast('Đã chèn mẫu ghi chú 2 lần nghe', { type: 'ok' });
        });
      }

      var doneBtn = document.getElementById('btn-toggle-supp-done');
      if (doneBtn) {
        doneBtn.addEventListener('click', function () {
          var prev = state.suppProgress[item.id] || {};
          prev.completed = !prev.completed;
          prev.updatedAt = new Date().toISOString();
          state.suppProgress[item.id] = prev;
          saveSuppProgress(state.suppProgress);
          renderSuppRunnerView();
          window.TA1App.toast(prev.completed ? 'Đã đánh dấu luyện xong ' + item.code : 'Đã bỏ đánh dấu ' + item.code, { type: 'info' });
        });
      }
    }

    root.querySelectorAll('[data-u002]').forEach(window.TA1App.bindMagneticButton);
    root.querySelectorAll('[data-u044]').forEach(window.TA1App.initAccordion);
    loadAudioSource(item.title, item.audio);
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
    if (state.activeSuppId) {
      var item = getSuppItem(state.activeSuppId);
      if (item) loadAudioSource(item.title, item.audio);
      return;
    }
    if (state.activeTestId) {
      var test = getTest(state.activeTestId);
      if (test) loadPartAudio(test, state.activePart);
    }
  }

  rootObj.TA1Listening = {
    normalizeAnswer: normalizeAnswer,
    gradeFillAnswer: gradeFillAnswer,
    gradeSuppItem: gradeSuppItem,
    onLeaveTab: onLeaveTab,
    onEnterTab: onEnterTab
  };

  if (typeof document !== 'undefined') {
    function boot() {
      state.progress = loadProgress();
      state.suppProgress = loadSuppProgress();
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
