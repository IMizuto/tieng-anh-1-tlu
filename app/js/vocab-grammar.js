/* Mô-đun Vocab & Grammar (Unit 1–4 — ENGL112)
 * Lưu tiến độ & danh sách câu sai 100% cục bộ tại localStorage['ta1_vocab_v1'] (Zero-PII).
 * Export pure helpers trên (window|globalThis).TA1VocabGrammar để kiểm thử Node.js.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'ta1_vocab_v1';
  var LETTERS = ['A', 'B', 'C', 'D'];
  var rootObj = typeof window !== 'undefined' ? window : globalThis;

  /* ===== Pure Helpers (Node-testable) ===== */
  function normalizeQuery(str) {
    return String(str == null ? '' : str)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
  }

  function matchesUnit(itemUnit, unitFilter) {
    var f = String(unitFilter == null ? 'all' : unitFilter).trim().toLowerCase();
    if (!f || f === 'all') return true;
    return String(itemUnit) === f;
  }

  function containsAny(fields, q) {
    if (!q) return true;
    for (var i = 0; i < fields.length; i++) {
      var val = fields[i];
      if (Array.isArray(val)) {
        if (containsAny(val, q)) return true;
      } else if (val && typeof val === 'object') {
        if (containsAny([val.en, val.vi, val.pattern, val.sampleEn, val.sampleVi], q)) return true;
      } else if (normalizeQuery(val).indexOf(q) >= 0) {
        return true;
      }
    }
    return false;
  }

  function filterData(data, unitFilter, query) {
    var src = data || { grammar: [], vocabGroups: [], quizzes: [] };
    var q = normalizeQuery(query);

    var grammar = (src.grammar || []).filter(function (g) {
      if (!matchesUnit(g.unit, unitFilter)) return false;
      if (!q) return true;
      return containsAny([
        g.code, g.title, g.titleVi, g.summary,
        g.formulas, g.signals, g.pitfall, g.examples, g.template
      ], q);
    });

    var vocabGroups = [];
    var flashcards = [];

    (src.vocabGroups || []).forEach(function (grp) {
      if (!matchesUnit(grp.unit, unitFilter)) return;
      var items = grp.items || [];
      var matchedItems = q
        ? items.filter(function (it) {
            return containsAny([it.term, it.meaningVi, it.pos, it.ipa, it.exampleEn, it.exampleVi], q);
          })
        : items.slice();
      var headerMatches = q
        ? containsAny([grp.code, grp.title, grp.titleVi, grp.summary, grp.template], q)
        : true;

      if (!q || matchedItems.length > 0 || headerMatches) {
        var displayItems = q && matchedItems.length > 0 ? matchedItems : items.slice();
        vocabGroups.push({
          id: grp.id,
          code: grp.code,
          unit: grp.unit,
          title: grp.title,
          titleVi: grp.titleVi,
          summary: grp.summary,
          template: grp.template,
          items: displayItems
        });
        displayItems.forEach(function (it) {
          flashcards.push({
            id: it.id,
            term: it.term,
            ipa: it.ipa,
            pos: it.pos,
            meaningVi: it.meaningVi,
            exampleEn: it.exampleEn,
            exampleVi: it.exampleVi,
            groupId: grp.id,
            groupCode: grp.code,
            groupTitle: grp.title,
            unit: grp.unit
          });
        });
      }
    });

    var quizzes = (src.quizzes || []).filter(function (qz) {
      if (!matchesUnit(qz.unit, unitFilter)) return false;
      if (!q) return true;
      return containsAny([qz.id, qz.category, qz.topicRef, qz.prompt, qz.options, qz.explanationVi], q);
    });

    return {
      grammar: grammar,
      vocabGroups: vocabGroups,
      flashcards: flashcards,
      quizzes: quizzes
    };
  }

  function gradeQuiz(questions, answersMap, prevWrongIds) {
    var qs = Array.isArray(questions) ? questions : [];
    var ans = answersMap && typeof answersMap === 'object' ? answersMap : {};
    var wrongSet = {};
    if (Array.isArray(prevWrongIds)) {
      prevWrongIds.forEach(function (id) {
        if (id != null && String(id)) wrongSet[String(id)] = true;
      });
    }

    var correct = 0;
    var wrongIds = [];
    var details = [];

    qs.forEach(function (q) {
      var raw = ans[q.id];
      var hasVal = raw !== undefined && raw !== null && raw !== '';
      var selected = hasVal ? Number(raw) : -1;
      var isCorrect = selected === q.answer;
      if (isCorrect) {
        correct++;
        delete wrongSet[String(q.id)];
      } else {
        wrongIds.push(q.id);
        wrongSet[String(q.id)] = true;
      }
      details.push({
        id: q.id,
        selected: selected,
        answer: q.answer,
        isCorrect: isCorrect
      });
    });

    var total = qs.length;
    var scoreTen = total > 0 ? Math.round((correct / total) * 100) / 10 : 0;

    return {
      correct: correct,
      total: total,
      scoreTen: scoreTen,
      wrongIds: wrongIds,
      nextWrongIds: Object.keys(wrongSet),
      details: details
    };
  }

  /* ===== Storage ===== */
  function getSrs() {
    return rootObj.TA1Srs || null;
  }

  function loadStore() {
    var empty = { masteredCards: {}, wrongQuizIds: [], quizBest: {}, srsCards: {}, quizSrs: {} };
    if (typeof localStorage === 'undefined') return empty;
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      var mastered = parsed && parsed.masteredCards && typeof parsed.masteredCards === 'object' ? parsed.masteredCards : {};
      var srsRaw = parsed && parsed.srsCards && typeof parsed.srsCards === 'object' ? parsed.srsCards : {};
      var srs = getSrs();
      var srsCards = srs ? srs.migrateLegacyMastered(mastered, srsRaw) : srsRaw;
      return {
        masteredCards: mastered,
        wrongQuizIds: parsed && Array.isArray(parsed.wrongQuizIds) ? parsed.wrongQuizIds : [],
        quizBest: parsed && parsed.quizBest && typeof parsed.quizBest === 'object' ? parsed.quizBest : {},
        srsCards: srsCards,
        quizSrs: parsed && parsed.quizSrs && typeof parsed.quizSrs === 'object' ? parsed.quizSrs : {}
      };
    } catch (e) {
      return empty;
    }
  }

  function saveStore(store) {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        masteredCards: store.masteredCards,
        wrongQuizIds: store.wrongQuizIds,
        quizBest: store.quizBest,
        srsCards: store.srsCards || {},
        quizSrs: store.quizSrs || {},
        updatedAt: new Date().toISOString()
      }));
    } catch (e) { /* storage disabled or full */ }
  }

  /* ===== Speech Synthesis (Pronunciation) ===== */
  function stopTts() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    }
  }

  function speakTerm(text) {
    if (typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      if (window.TA1App) window.TA1App.toast('Trình duyệt này chưa hỗ trợ đọc phát âm.', { type: 'info' });
      return;
    }
    stopTts();
    try {
      var u = new SpeechSynthesisUtterance(String(text || '').replace(/\s*\/\s*/g, ', '));
      u.lang = 'en-GB';
      u.rate = 0.92;
      var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      var pick = voices.find(function (v) { return /^en[-_]GB/i.test(v.lang); }) ||
        voices.find(function (v) { return /^en[-_]US/i.test(v.lang); }) ||
        voices.find(function (v) { return /^en/i.test(v.lang); });
      if (pick) u.voice = pick;
      window.speechSynthesis.speak(u);
    } catch (e) {
      if (window.TA1App) window.TA1App.toast('Không phát được âm thanh trên thiết bị này.', { type: 'info' });
    }
  }

  /* ===== Browser State ===== */
  var state = {
    mode: 'study', // 'study' | 'flashcard' | 'quiz'
    unitFilter: 'all',
    query: '',
    // Flashcard state
    fcGroupId: 'all',
    fcUnmasteredOnly: false,
    fcDueOnly: false,
    fcShuffledOrder: null, // array of card ids when shuffled
    cardIndex: 0,
    cardFlipped: false,
    // Quiz state
    quizScope: 'sets', // 'sets' | 'extra' | 'all' | 'wrong'
    activeSetId: 'set-base',
    quizAnswers: {},
    quizResult: null,
    store: { masteredCards: {}, wrongQuizIds: [], quizBest: {}, srsCards: {}, quizSrs: {} }
  };

  function getData() {
    return rootObj.TA1_VOCAB_GRAMMAR_DATA || { units: [], grammar: [], vocabGroups: [], quizzes: [], quizSets: [] };
  }

  function countAllCards(data) {
    var total = 0;
    (data.vocabGroups || []).forEach(function (g) { total += (g.items || []).length; });
    return total;
  }

  function countMastered(data) {
    var n = 0;
    (data.vocabGroups || []).forEach(function (g) {
      (g.items || []).forEach(function (it) {
        if (state.store.masteredCards[it.id]) n++;
      });
    });
    return n;
  }

  function countDueCards(data) {
    var srs = getSrs();
    if (!srs) return 0;
    var n = 0;
    var now = Date.now();
    (data.vocabGroups || []).forEach(function (g) {
      (g.items || []).forEach(function (it) {
        if (srs.isDue(state.store.srsCards[it.id], now)) n++;
      });
    });
    return n;
  }

  function updateHeaderStats() {
    var data = getData();
    var eye = document.getElementById('vg-eyebrow');
    if (eye) {
      var m = countMastered(data);
      var tot = countAllCards(data);
      var dueN = countDueCards(data);
      var wrongN = state.store.wrongQuizIds.length;
      eye.textContent = 'Unit 1–4 · ' + m + '/' + tot + ' từ đã thuộc · ' + dueN + ' thẻ đến hạn SM-2 · ' + wrongN + ' câu sai';
    }
    var wrongTab = document.getElementById('vg-tab-quiz');
    if (wrongTab) {
      wrongTab.textContent = state.store.wrongQuizIds.length > 0
        ? 'Trắc nghiệm (' + state.store.wrongQuizIds.length + ' sai)'
        : 'Trắc nghiệm & Bộ đề';
    }
  }

  function toggleMastered(cardId, silent) {
    var next = !state.store.masteredCards[cardId];
    var srs = getSrs();
    var now = Date.now();
    if (next) {
      state.store.masteredCards[cardId] = true;
      if (srs) {
        state.store.srsCards[cardId] = {
          repetitions: 2,
          interval: 6,
          easeFactor: srs.DEFAULT_EF,
          dueAt: now + 6 * srs.DAY_MS,
          lapses: 0,
          lastReviewedAt: now
        };
      }
    } else {
      delete state.store.masteredCards[cardId];
      if (srs) {
        state.store.srsCards[cardId] = srs.reviewCard(state.store.srsCards[cardId], 'again', now);
      }
    }
    saveStore(state.store);
    updateHeaderStats();
    if (!silent && window.TA1App) {
      window.TA1App.toast(next ? 'Đã đánh dấu đã thuộc' : 'Đã chuyển về cần ôn lại', { type: next ? 'ok' : 'info' });
    }
    return next;
  }

  function rateFlashcard(cardId, rating) {
    var srs = getSrs();
    if (!srs) return null;
    var nextRec = srs.reviewCard(state.store.srsCards[cardId], rating, Date.now());
    state.store.srsCards[cardId] = nextRec;
    if (srs.isMastered(nextRec)) {
      state.store.masteredCards[cardId] = true;
    } else if (rating === 'again') {
      delete state.store.masteredCards[cardId];
    }
    saveStore(state.store);
    updateHeaderStats();
    return nextRec;
  }

  function getDeck(filtered) {
    var cards = filtered.flashcards.slice();
    var srs = getSrs();
    var now = Date.now();
    if (state.fcGroupId !== 'all') {
      var groupExists = filtered.vocabGroups.some(function (g) { return g.id === state.fcGroupId; });
      if (groupExists) {
        cards = cards.filter(function (c) { return c.groupId === state.fcGroupId; });
      } else {
        state.fcGroupId = 'all';
      }
    }
    if (state.fcUnmasteredOnly) {
      cards = cards.filter(function (c) { return !state.store.masteredCards[c.id]; });
    }
    if (state.fcDueOnly && srs) {
      cards = cards.filter(function (c) { return srs.isDue(state.store.srsCards[c.id], now); });
    }
    if (Array.isArray(state.fcShuffledOrder) && state.fcShuffledOrder.length > 0) {
      var pos = {};
      state.fcShuffledOrder.forEach(function (id, i) { pos[id] = i; });
      cards.sort(function (a, b) {
        var pa = pos[a.id] !== undefined ? pos[a.id] : 9999;
        var pb = pos[b.id] !== undefined ? pos[b.id] : 9999;
        return pa - pb;
      });
    } else if (srs) {
      cards = srs.sortCardsByPriority(cards, state.store.srsCards, now);
    }
    return cards;
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  /* ===== Shell Render (called once so #vg-search never loses focus) ===== */
  function renderShell() {
    var root = document.getElementById('vocab-root');
    if (!root) return;
    root.innerHTML =
      '<div class="section-heading">' +
      '<span id="vg-eyebrow" class="eyebrow">Unit 1–4</span>' +
      '<h1 class="section-title">Vocab &amp; Grammar</h1>' +
      '<p class="section-deck">10 chuyên đề Ngữ pháp, 8 nhóm Từ vựng trọng tâm ENGL112 kèm Flashcard lặp lại ngắt quãng SM-2 và kho 100 câu trắc nghiệm (6 bộ đề luyện tập).</p>' +
      '</div>' +
      '<div class="vg-controls">' +
      '<div class="filter-row" role="group" aria-label="Lọc theo Unit" style="margin-bottom:0">' +
      '<button type="button" class="filter-btn" data-vg-unit="all" aria-pressed="true">Tất cả</button>' +
      '<button type="button" class="filter-btn" data-vg-unit="1" aria-pressed="false">Unit 1</button>' +
      '<button type="button" class="filter-btn" data-vg-unit="2" aria-pressed="false">Unit 2</button>' +
      '<button type="button" class="filter-btn" data-vg-unit="3" aria-pressed="false">Unit 3</button>' +
      '<button type="button" class="filter-btn" data-vg-unit="4" aria-pressed="false">Unit 4</button>' +
      '</div>' +
      '<div class="vg-search-wrap">' +
      '<label class="sr-only" for="vg-search">Tìm từ vựng, chủ điểm ngữ pháp hoặc câu hỏi</label>' +
      '<input id="vg-search" class="vg-search-input" type="search" placeholder="Tìm nhanh: since, canteen, join in, cotton..." autocomplete="off">' +
      '<button id="vg-search-clear" class="vg-search-clear" type="button" aria-label="Xóa từ khóa tìm kiếm" hidden>Xóa</button>' +
      '</div>' +
      '</div>' +
      '<div class="part-tabs vg-mode-tabs" role="tablist" aria-label="Chế độ học Vocab & Grammar">' +
      '<button type="button" class="part-tab" role="tab" data-vg-mode="study" aria-selected="true">Lý thuyết &amp; Mẫu câu</button>' +
      '<button type="button" class="part-tab" role="tab" data-vg-mode="flashcard" aria-selected="false">Flashcard lật mặt</button>' +
      '<button id="vg-tab-quiz" type="button" class="part-tab" role="tab" data-vg-mode="quiz" aria-selected="false">Trắc nghiệm &amp; Câu sai</button>' +
      '</div>' +
      '<div id="vg-content"></div>';

    root.querySelectorAll('[data-vg-unit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.dataset.vgUnit;
        if (state.unitFilter === next) return;
        state.unitFilter = next;
        state.fcGroupId = 'all';
        state.cardIndex = 0;
        state.cardFlipped = false;
        state.quizResult = null;
        root.querySelectorAll('[data-vg-unit]').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        renderContent();
      });
    });

    root.querySelectorAll('[data-vg-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.dataset.vgMode;
        if (state.mode === next) return;
        stopTts();
        state.mode = next;
        state.cardFlipped = false;
        root.querySelectorAll('[data-vg-mode]').forEach(function (b) {
          b.setAttribute('aria-selected', String(b === btn));
        });
        renderContent();
      });
    });

    var searchInput = document.getElementById('vg-search');
    var clearBtn = document.getElementById('vg-search-clear');
    searchInput.addEventListener('input', function () {
      state.query = searchInput.value;
      clearBtn.hidden = !state.query;
      state.cardIndex = 0;
      state.cardFlipped = false;
      state.quizResult = null;
      renderContent();
    });
    clearBtn.addEventListener('click', function () {
      searchInput.value = '';
      state.query = '';
      clearBtn.hidden = true;
      state.cardIndex = 0;
      state.cardFlipped = false;
      state.quizResult = null;
      searchInput.focus();
      renderContent();
    });

    updateHeaderStats();
  }

  /* ===== Mode 1: Study (Lý thuyết & Mẫu câu) ===== */
  function renderStudy(container, filtered) {
    var esc = window.TA1App.escapeHtml;
    if (!filtered.grammar.length && !filtered.vocabGroups.length) {
      container.innerHTML =
        '<div class="vg-empty">' +
        '<p>Không tìm thấy chuyên đề ngữ pháp hay nhóm từ vựng khớp với từ khóa <strong>' + esc(state.query) + '</strong>.</p>' +
        '</div>';
      return;
    }

    var grammarHtml = '';
    if (filtered.grammar.length) {
      grammarHtml =
        '<section class="vg-block" aria-label="10 chuyên đề Ngữ pháp">' +
        '<div class="vg-block-head">' +
        '<h2 class="vg-block-title">I. Ngữ pháp trọng tâm (' + filtered.grammar.length + ')</h2>' +
        '</div>' +
        '<div class="ux u044 vg-accordion" data-u044>' +
        filtered.grammar.map(function (g, idx) {
          var openCls = idx === 0 && Boolean(state.query) ? ' open' : '';
          var formulasHtml = (g.formulas || []).map(function (f) {
            return '<li><code>' + esc(f) + '</code></li>';
          }).join('');
          var signalsHtml = (g.signals || []).map(function (s) {
            return '<span class="tag">' + esc(s) + '</span>';
          }).join(' ');
          var exHtml = (g.examples || []).map(function (ex) {
            return '<li><strong>' + esc(ex.en) + '</strong><br><span class="vg-vi">' + esc(ex.vi) + '</span></li>';
          }).join('');
          var phrasesHtml = (g.template && g.template.phrases || []).map(function (p) {
            return '<span class="tag">' + esc(p) + '</span>';
          }).join(' ');

          return (
            '<div class="u044-it' + openCls + '">' +
            '<button class="u044-q" type="button" aria-expanded="' + (openCls ? 'true' : 'false') + '">' +
            '<span class="u044-n">' + esc(g.code) + '</span>' +
            '<span class="u044-t">' + esc(g.title) + ' <span class="vg-q-sub">· ' + esc(g.titleVi) + ' (U' + g.unit + ')</span></span>' +
            '<span class="u044-pm" aria-hidden="true"></span>' +
            '</button>' +
            '<div class="u044-body" role="region"><div><div class="u044-a">' +
            '<p>' + esc(g.summary) + '</p>' +
            '<h4 class="vg-subhead">Công thức chính</h4>' +
            '<ul class="vg-formula-list">' + formulasHtml + '</ul>' +
            '<h4 class="vg-subhead">Dấu hiệu nhận biết</h4>' +
            '<div class="vg-tag-wrap">' + signalsHtml + '</div>' +
            '<p class="part-note"><strong>Tránh bẫy thi:</strong> ' + esc(g.pitfall) + '</p>' +
            '<h4 class="vg-subhead">Ví dụ song ngữ</h4>' +
            '<ul class="u044-list">' + exHtml + '</ul>' +
            '<div class="template-box vg-inline-tpl">' +
            '<div class="template-box-head"><span class="template-kicker">Mẫu đặt câu · ' + esc(g.code) + '</span></div>' +
            '<pre class="spk-skeleton-pre">' + esc(g.template.pattern) + '</pre>' +
            '<div class="vg-tag-wrap" style="margin-bottom:8px">' + phrasesHtml + '</div>' +
            '<p class="u044-sample"><strong>Mẫu:</strong> ' + esc(g.template.sampleEn) + '<br><span class="vg-vi">' + esc(g.template.sampleVi) + '</span></p>' +
            '</div>' +
            '</div></div></div>' +
            '</div>'
          );
        }).join('') +
        '</div>' +
        '</section>';
    }

    var vocabHtml = '';
    if (filtered.vocabGroups.length) {
      vocabHtml =
        '<section class="vg-block" aria-label="8 nhóm Từ vựng trọng tâm">' +
        '<div class="vg-block-head">' +
        '<h2 class="vg-block-title">II. Từ vựng, Collocations &amp; Phrasal Verbs (' + filtered.vocabGroups.length + ' nhóm)</h2>' +
        '</div>' +
        '<div class="ux u044 vg-accordion" data-u044>' +
        filtered.vocabGroups.map(function (grp, idx) {
          var openCls = idx === 0 && Boolean(state.query) ? ' open' : '';
          var masteredInGrp = grp.items.filter(function (it) { return Boolean(state.store.masteredCards[it.id]); }).length;
          var itemsHtml = grp.items.map(function (it) {
            var done = Boolean(state.store.masteredCards[it.id]);
            return (
              '<li class="vg-term-row">' +
              '<div class="vg-term-main">' +
              '<div class="vg-term-line">' +
              '<strong class="vg-term">' + esc(it.term) + '</strong>' +
              '<span class="vg-ipa">' + esc(it.ipa) + '</span>' +
              '<span class="tag">' + esc(it.pos) + '</span>' +
              '</div>' +
              '<p class="vg-meaning">' + esc(it.meaningVi) + '</p>' +
              '<p class="vg-ex">' + esc(it.exampleEn) + ' <span class="vg-vi">— ' + esc(it.exampleVi) + '</span></p>' +
              '</div>' +
              '<div class="vg-term-actions">' +
              '<button type="button" class="spk-mini-btn" data-vg-speak="' + esc(it.term) + '" aria-label="Nghe phát âm ' + esc(it.term) + '">Nghe</button>' +
              '<button type="button" class="spk-mini-btn vg-master-btn' + (done ? ' is-done' : '') + '" data-vg-master="' + esc(it.id) + '" aria-pressed="' + String(done) + '">' + (done ? 'Đã thuộc' : 'Đánh dấu') + '</button>' +
              '</div>' +
              '</li>'
            );
          }).join('');

          return (
            '<div class="u044-it' + openCls + '">' +
            '<button class="u044-q" type="button" aria-expanded="' + (openCls ? 'true' : 'false') + '">' +
            '<span class="u044-n">' + esc(grp.code) + '</span>' +
            '<span class="u044-t">' + esc(grp.title) + ' <span class="vg-q-sub">· ' + esc(grp.titleVi) + ' (U' + grp.unit + ' · <span data-vg-grp-count="' + esc(grp.id) + '">' + masteredInGrp + '/' + grp.items.length + '</span>)</span></span>' +
            '<span class="u044-pm" aria-hidden="true"></span>' +
            '</button>' +
            '<div class="u044-body" role="region"><div><div class="u044-a">' +
            '<p>' + esc(grp.summary) + '</p>' +
            '<ul class="vg-term-list">' + itemsHtml + '</ul>' +
            '<div class="template-box vg-inline-tpl">' +
            '<div class="template-box-head"><span class="template-kicker">Mẫu dùng từ · ' + esc(grp.code) + '</span></div>' +
            '<pre class="spk-skeleton-pre">' + esc(grp.template.pattern) + '</pre>' +
            '<p class="u044-sample"><strong>Mẫu:</strong> ' + esc(grp.template.sampleEn) + '<br><span class="vg-vi">' + esc(grp.template.sampleVi) + '</span></p>' +
            '</div>' +
            '</div></div></div>' +
            '</div>'
          );
        }).join('') +
        '</div>' +
        '</section>';
    }

    container.innerHTML = grammarHtml + vocabHtml;
    container.querySelectorAll('[data-u044]').forEach(window.TA1App.initAccordion);

    container.querySelectorAll('[data-vg-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        speakTerm(btn.dataset.vgSpeak);
      });
    });
    container.querySelectorAll('[data-vg-master]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.dataset.vgMaster;
        var isDone = toggleMastered(id, false);
        btn.classList.toggle('is-done', isDone);
        btn.setAttribute('aria-pressed', String(isDone));
        btn.textContent = isDone ? 'Đã thuộc' : 'Đánh dấu';
        var grpObj = getData().vocabGroups.find(function (g) {
          return g.items.some(function (it) { return it.id === id; });
        });
        if (grpObj) {
          var badge = container.querySelector('[data-vg-grp-count="' + grpObj.id + '"]');
          if (badge) {
            var shown = filtered.vocabGroups.find(function (g) { return g.id === grpObj.id; }) || grpObj;
            var cnt = shown.items.filter(function (it) { return Boolean(state.store.masteredCards[it.id]); }).length;
            badge.textContent = cnt + '/' + shown.items.length;
          }
        }
      });
    });
  }

  /* ===== Mode 2: Flashcards ===== */
  function renderFlashcards(container, filtered) {
    var esc = window.TA1App.escapeHtml;
    var groupBtns =
      '<button type="button" class="filter-btn" data-vg-fcgrp="all" aria-pressed="' + (state.fcGroupId === 'all') + '">Tất cả nhóm (' + filtered.flashcards.length + ')</button>' +
      filtered.vocabGroups.map(function (g) {
        return '<button type="button" class="filter-btn" data-vg-fcgrp="' + esc(g.id) + '" aria-pressed="' + (state.fcGroupId === g.id) + '">' + esc(g.code) + ' · ' + esc(g.title) + '</button>';
      }).join('');

    var deck = getDeck(filtered);
    if (deck.length > 0 && state.cardIndex >= deck.length) state.cardIndex = deck.length - 1;
    if (state.cardIndex < 0) state.cardIndex = 0;

    var srs = getSrs();
    var now = Date.now();
    var scopeCards = state.fcGroupId !== 'all'
      ? filtered.flashcards.filter(function (c) { return c.groupId === state.fcGroupId; })
      : filtered.flashcards;
    var srsDueCount = 0;
    var srsNewCount = 0;
    var srsStrongCount = 0;
    scopeCards.forEach(function (c) {
      var rec = state.store.srsCards[c.id];
      if (!rec || !rec.lastReviewedAt) srsNewCount++;
      else {
        if (srs && srs.isDue(rec, now)) srsDueCount++;
        if (srs && srs.isMastered(rec)) srsStrongCount++;
      }
    });

    var masteredInDeck = deck.filter(function (c) { return Boolean(state.store.masteredCards[c.id]); }).length;

    var toolbarHtml =
      '<div class="vg-fc-groups filter-row" role="group" aria-label="Chọn nhóm từ flashcard">' + groupBtns + '</div>' +
      '<div class="vg-srs-summary" role="status">' +
      '<span><strong>Đến hạn ôn:</strong> ' + srsDueCount + '</span>' +
      '<span><strong>Mới:</strong> ' + srsNewCount + '</span>' +
      '<span><strong>Vững (SM-2):</strong> ' + srsStrongCount + '/' + scopeCards.length + '</span>' +
      '</div>' +
      '<div class="vg-fc-bar">' +
      '<div class="vg-fc-toggles">' +
      '<button id="vg-fc-due" type="button" class="spk-mini-btn" aria-pressed="' + String(state.fcDueOnly) + '">Chỉ thẻ đến hạn (SM-2)</button>' +
      '<button id="vg-fc-unmastered" type="button" class="spk-mini-btn" aria-pressed="' + String(state.fcUnmasteredOnly) + '">Chỉ thẻ chưa thuộc</button>' +
      '<button id="vg-fc-shuffle" type="button" class="spk-mini-btn" aria-pressed="' + String(Boolean(state.fcShuffledOrder)) + '">' + (state.fcShuffledOrder ? 'Bỏ xáo trộn' : 'Xáo trộn') + '</button>' +
      '</div>' +
      '<span class="score-pill">' + (deck.length ? 'Thẻ ' + (state.cardIndex + 1) + ' / ' + deck.length : '0 thẻ') + ' · Đã thuộc ' + masteredInDeck + '/' + deck.length + '</span>' +
      '</div>';

    if (!deck.length) {
      var emptyMsg = state.fcDueOnly
        ? 'Bạn đã hoàn thành hết thẻ đến hạn SM-2 trong phạm vi này.'
        : (state.fcUnmasteredOnly
          ? 'Tuyệt vời! Bạn đã thuộc hết các thẻ trong bộ lọc hiện tại.'
          : 'Không có thẻ từ vựng nào khớp với từ khóa hiện tại.');
      container.innerHTML = toolbarHtml +
        '<div class="vg-empty">' +
        '<p>' + emptyMsg + '</p>' +
        ((state.fcUnmasteredOnly || state.fcDueOnly)
          ? '<button id="vg-fc-show-all" type="button" class="btn-secondary">Hiện lại toàn bộ thẻ</button>'
          : '') +
        '</div>';
      bindFlashcardToolbar(container, deck);
      var showAllBtn = document.getElementById('vg-fc-show-all');
      if (showAllBtn) {
        showAllBtn.addEventListener('click', function () {
          state.fcUnmasteredOnly = false;
          state.fcDueOnly = false;
          state.cardIndex = 0;
          renderContent();
        });
      }
      return;
    }

    var card = deck[state.cardIndex];
    var isMastered = Boolean(state.store.masteredCards[card.id]);
    var curRec = state.store.srsCards[card.id] || null;
    var preview = srs ? srs.previewIntervals(curRec, now) : { again: 'Hôm nay', hard: '1 ngày', good: '1 ngày', easy: '4 ngày' };

    var srsRowHtml = srs
      ? '<div class="vg-srs-row" role="group" aria-label="Đánh giá mức nhớ SM-2">' +
        '<button type="button" class="vg-srs-btn is-again" data-srs-rate="again"><span>1. Quên</span><small>' + esc(preview.again) + '</small></button>' +
        '<button type="button" class="vg-srs-btn is-hard" data-srs-rate="hard"><span>2. Khó</span><small>' + esc(preview.hard) + '</small></button>' +
        '<button type="button" class="vg-srs-btn is-good" data-srs-rate="good"><span>3. Tốt</span><small>' + esc(preview.good) + '</small></button>' +
        '<button type="button" class="vg-srs-btn is-easy" data-srs-rate="easy"><span>4. Dễ</span><small>' + esc(preview.easy) + '</small></button>' +
        '</div>' +
        '<p class="vg-srs-hint">Lật thẻ rồi bấm 1–4 (hoặc chọn nút bên trên) để SM-2 tự hẹn ngày ôn lại.</p>'
      : '';

    container.innerHTML = toolbarHtml +
      '<div class="vg-fc-stage">' +
      '<div id="vg-fc-card" class="vg-fc-card' + (state.cardFlipped ? ' is-flipped' : '') + '" role="button" tabindex="0" aria-pressed="' + String(state.cardFlipped) + '" aria-label="Thẻ từ vựng ' + esc(card.term) + '. Nhấn Space hoặc Enter để lật mặt.">' +
      '<div class="vg-fc-face vg-fc-front">' +
      '<div class="vg-fc-meta">' +
      '<span class="tag">Unit ' + card.unit + ' · ' + esc(card.groupCode) + '</span>' +
      (isMastered ? '<span class="score-pill is-done">Vững</span>' : '<span class="score-pill">' + (curRec && curRec.lastReviewedAt ? 'Ôn lại' : 'Mới') + '</span>') +
      '</div>' +
      '<div class="vg-fc-term">' + esc(card.term) + '</div>' +
      '<div class="vg-fc-ipa">' + esc(card.ipa) + ' · <span class="vg-fc-pos">' + esc(card.pos) + '</span></div>' +
      '<p class="vg-fc-hint">Chạm vào thẻ hoặc nhấn Space để xem nghĩa</p>' +
      '</div>' +
      '<div class="vg-fc-face vg-fc-back">' +
      '<div class="vg-fc-meta">' +
      '<span class="tag">' + esc(card.groupTitle) + '</span>' +
      '<span class="score-pill">' + esc(card.term) + '</span>' +
      '</div>' +
      '<div class="vg-fc-meaning">' + esc(card.meaningVi) + '</div>' +
      '<div class="vg-fc-ex">' +
      '<p><strong>' + esc(card.exampleEn) + '</strong></p>' +
      '<p class="vg-vi">' + esc(card.exampleVi) + '</p>' +
      '</div>' +
      '<p class="vg-fc-hint">Chạm vào thẻ để quay lại mặt tiếng Anh</p>' +
      '</div>' +
      '</div>' +
      srsRowHtml +
      '<div class="vg-fc-controls">' +
      '<button id="vg-fc-prev" type="button" class="btn-secondary"' + (deck.length <= 1 ? ' disabled' : '') + '>Thẻ trước</button>' +
      '<button id="vg-fc-speak" type="button" class="btn-link-open">Nghe</button>' +
      '<button id="vg-fc-flip" type="button" class="btn-link-open">Lật mặt</button>' +
      '<button id="vg-fc-next" type="button" class="btn-secondary"' + (deck.length <= 1 ? ' disabled' : '') + '>Thẻ tiếp</button>' +
      '</div>' +
      '</div>';

    bindFlashcardToolbar(container, deck);

    var cardEl = document.getElementById('vg-fc-card');
    function doFlip() {
      state.cardFlipped = !state.cardFlipped;
      cardEl.classList.toggle('is-flipped', state.cardFlipped);
      cardEl.setAttribute('aria-pressed', String(state.cardFlipped));
    }

    function applyRating(rating) {
      var rec = rateFlashcard(card.id, rating);
      if (!rec) return;
      var labelMap = { again: 'Quên', hard: 'Khó', good: 'Tốt', easy: 'Dễ' };
      var ivLabel = srs.formatIntervalVi(rec.interval);
      if (window.TA1App) {
        window.TA1App.toast(labelMap[rating] + ' · hẹn ôn lại: ' + ivLabel, { type: rating === 'again' ? 'info' : 'ok' });
      }
      state.cardFlipped = false;
      if (rating === 'again') {
        state.cardIndex = deck.length > 1 ? Math.min(state.cardIndex, deck.length - 1) : 0;
      } else if (!state.fcDueOnly && !state.fcUnmasteredOnly) {
        state.cardIndex = (state.cardIndex + 1) % deck.length;
      } else {
        state.cardIndex = 0;
      }
      renderContent();
    }

    cardEl.addEventListener('click', doFlip);
    cardEl.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        doFlip();
      }
    });
    document.getElementById('vg-fc-flip').addEventListener('click', doFlip);
    document.getElementById('vg-fc-speak').addEventListener('click', function () {
      speakTerm(card.term);
    });
    document.getElementById('vg-fc-prev').addEventListener('click', function () {
      state.cardIndex = (state.cardIndex - 1 + deck.length) % deck.length;
      state.cardFlipped = false;
      renderContent();
    });
    document.getElementById('vg-fc-next').addEventListener('click', function () {
      state.cardIndex = (state.cardIndex + 1) % deck.length;
      state.cardFlipped = false;
      renderContent();
    });
    container.querySelectorAll('[data-srs-rate]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyRating(btn.dataset.srsRate);
      });
    });

    state._activeApplyRating = applyRating;
  }

  function bindFlashcardToolbar(container, deck) {
    container.querySelectorAll('[data-vg-fcgrp]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.fcGroupId = btn.dataset.vgFcgrp;
        state.cardIndex = 0;
        state.cardFlipped = false;
        renderContent();
      });
    });
    var dueBtn = document.getElementById('vg-fc-due');
    if (dueBtn) {
      dueBtn.addEventListener('click', function () {
        state.fcDueOnly = !state.fcDueOnly;
        state.cardIndex = 0;
        state.cardFlipped = false;
        renderContent();
      });
    }
    var unmBtn = document.getElementById('vg-fc-unmastered');
    if (unmBtn) {
      unmBtn.addEventListener('click', function () {
        state.fcUnmasteredOnly = !state.fcUnmasteredOnly;
        state.cardIndex = 0;
        state.cardFlipped = false;
        renderContent();
      });
    }
    var shufBtn = document.getElementById('vg-fc-shuffle');
    if (shufBtn) {
      shufBtn.addEventListener('click', function () {
        if (state.fcShuffledOrder) {
          state.fcShuffledOrder = null;
          window.TA1App.toast('Đã quay về thứ tự ưu tiên SM-2', { type: 'info' });
        } else {
          state.fcShuffledOrder = shuffleArray(deck.map(function (c) { return c.id; }));
          window.TA1App.toast('Đã xáo trộn bộ thẻ', { type: 'info' });
        }
        state.cardIndex = 0;
        state.cardFlipped = false;
        renderContent();
      });
    }
  }

  /* ===== Mode 3: Quiz Sets, All Questions & Wrong/SRS ===== */
  function renderQuiz(container, filtered) {
    var esc = window.TA1App.escapeHtml;
    var data = getData();
    var quizSets = data.quizSets || [];
    var qById = {};
    (data.quizzes || []).forEach(function (q) { qById[q.id] = q; });
    var wrongMap = {};
    state.store.wrongQuizIds.forEach(function (id) { wrongMap[id] = true; });
    var srs = getSrs();

    var allQs = filtered.quizzes;
    var extraQs = allQs.filter(function (q) { return q.origin === 'extra'; });
    var wrongQs = allQs.filter(function (q) { return Boolean(wrongMap[q.id]); });
    if (srs && wrongQs.length > 1) {
      wrongQs = srs.sortCardsByPriority(wrongQs, state.store.quizSrs, Date.now());
    }

    var activeSet = quizSets.find(function (s) { return s.id === state.activeSetId; }) || quizSets[0] || null;
    var setQs = activeSet
      ? activeSet.questionIds.map(function (id) { return qById[id]; }).filter(Boolean)
      : [];

    var activeQs = state.quizScope === 'wrong'
      ? wrongQs
      : (state.quizScope === 'extra' ? extraQs : (state.quizScope === 'sets' ? setQs : allQs));

    function renderSetCard(s) {
      var isSel = activeSet && activeSet.id === s.id;
      var best = state.store.quizBest['set:' + s.id];
      var bestTxt = best ? (best.correct + '/' + best.total) : 'Chưa làm';
      return (
        '<button type="button" class="vg-set-btn' + (isSel ? ' is-active' : '') + '" data-vg-set="' + esc(s.id) + '" aria-pressed="' + String(isSel) + '">' +
        '<div class="vg-set-head"><span class="tag' + (s.group === 'extra' ? ' tag-extra' : '') + '">' + esc(s.code) + '</span><span class="score-pill' + (best ? ' is-done' : '') + '">' + esc(bestTxt) + '</span></div>' +
        '<strong class="vg-set-title">' + esc(s.title) + '</strong>' +
        '<span class="vg-set-desc">' + esc(s.desc) + '</span>' +
        '</button>'
      );
    }

    var setsGridHtml = '';
    if (state.quizScope === 'sets' && quizSets.length) {
      var baseSets = quizSets.filter(function (s) { return s.group === 'base'; });
      var extraSets = quizSets.filter(function (s) { return s.group !== 'base'; });
      setsGridHtml =
        (baseSets.length
          ? '<p class="vg-set-group-title">I. Bộ đề nền ban đầu (Đợt 1)</p>' +
            '<div class="vg-set-grid" role="group" aria-label="Bộ đề nền ban đầu">' + baseSets.map(renderSetCard).join('') + '</div>'
          : '') +
        (extraSets.length
          ? '<p class="vg-set-group-title">II. Bộ đề luyện thêm mở rộng (Đợt 2 · ' + extraSets.length + ' bộ)</p>' +
            '<div class="vg-set-grid" role="group" aria-label="Bộ đề luyện thêm mở rộng">' + extraSets.map(renderSetCard).join('') + '</div>'
          : '');
    }

    var scopeBar =
      '<div class="vg-quiz-bar">' +
      '<div class="filter-row" role="group" aria-label="Chọn bộ câu hỏi" style="margin-bottom:0">' +
      '<button type="button" class="filter-btn" data-vg-qscope="sets" aria-pressed="' + (state.quizScope === 'sets') + '">Bộ đề (' + quizSets.length + ')</button>' +
      '<button type="button" class="filter-btn" data-vg-qscope="extra" aria-pressed="' + (state.quizScope === 'extra') + '">Chỉ câu tạo thêm (' + extraQs.length + ')</button>' +
      '<button type="button" class="filter-btn" data-vg-qscope="wrong" aria-pressed="' + (state.quizScope === 'wrong') + '">Câu sai / SRS (' + wrongQs.length + ')</button>' +
      '<button type="button" class="filter-btn" data-vg-qscope="all" aria-pressed="' + (state.quizScope === 'all') + '">Tất cả câu (' + allQs.length + ')</button>' +
      '</div>' +
      '</div>' +
      setsGridHtml;

    if (!activeQs.length) {
      container.innerHTML = scopeBar +
        '<div class="vg-empty">' +
        '<p>' + (state.quizScope === 'wrong'
          ? 'Bạn không có câu nào làm sai trong phạm vi đang lọc. Tiếp tục phát huy!'
          : 'Không tìm thấy câu hỏi nào khớp với từ khóa hiện tại.') + '</p>' +
        (state.quizScope === 'wrong'
          ? '<button id="vg-q-back-all" type="button" class="btn-secondary">Quay về Bộ đề</button>'
          : '') +
        '</div>';
      bindQuizScope(container);
      var backBtn = document.getElementById('vg-q-back-all');
      if (backBtn) {
        backBtn.addEventListener('click', function () {
          state.quizScope = 'sets';
          state.quizResult = null;
          renderContent();
        });
      }
      return;
    }

    var summaryHtml = '';
    var detailById = {};
    if (state.quizResult) {
      state.quizResult.details.forEach(function (d) { detailById[d.id] = d; });
      summaryHtml =
        '<div class="score-summary" role="status" aria-live="polite">' +
        '<div class="score-summary-head">' +
        '<span class="score-big">' + state.quizResult.correct + ' / ' + state.quizResult.total + ' câu đúng</span>' +
        '<span class="score-ten">Thang 10: ' + state.quizResult.scoreTen.toFixed(1) + '</span>' +
        '</div>' +
        '<div class="score-breakdown">' +
        '<span>Đúng: ' + state.quizResult.correct + '</span>' +
        '<span>Sai/Bỏ trống: ' + state.quizResult.wrongIds.length + '</span>' +
        '<span>Tổng câu sai đang lưu: ' + state.store.wrongQuizIds.length + '</span>' +
        '</div>' +
        '</div>';
    }

    var listHtml = activeQs.map(function (q, i) {
      var res = detailById[q.id];
      var picked = state.quizAnswers[q.id];
      var rowCls = 'vg-q-item';
      if (res) rowCls += res.isCorrect ? ' is-correct' : ' is-wrong';
      var wasWrong = Boolean(wrongMap[q.id]);

      var optsHtml = q.options.map(function (opt, idx) {
        var isSel = picked === idx;
        var optCls = 'vg-opt';
        if (isSel) optCls += ' is-selected';
        if (res && idx === q.answer) optCls += ' is-key';
        return (
          '<label class="' + optCls + '">' +
          '<input type="radio" name="vg-q-' + esc(q.id) + '" value="' + idx + '"' + (isSel ? ' checked' : '') + '>' +
          '<span class="vg-opt-letter">' + LETTERS[idx] + '</span>' +
          '<span class="vg-opt-text">' + esc(opt) + '</span>' +
          '</label>'
        );
      }).join('');

      return (
        '<li class="' + rowCls + '">' +
        '<div class="vg-q-head">' +
        '<span class="q-label-num">Câu ' + (i + 1) + '</span>' +
        '<span class="tag">U' + q.unit + ' · ' + esc(q.topicRef) + ' · ' + (q.category === 'grammar' ? 'Grammar' : 'Vocab') + '</span>' +
        '<span class="tag' + (q.origin === 'extra' ? ' tag-extra' : '') + '">' + (q.origin === 'extra' ? 'Luyện thêm' : 'Nền') + '</span>' +
        (wasWrong && !res ? '<span class="score-pill vg-pill-wrong">Từng sai</span>' : '') +
        '</div>' +
        '<p class="vg-q-prompt">' + esc(q.prompt) + '</p>' +
        '<div class="vg-opt-group" role="radiogroup" aria-label="Câu ' + (i + 1) + '">' + optsHtml + '</div>' +
        (res
          ? '<p class="q-feedback ' + (res.isCorrect ? 'is-ok' : 'is-bad') + '">' +
            (res.isCorrect ? 'Chính xác! ' : 'Đáp án đúng: ' + LETTERS[q.answer] + '. ') +
            esc(q.explanationVi) + '</p>'
          : '') +
        '</li>'
      );
    }).join('');

    var actionsHtml =
      '<div class="runner-actions">' +
      '<div class="ux u002" data-state="idle" data-u002>' +
      '<div class="u002-mag">' +
      '<button id="vg-q-submit" class="u002-btn" type="button">' +
      '<span class="u002-fill" aria-hidden="true"></span>' +
      '<span class="u002-txt"><span>Chấm điểm (' + activeQs.length + ' câu)</span><span aria-hidden="true">Đã chấm xong</span></span>' +
      '<span class="u002-orb" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>' +
      '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>' +
      '</span>' +
      '</button>' +
      '</div>' +
      '</div>' +
      '<button id="vg-q-reset" type="button" class="btn-secondary">Làm lại</button>' +
      (state.store.wrongQuizIds.length > 0
        ? '<button id="vg-q-clear-wrong" type="button" class="btn-secondary">Xóa danh sách câu sai</button>'
        : '') +
      '</div>';

    container.innerHTML = scopeBar + summaryHtml + '<ol class="q-list vg-q-list">' + listHtml + '</ol>' + actionsHtml;
    bindQuizScope(container);

    container.querySelectorAll('input[type="radio"]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var qId = inp.name.replace(/^vg-q-/, '');
        state.quizAnswers[qId] = Number(inp.value);
        var group = inp.closest('.vg-opt-group');
        if (group) {
          group.querySelectorAll('.vg-opt').forEach(function (lbl) {
            lbl.classList.toggle('is-selected', lbl.contains(inp));
          });
        }
      });
    });

    container.querySelectorAll('[data-u002]').forEach(window.TA1App.bindMagneticButton);

    document.getElementById('vg-q-submit').addEventListener('click', function () {
      var res = gradeQuiz(activeQs, state.quizAnswers, state.store.wrongQuizIds);
      state.quizResult = res;
      state.store.wrongQuizIds = res.nextWrongIds;
      if (srs) {
        var now = Date.now();
        var nextQuizSrs = state.store.quizSrs;
        res.details.forEach(function (d) {
          nextQuizSrs = srs.recordQuizOutcome(nextQuizSrs, d.id, d.isCorrect, now);
        });
        state.store.quizSrs = nextQuizSrs;
      }
      var bestKey = state.quizScope === 'sets' && activeSet
        ? ('set:' + activeSet.id)
        : (state.quizScope + ':' + state.unitFilter);
      var prevBest = state.store.quizBest[bestKey];
      if (!prevBest || res.correct > prevBest.correct || prevBest.total !== res.total) {
        state.store.quizBest[bestKey] = { correct: res.correct, total: res.total };
      }
      saveStore(state.store);
      updateHeaderStats();
      renderContent();
      window.TA1App.toast('Đã chấm: ' + res.correct + '/' + res.total + ' câu (' + res.scoreTen.toFixed(1) + ' điểm)', { type: res.wrongIds.length === 0 ? 'ok' : 'info' });
    });

    document.getElementById('vg-q-reset').addEventListener('click', function () {
      activeQs.forEach(function (q) { delete state.quizAnswers[q.id]; });
      state.quizResult = null;
      renderContent();
    });

    var clearWrongBtn = document.getElementById('vg-q-clear-wrong');
    if (clearWrongBtn) {
      clearWrongBtn.addEventListener('click', function () {
        var prevWrong = state.store.wrongQuizIds.slice();
        state.store.wrongQuizIds = [];
        saveStore(state.store);
        updateHeaderStats();
        renderContent();
        window.TA1App.toast('Đã xóa danh sách câu sai', {
          type: 'info',
          undoLabel: 'Hoàn tác',
          onUndo: function () {
            state.store.wrongQuizIds = prevWrong;
            saveStore(state.store);
            updateHeaderStats();
            renderContent();
          }
        });
      });
    }
  }

  function bindQuizScope(container) {
    container.querySelectorAll('[data-vg-qscope]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.dataset.vgQscope;
        if (state.quizScope === next) return;
        state.quizScope = next;
        state.quizResult = null;
        renderContent();
      });
    });
    container.querySelectorAll('[data-vg-set]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.dataset.vgSet;
        if (state.activeSetId === next && state.quizScope === 'sets') return;
        state.activeSetId = next;
        state.quizScope = 'sets';
        state.quizResult = null;
        renderContent();
      });
    });
  }

  /* ===== Main Content Dispatcher ===== */
  function renderContent() {
    var container = document.getElementById('vg-content');
    if (!container || !window.TA1App) return;
    var filtered = filterData(getData(), state.unitFilter, state.query);
    if (state.mode === 'study') renderStudy(container, filtered);
    else if (state.mode === 'flashcard') renderFlashcards(container, filtered);
    else renderQuiz(container, filtered);
  }

  function onLeaveTab() {
    stopTts();
  }

  rootObj.TA1VocabGrammar = {
    normalizeQuery: normalizeQuery,
    filterData: filterData,
    gradeQuiz: gradeQuiz,
    onLeaveTab: onLeaveTab
  };

  if (typeof document !== 'undefined') {
    function boot() {
      if (!document.getElementById('vocab-root')) return;
      state.store = loadStore();
      renderShell();
      renderContent();
      document.addEventListener('keydown', function (e) {
        if (state.mode !== 'flashcard' || !state.cardFlipped || typeof state._activeApplyRating !== 'function') return;
        var panel = document.getElementById('panel-vocab');
        if (!panel || panel.hidden) return;
        var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;
        var keyMap = { '1': 'again', '2': 'hard', '3': 'good', '4': 'easy' };
        if (keyMap[e.key]) {
          e.preventDefault();
          state._activeApplyRating(keyMap[e.key]);
        }
      });
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }
})();
