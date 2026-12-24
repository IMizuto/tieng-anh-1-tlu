/* Mô-đun Reading & Writing + Thi thử Cuối kỳ (50–55 phút) — ENGL112
 * Lưu nháp bài viết, checklist & lịch sử thi thử cục bộ tại localStorage['ta1_final_v1'] (Zero-PII).
 * Export pure helpers trên (window|globalThis).TA1Final để kiểm thử Node.js.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'ta1_final_v1';
  var LETTERS = ['A', 'B', 'C', 'D'];
  var WORD_MIN = 35;
  var WORD_MAX = 45;
  var rootObj = typeof window !== 'undefined' ? window : globalThis;

  /* ===== Pure Helpers (Node-testable) ===== */
  function countWords(text) {
    var s = String(text == null ? '' : text).trim();
    if (!s) return 0;
    return s.split(/\s+/).length;
  }

  function evaluateWordCount(count) {
    var n = Math.max(0, Math.floor(Number(count) || 0));
    if (n < WORD_MIN) {
      return {
        count: n,
        status: 'short',
        label: n === 0 ? 'Chưa viết (mục tiêu 35–45 từ)' : 'Thiếu ' + (WORD_MIN - n) + ' từ (mục tiêu 35–45 từ)'
      };
    }
    if (n > WORD_MAX) {
      return {
        count: n,
        status: 'long',
        label: 'Vượt quá ' + (n - WORD_MAX) + ' từ (nên gọn trong 35–45 từ)'
      };
    }
    return {
      count: n,
      status: 'ok',
      label: 'Đạt chuẩn 35–45 từ (' + n + ' từ)'
    };
  }

  function normalizeTransform(raw) {
    var s = String(raw == null ? '' : raw)
      .trim()
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, ' ')
      .replace(/[.!]+$/g, '')
      .trim();
    if (!s) return '';

    var pairs = [
      [/\bhasn't\b/g, 'has not'],
      [/\bhaven't\b/g, 'have not'],
      [/\bdidn't\b/g, 'did not'],
      [/\bisn't\b/g, 'is not'],
      [/\baren't\b/g, 'are not'],
      [/\bwasn't\b/g, 'was not'],
      [/\bweren't\b/g, 'were not'],
      [/\bdoesn't\b/g, 'does not'],
      [/\bdon't\b/g, 'do not'],
      [/\b've\b/g, ' have'],
      [/\b's not\b/g, ' is not']
    ];
    for (var i = 0; i < pairs.length; i++) {
      s = s.replace(pairs[i][0], pairs[i][1]);
    }
    return s.replace(/\s+/g, ' ').trim();
  }

  function gradeTransformation(userInput, item) {
    var norm = normalizeTransform(userInput);
    if (!norm || !item) return false;
    var accepted = Array.isArray(item.accepted) ? item.accepted : [];
    for (var i = 0; i < accepted.length; i++) {
      var acc = accepted[i];
      if (normalizeTransform(acc) === norm) return true;
      var full = [item.leadIn || '', acc, item.tail || ''].join(' ');
      if (normalizeTransform(full) === norm) return true;
    }
    if (item.sampleAnswer && normalizeTransform(item.sampleAnswer) === norm) return true;
    return false;
  }

  function formatTimer(seconds) {
    var s = Math.max(0, Math.floor(Number(seconds) || 0));
    var m = Math.floor(s / 60);
    var rem = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (rem < 10 ? '0' : '') + rem;
  }

  function gradeFullExam(exam, answersMap, writingText, checksArr) {
    var ans = answersMap && typeof answersMap === 'object' ? answersMap : {};
    var details = {};

    function countMcq(list) {
      var ok = 0;
      (list || []).forEach(function (q) {
        var raw = ans[q.id];
        var picked = raw !== undefined && raw !== null && raw !== '' ? Number(raw) : -1;
        var isOk = picked === q.answer;
        if (isOk) ok++;
        details[q.id] = { kind: 'mcq', selected: picked, answer: q.answer, isCorrect: isOk };
      });
      return { correct: ok, total: (list || []).length };
    }

    var partA = countMcq(exam.partA);
    var notices = countMcq(exam.partB.notices);
    var article = countMcq(exam.partB.article.questions);
    var cloze = countMcq(exam.partB.cloze.questions);

    var trOk = 0;
    (exam.partC.transformations || []).forEach(function (t) {
      var val = ans[t.id] || '';
      var isOk = gradeTransformation(val, t);
      if (isOk) trOk++;
      details[t.id] = { kind: 'transform', value: val, isCorrect: isOk };
    });
    var transform = { correct: trOk, total: (exam.partC.transformations || []).length };

    var autoCorrect = partA.correct + notices.correct + article.correct + cloze.correct + transform.correct;
    var autoTotal = partA.total + notices.total + article.total + cloze.total + transform.total;
    var autoScoreTen = autoTotal > 0 ? Math.round((autoCorrect / autoTotal) * 100) / 10 : 0;

    var wc = countWords(writingText);
    var wordInfo = evaluateWordCount(wc);
    var checksDone = Array.isArray(checksArr) ? checksArr.filter(Boolean).length : 0;

    return {
      autoCorrect: autoCorrect,
      autoTotal: autoTotal,
      autoScoreTen: autoScoreTen,
      breakdown: {
        partA: partA,
        notices: notices,
        article: article,
        cloze: cloze,
        transform: transform
      },
      wordInfo: wordInfo,
      checksDone: checksDone,
      checksTotal: 5,
      details: details
    };
  }

  /* ===== Storage ===== */
  function loadStore() {
    if (typeof localStorage === 'undefined') {
      return { drafts: {}, checks: {}, history: [] };
    }
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var p = raw ? JSON.parse(raw) : {};
      return {
        drafts: p && p.drafts && typeof p.drafts === 'object' ? p.drafts : {},
        checks: p && p.checks && typeof p.checks === 'object' ? p.checks : {},
        history: p && Array.isArray(p.history) ? p.history : []
      };
    } catch (e) {
      return { drafts: {}, checks: {}, history: [] };
    }
  }

  function saveStore(store) {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        drafts: store.drafts,
        checks: store.checks,
        history: store.history.slice(0, 20),
        updatedAt: new Date().toISOString()
      }));
    } catch (e) { /* storage disabled or full */ }
  }

  /* ===== Shared State ===== */
  var state = {
    store: { drafts: {}, checks: {}, history: [] },
    // RW practice tab
    rwExamId: 'exam-1',
    rwSubTab: 'notices', // 'notices' | 'article' | 'cloze' | 'writing'
    rwAnswers: {},
    rwGraded: {}, // { [examId+'_'+subTab]: true }
    // Mock exam tab
    mockExamId: 'exam-1',
    mockMinutes: 50,
    mockTimeLeft: 50 * 60,
    mockTimerId: 0,
    mockPart: 'partA', // 'partA' | 'partB' | 'partC'
    mockAnswers: {},
    mockResult: null
  };

  function getData() {
    return rootObj.TA1_FINAL_EXAM_DATA || { transformTemplates: [], writingTemplates: [], writingChecklist: [], exams: [] };
  }

  function getExam(id) {
    var exams = getData().exams || [];
    for (var i = 0; i < exams.length; i++) {
      if (exams[i].id === id) return exams[i];
    }
    return exams[0] || null;
  }

  function isReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* ===== Reusable UI Render Helpers ===== */
  function renderMcqListHtml(questions, answersMap, graded, prefix) {
    var esc = window.TA1App.escapeHtml;
    return '<ol class="q-list vg-q-list">' + questions.map(function (q, i) {
      var picked = answersMap[q.id];
      var isOk = graded && picked === q.answer;
      var rowCls = 'vg-q-item' + (graded ? (isOk ? ' is-correct' : ' is-wrong') : '');
      var opts = q.options.map(function (opt, idx) {
        var sel = picked === idx;
        var cls = 'vg-opt' + (sel ? ' is-selected' : '') + (graded && idx === q.answer ? ' is-key' : '');
        return (
          '<label class="' + cls + '">' +
          '<input type="radio" name="' + prefix + '-' + esc(q.id) + '" data-q-id="' + esc(q.id) + '" value="' + idx + '"' + (sel ? ' checked' : '') + '>' +
          '<span class="vg-opt-letter">' + LETTERS[idx] + '</span>' +
          '<span class="vg-opt-text">' + esc(opt) + '</span>' +
          '</label>'
        );
      }).join('');
      return (
        '<li class="' + rowCls + '">' +
        '<div class="vg-q-head"><span class="q-label-num">Câu ' + (i + 1) + '</span></div>' +
        '<p class="vg-q-prompt">' + esc(q.prompt) + '</p>' +
        '<div class="vg-opt-group" role="radiogroup" aria-label="Câu ' + (i + 1) + '">' + opts + '</div>' +
        (graded
          ? '<p class="q-feedback ' + (isOk ? 'is-ok' : 'is-bad') + '">' +
            (isOk ? 'Chính xác! ' : 'Đáp án đúng: ' + LETTERS[q.answer] + '. ') +
            esc(q.explanationVi) + '</p>'
          : '') +
        '</li>'
      );
    }).join('') + '</ol>';
  }

  function renderNoticesHtml(notices, answersMap, graded, prefix) {
    var esc = window.TA1App.escapeHtml;
    return '<ol class="q-list vg-q-list">' + notices.map(function (n, i) {
      var picked = answersMap[n.id];
      var isOk = graded && picked === n.answer;
      var rowCls = 'vg-q-item' + (graded ? (isOk ? ' is-correct' : ' is-wrong') : '');
      var opts = n.options.map(function (opt, idx) {
        var sel = picked === idx;
        var cls = 'vg-opt' + (sel ? ' is-selected' : '') + (graded && idx === n.answer ? ' is-key' : '');
        return (
          '<label class="' + cls + '">' +
          '<input type="radio" name="' + prefix + '-' + esc(n.id) + '" data-q-id="' + esc(n.id) + '" value="' + idx + '"' + (sel ? ' checked' : '') + '>' +
          '<span class="vg-opt-letter">' + LETTERS[idx] + '</span>' +
          '<span class="vg-opt-text">' + esc(opt) + '</span>' +
          '</label>'
        );
      }).join('');
      return (
        '<li class="' + rowCls + '">' +
        '<div class="vg-q-head"><span class="q-label-num">Biển ' + (i + 1) + '</span></div>' +
        '<div class="rw-notice-card">' +
        '<div class="rw-notice-head">' + esc(n.header) + '</div>' +
        '<p class="rw-notice-body">' + esc(n.body) + '</p>' +
        '</div>' +
        '<div class="rw-notice-opts" role="radiogroup" aria-label="Biển báo ' + (i + 1) + '">' + opts + '</div>' +
        (graded
          ? '<p class="q-feedback ' + (isOk ? 'is-ok' : 'is-bad') + '">' +
            (isOk ? 'Chính xác! ' : 'Đáp án đúng: ' + LETTERS[n.answer] + '. ') +
            esc(n.explanationVi) + '</p>'
          : '') +
        '</li>'
      );
    }).join('') + '</ol>';
  }

  function renderArticle058Html(article, uid) {
    var esc = window.TA1App.escapeHtml;
    var sectionsHtml = article.sections.map(function (sec) {
      return (
        '<h4 data-chip="' + esc(sec.chip) + '">' + esc(sec.heading) + '</h4>' +
        sec.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('')
      );
    }).join('');
    return (
      '<article id="' + uid + '" class="ux u058" data-u058 aria-label="Bài đọc có thanh tiến độ">' +
      '<span class="u058-bar" aria-hidden="true"></span>' +
      '<div class="u058-head">' +
      '<div><small>' + esc(article.meta) + '</small><b>' + esc(article.title) + '</b></div>' +
      '<span class="u058-ring" role="progressbar" aria-label="Tiến độ đọc bài" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
      '<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="t" cx="24" cy="24" r="20"/><circle class="p" cx="24" cy="24" r="20" pathLength="100"/></svg>' +
      '<span aria-hidden="true">0%</span>' +
      '<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4L18 8"/></svg></i>' +
      '</span>' +
      '</div>' +
      '<nav class="u058-toc" aria-label="Mục lục bài đọc"></nav>' +
      '<div class="u058-body" tabindex="0" aria-label="Nội dung bài đọc">' +
      sectionsHtml +
      '<div class="u058-end">Bạn đã đọc hết bài · Chọn đáp án cho 5 câu hỏi bên dưới</div>' +
      '</div>' +
      '</article>'
    );
  }

  function initArticle058(root) {
    if (!root || root.dataset.u058Bound === '1') return;
    root.dataset.u058Bound = '1';
    var body = root.querySelector('.u058-body');
    var toc = root.querySelector('.u058-toc');
    var ring = root.querySelector('.u058-ring');
    var pct = ring ? ring.querySelector('span') : null;
    if (!body || !toc || !ring || !pct) return;

    var hs = Array.prototype.slice.call(body.querySelectorAll('h4'));
    var btns = hs.map(function (h) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = h.dataset.chip || h.textContent;
      b.setAttribute('aria-label', 'Chuyển tới đoạn ' + h.textContent);
      b.addEventListener('click', function () {
        body.scrollTo({ top: Math.max(0, h.offsetTop - 8), behavior: isReducedMotion() ? 'auto' : 'smooth' });
      });
      toc.appendChild(b);
      return b;
    });

    function mark(i) {
      btns.forEach(function (b, k) { b.setAttribute('aria-current', String(k === i)); });
    }

    function sync() {
      var max = body.scrollHeight - body.clientHeight;
      var p = max > 0 ? Math.min(1, body.scrollTop / max) : 1;
      root.style.setProperty('--p', p.toFixed(4));
      ring.style.setProperty('--p', p.toFixed(4));
      var percent = Math.round(p * 100);
      pct.textContent = percent + '%';
      ring.setAttribute('aria-valuenow', String(percent));
      root.classList.toggle('is-done', p > 0.96);
      var i = 0;
      hs.forEach(function (h, k) { if (h.offsetTop - 52 <= body.scrollTop) i = k; });
      if (p > 0.96) i = hs.length - 1;
      mark(i);
    }

    body.addEventListener('scroll', sync, { passive: true });
    sync();
  }

  function renderTransformsHtml(items, answersMap, graded, prefix) {
    var esc = window.TA1App.escapeHtml;
    return '<ol class="q-list">' + items.map(function (t, i) {
      var val = answersMap[t.id] || '';
      var isOk = graded && gradeTransformation(val, t);
      var cls = 'q-row-fill' + (graded ? (isOk ? ' is-correct' : ' is-wrong') : '');
      return (
        '<li class="' + cls + '">' +
        '<div class="vg-q-head"><span class="q-label-num">Câu ' + (i + 1) + '</span><span class="tag">' + esc(t.type) + '</span></div>' +
        '<p class="rw-orig">' + esc(t.original) + '</p>' +
        '<div class="q-fill-control">' +
        '<span class="affix">' + esc(t.leadIn) + '</span>' +
        '<input class="fill-input" type="text" data-tr-id="' + esc(t.id) + '" name="' + prefix + '-' + esc(t.id) + '" value="' + esc(val) + '" placeholder="Nhập phần cần điền..." autocomplete="off" aria-label="Câu viết lại ' + (i + 1) + '">' +
        (t.tail ? '<span class="affix">' + esc(t.tail) + '</span>' : '') +
        '</div>' +
        (graded
          ? '<p class="q-feedback ' + (isOk ? 'is-ok' : 'is-bad') + '">' +
            (isOk ? 'Chính xác! ' : 'Gợi ý đáp án: <strong>' + esc(t.sampleAnswer) + '</strong>. ') +
            esc(t.explanationVi) + '</p>'
          : '') +
        '</li>'
      );
    }).join('') + '</ol>';
  }

  function renderReadingOutlineHtml(subTab) {
    var esc = window.TA1App.escapeHtml;
    var outlines = getData().readingOutlines || {};
    var o = outlines[subTab];
    if (!o || !Array.isArray(o.steps) || !o.steps.length) return '';
    var stepsHtml = o.steps.map(function (st) {
      return (
        '<li class="rw-outline-step">' +
        '<strong>' + esc(st.num) + '. ' + esc(st.label) + ':</strong> ' +
        '<span>' + esc(st.detail) + '</span>' +
        '</li>'
      );
    }).join('');
    return (
      '<section class="template-box rw-outline-box" aria-label="' + esc(o.title) + '">' +
      '<div class="ux u044" data-u044>' +
      '<div class="u044-it">' +
      '<button class="u044-q" type="button" aria-expanded="false">' +
      '<span class="u044-n">DY</span>' +
      '<span class="u044-t">' + esc(o.title) + '</span>' +
      '<span class="u044-pm" aria-hidden="true"></span>' +
      '</button>' +
      '<div class="u044-body" role="region"><div><div class="u044-a">' +
      '<ol class="rw-outline-list">' + stepsHtml + '</ol>' +
      '<p class="part-note"><strong>Tránh bẫy:</strong> ' + esc(o.pitfallVi) + '</p>' +
      '<p class="u044-sample"><strong>Rà nhanh:</strong> ' + esc(o.checklistVi) + '</p>' +
      '</div></div></div>' +
      '</div></div></section>'
    );
  }

  function renderTransformTemplatesHtml() {
    var esc = window.TA1App.escapeHtml;
    var list = getData().transformTemplates || [];
    return (
      '<section class="template-box" aria-label="Mẫu chuyển đổi câu">' +
      '<div class="template-box-head"><span class="template-kicker">Mẫu để trả lời · Transformation</span></div>' +
      '<h3>3 dạng viết lại câu trọng tâm cuối kỳ ENGL112</h3>' +
      '<div class="ux u044" data-u044>' +
      list.map(function (tpl, idx) {
        var openCls = idx === 0 ? ' open' : '';
        var fHtml = tpl.formulas.map(function (f) { return '<li><code>' + esc(f) + '</code></li>'; }).join('');
        var eHtml = tpl.examples.map(function (ex) {
          return '<li><strong>' + esc(ex.from) + '</strong> → <em>' + esc(ex.to) + '</em><br><span class="vg-vi">' + esc(ex.noteVi) + '</span></li>';
        }).join('');
        return (
          '<div class="u044-it' + openCls + '">' +
          '<button class="u044-q" type="button" aria-expanded="' + (openCls ? 'true' : 'false') + '">' +
          '<span class="u044-n">' + esc(tpl.code) + '</span>' +
          '<span class="u044-t">' + esc(tpl.title) + ' <span class="vg-q-sub">· ' + esc(tpl.titleVi) + '</span></span>' +
          '<span class="u044-pm" aria-hidden="true"></span>' +
          '</button>' +
          '<div class="u044-body" role="region"><div><div class="u044-a">' +
          '<ul class="vg-formula-list">' + fHtml + '</ul>' +
          '<ul class="u044-list">' + eHtml + '</ul>' +
          '</div></div></div>' +
          '</div>'
        );
      }).join('') +
      '</div>' +
      '</section>'
    );
  }

  function renderWritingSectionHtml(writing, draftKey, prefix, includeTemplates) {
    var esc = window.TA1App.escapeHtml;
    var val = state.store.drafts[draftKey] || '';
    var savedChecks = state.store.checks[draftKey] || {};
    var checklist = getData().writingChecklist || [];
    var wc = evaluateWordCount(countWords(val));
    var templates = getData().writingTemplates || [];

    var tplBtns = '<button type="button" class="spk-mini-btn" data-wr-tpl="exam">Khung đề này</button>' +
      templates.map(function (t) {
        return '<button type="button" class="spk-mini-btn" data-wr-tpl="' + esc(t.id) + '">' + esc(t.label.replace(' (35–45 từ)', '')) + '</button>';
      }).join('');

    var checkRows = checklist.map(function (item) {
      var checked = Boolean(savedChecks[item.id]);
      return (
        '<li><label class="u014-row">' +
        '<input class="u014-in" type="checkbox" data-wr-chk="' + esc(item.id) + '"' + (checked ? ' checked' : '') + '>' +
        '<span class="u014-box" aria-hidden="true"><svg viewBox="0 0 26 26"><path d="M7.5 13.5l3.8 3.8 7.4-8"/></svg></span>' +
        '<span class="u014-t">' + esc(item.text) + '</span>' +
        '<span class="u014-tag">' + esc(item.tag) + '</span>' +
        '</label></li>'
      );
    }).join('');

    var outlineItemHtml = Array.isArray(writing.outline) && writing.outline.length
      ? (
        '<div class="u044-it open">' +
        '<button class="u044-q" type="button" aria-expanded="true">' +
        '<span class="u044-n">00</span><span class="u044-t">Dàn ý 4 bước &amp; phân bổ 35–45 từ</span><span class="u044-pm" aria-hidden="true"></span>' +
        '</button>' +
        '<div class="u044-body" role="region"><div><div class="u044-a">' +
        '<ol class="rw-outline-list">' + writing.outline.map(function (st) {
          return (
            '<li class="rw-outline-step">' +
            '<div class="rw-outline-meta"><strong>' + esc(st.step) + '</strong>' +
            '<span class="tag">' + esc(st.words) + '</span>' +
            '<span class="score-pill">' + esc(st.tense) + '</span></div>' +
            '<span>' + esc(st.guideVi) + '</span>' +
            '</li>'
          );
        }).join('') + '</ol>' +
        '</div></div></div>' +
        '</div>'
      )
      : '';

    var sampleAcc = includeTemplates
      ? (
        '<section class="template-box" aria-label="Dàn ý, cụm gợi ý và bài mẫu Writing">' +
        '<div class="template-box-head"><span class="template-kicker">Mẫu để trả lời · ' + esc(writing.kind) + ' 35–45 từ</span></div>' +
        '<h3>Dàn ý 4 bước, cụm gợi ý &amp; bài viết mẫu hoàn chỉnh</h3>' +
        '<div class="ux u044" data-u044>' +
        outlineItemHtml +
        '<div class="u044-it">' +
        '<button class="u044-q" type="button" aria-expanded="false">' +
        '<span class="u044-n">01</span><span class="u044-t">Cụm từ gợi ý Anh–Việt</span><span class="u044-pm" aria-hidden="true"></span>' +
        '</button>' +
        '<div class="u044-body" role="region"><div><div class="u044-a">' +
        '<ul class="u044-list">' + writing.phrases.map(function (p) {
          return '<li><strong>' + esc(p.en) + '</strong> — ' + esc(p.vi) + '</li>';
        }).join('') + '</ul>' +
        '</div></div></div>' +
        '</div>' +
        '<div class="u044-it">' +
        '<button class="u044-q" type="button" aria-expanded="false">' +
        '<span class="u044-n">02</span><span class="u044-t">Bài mẫu hoàn chỉnh (' + countWords(writing.sampleEn) + ' từ)</span><span class="u044-pm" aria-hidden="true"></span>' +
        '</button>' +
        '<div class="u044-body" role="region"><div><div class="u044-a">' +
        '<p>' + esc(writing.sampleEn) + '</p>' +
        '<p class="u044-sample"><strong>Nghĩa tiếng Việt:</strong> ' + esc(writing.sampleVi) + '</p>' +
        '</div></div></div>' +
        '</div>' +
        '</div>' +
        '</section>'
      )
      : '';

    return (
      '<div class="rw-writing-block" data-wr-wrap="' + prefix + '" data-draft-key="' + esc(draftKey) + '">' +
      '<div class="rw-prompt-box">' +
      '<span class="tag">' + esc(writing.kind) + ' · 35–45 từ</span>' +
      '<h3 class="rw-prompt-title">' + esc(writing.title) + '</h3>' +
      '<p class="vg-vi">' + esc(writing.situationVi) + '</p>' +
      '<p style="margin:6px 0 4px;font-weight:700">' + esc(writing.promptEn) + '</p>' +
      '<ul class="spk-sub-list">' + writing.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
      '</div>' +
      '<div class="rw-tpl-bar"><span class="vg-vi" style="font-weight:700">Chèn khung mẫu:</span>' + tplBtns + '</div>' +
      '<div class="ux u028 rw-composer" id="' + prefix + '-composer">' +
      '<div class="u028-box">' +
      '<textarea id="' + prefix + '-ta" class="u028-ta" rows="4" placeholder="Viết bài của bạn (35–45 từ)..." aria-label="Ô soạn bài viết ' + esc(writing.kind) + '">' + esc(val) + '</textarea>' +
      '<div class="u028-foot">' +
      '<span id="' + prefix + '-wc-badge" class="rw-wc-badge is-' + wc.status + '" aria-live="polite">' + esc(wc.label) + '</span>' +
      '<div class="u028-meta">' +
      '<span id="' + prefix + '-wc-num" class="u028-count">' + wc.count + ' / ' + WORD_MAX + ' từ</span>' +
      '<span class="u028-ring" aria-hidden="true"><svg viewBox="0 0 30 30"><circle class="bg" cx="15" cy="15" r="12"/><circle class="fg" cx="15" cy="15" r="12"/></svg></span>' +
      '</div>' +
      '<button id="' + prefix + '-save" type="button" class="u028-send">Lưu nháp</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      (window.TA1AiGrader ? window.TA1AiGrader.renderPanelHtml(prefix, 'writing') : '') +
      '<div class="ux u014 rw-checklist" id="' + prefix + '-chk" data-u014>' +
      '<div class="u014-head">' +
      '<div><b>Checklist tự chấm Writing</b><span class="u014-sub" aria-live="polite"><span>Rà đủ 5 tiêu chí trước khi nộp</span><span>Đã hoàn thành đủ 5 tiêu chí</span></span></div>' +
      '<div class="u014-ring" aria-hidden="true">' +
      '<svg viewBox="0 0 48 48"><circle class="bg" cx="24" cy="24" r="20"/><circle class="fg" cx="24" cy="24" r="20"/></svg>' +
      '<span class="u014-num">0/5</span>' +
      '<span class="u014-done"><svg viewBox="0 0 16 16"><path d="M3.5 8.4l3 3 6-6.4"/></svg></span>' +
      '</div>' +
      '</div>' +
      '<ul class="u014-list">' + checkRows + '</ul>' +
      '</div>' +
      sampleAcc +
      '</div>'
    );
  }

  function growTa(ta) {
    if (!ta) return;
    ta.style.height = '112px';
    var next = Math.min(340, Math.max(112, ta.scrollHeight));
    ta.style.height = next + 'px';
    ta.style.overflowY = ta.scrollHeight > 340 ? 'auto' : 'hidden';
  }

  function bindWritingBlock(container, writing, draftKey, prefix, onChangeExtra) {
    var box = container.querySelector('[data-wr-wrap="' + prefix + '"]');
    if (!box) return;
    var ta = document.getElementById(prefix + '-ta');
    var composer = document.getElementById(prefix + '-composer');
    var badge = document.getElementById(prefix + '-wc-badge');
    var numEl = document.getElementById(prefix + '-wc-num');
    var saveBtn = document.getElementById(prefix + '-save');
    var chkRoot = document.getElementById(prefix + '-chk');

    function syncWc() {
      var info = evaluateWordCount(countWords(ta.value));
      var p = Math.min(1, info.count / WORD_MAX);
      if (composer) {
        composer.style.setProperty('--p', p.toFixed(3));
        composer.classList.toggle('is-goal', info.status === 'ok');
      }
      if (badge) {
        badge.textContent = info.label;
        badge.className = 'rw-wc-badge is-' + info.status;
      }
      if (numEl) numEl.textContent = info.count + ' / ' + WORD_MAX + ' từ';
      if (typeof onChangeExtra === 'function') onChangeExtra(info.count);
    }

    if (ta) {
      ta.addEventListener('input', function () {
        state.store.drafts[draftKey] = ta.value;
        growTa(ta);
        syncWc();
      });
      growTa(ta);
      syncWc();
    }

    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        state.store.drafts[draftKey] = ta.value;
        saveStore(state.store);
        window.TA1App.toast('Đã lưu nháp bài viết (' + countWords(ta.value) + ' từ)', { type: 'ok' });
      });
    }

    if (window.TA1AiGrader && ta) {
      window.TA1AiGrader.bindPanel(box, {
        prefix: prefix,
        mode: 'writing',
        getText: function () { return ta.value; },
        getContext: function () { return writing; },
        onApplyImproved: function (improved) {
          var prev = ta.value;
          ta.value = improved;
          state.store.drafts[draftKey] = improved;
          growTa(ta);
          syncWc();
          ta.focus();
          window.TA1App.toast('Đã thay bằng bản gợi ý từ AI', {
            type: 'ok',
            undoLabel: 'Hoàn tác',
            onUndo: function () {
              ta.value = prev;
              state.store.drafts[draftKey] = prev;
              growTa(ta);
              syncWc();
            }
          });
        }
      });
    }

    box.querySelectorAll('[data-wr-tpl]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tplId = btn.dataset.wrTpl;
        var text = '';
        if (tplId === 'exam') {
          text = writing.skeleton;
        } else {
          var found = (getData().writingTemplates || []).find(function (t) { return t.id === tplId; });
          if (found) text = found.skeleton;
        }
        if (!text) return;
        var prev = ta.value;
        ta.value = text;
        state.store.drafts[draftKey] = text;
        growTa(ta);
        syncWc();
        ta.focus();
        window.TA1App.toast('Đã chèn khung mẫu bài viết', {
          type: 'info',
          undoLabel: 'Hoàn tác',
          onUndo: function () {
            ta.value = prev;
            state.store.drafts[draftKey] = prev;
            growTa(ta);
            syncWc();
          }
        });
      });
    });

    if (chkRoot) {
      var ins = Array.prototype.slice.call(chkRoot.querySelectorAll('.u014-in'));
      var num = chkRoot.querySelector('.u014-num');
      function updateChk() {
        var n = ins.filter(function (el) { return el.checked; }).length;
        chkRoot.style.setProperty('--p', (n / Math.max(1, ins.length)).toFixed(3));
        if (num) num.textContent = n + '/' + ins.length;
        chkRoot.classList.toggle('is-all', n === ins.length);
      }
      ins.forEach(function (inp) {
        inp.addEventListener('change', function () {
          if (!state.store.checks[draftKey]) state.store.checks[draftKey] = {};
          state.store.checks[draftKey][inp.dataset.wrChk] = inp.checked;
          saveStore(state.store);
          updateChk();
        });
      });
      updateChk();
    }
  }

  function bindAnswerInputs(container, targetMap, onChange) {
    container.querySelectorAll('input[type="radio"][data-q-id]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        targetMap[inp.dataset.qId] = Number(inp.value);
        var grp = inp.closest('[role="radiogroup"]');
        if (grp) {
          grp.querySelectorAll('.vg-opt').forEach(function (lbl) {
            lbl.classList.toggle('is-selected', lbl.contains(inp));
          });
        }
        if (typeof onChange === 'function') onChange();
      });
    });
    container.querySelectorAll('input[data-tr-id]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        targetMap[inp.dataset.trId] = inp.value;
        if (typeof onChange === 'function') onChange();
      });
    });
  }

  function renderExamGroupsHtml(exams, activeId, dataAttr, ariaLabel) {
    var esc = window.TA1App.escapeHtml;
    var list = exams || [];
    var base = list.filter(function (ex) { return ex.group === 'base'; });
    var extra = list.filter(function (ex) { return ex.group !== 'base'; });
    function btns(arr, offset) {
      return arr.map(function (ex, i) {
        return '<button type="button" class="filter-btn" ' + dataAttr + '="' + esc(ex.id) + '" aria-pressed="' + (ex.id === activeId) + '">' + esc(ex.code) + ' · Đề ' + (offset + i + 1) + '</button>';
      }).join('');
    }
    return (
      '<div class="exam-groups" role="group" aria-label="' + esc(ariaLabel) + '">' +
      (base.length
        ? '<div class="exam-group-row"><span class="exam-group-label">Đề ban đầu (' + base.length + '):</span><div class="exam-group-btns">' + btns(base, 0) + '</div></div>'
        : '') +
      (extra.length
        ? '<div class="exam-group-row"><span class="exam-group-label">Đề luyện thêm (' + extra.length + '):</span><div class="exam-group-btns">' + btns(extra, base.length) + '</div></div>'
        : '') +
      '</div>'
    );
  }

  /* ===== TAB 1: #rw-root (Reading & Writing Standalone) ===== */
  function renderRw() {
    var root = document.getElementById('rw-root');
    if (!root || !window.TA1App) return;
    var esc = window.TA1App.escapeHtml;
    var data = getData();
    var exam = getExam(state.rwExamId);
    if (!exam) return;

    var gradedKey = exam.id + '_' + state.rwSubTab;
    var isGraded = Boolean(state.rwGraded[gradedKey]);

    var examButtons = renderExamGroupsHtml(data.exams, exam.id, 'data-rw-exam', 'Chọn bộ đề Reading & Writing');
    var originBadge = '<span class="tag' + (exam.group === 'extra' ? ' tag-extra' : '') + '">' + (exam.group === 'extra' ? 'Đề luyện thêm' : 'Đề ban đầu') + '</span>';

    var bodyHtml = '';
    if (state.rwSubTab === 'notices') {
      bodyHtml = renderNoticesHtml(exam.partB.notices, state.rwAnswers, isGraded, 'rw-n') +
        '<div class="runner-actions">' +
        '<div class="ux u002" data-state="idle" data-u002><div class="u002-mag"><button id="rw-grade-btn" class="u002-btn" type="button"><span class="u002-fill" aria-hidden="true"></span><span class="u002-txt"><span>Chấm Part 1 (5 câu)</span><span aria-hidden="true">Đã chấm xong</span></span><span class="u002-orb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span></button></div></div>' +
        '<button id="rw-reset-btn" type="button" class="btn-secondary">Làm lại</button>' +
        '</div>' +
        renderReadingOutlineHtml('notices');
    } else if (state.rwSubTab === 'article') {
      bodyHtml = renderArticle058Html(exam.partB.article, 'rw-article-058') +
        '<h3 class="rw-sub-title">Câu hỏi đọc hiểu (5 câu)</h3>' +
        renderMcqListHtml(exam.partB.article.questions, state.rwAnswers, isGraded, 'rw-a') +
        '<div class="runner-actions">' +
        '<div class="ux u002" data-state="idle" data-u002><div class="u002-mag"><button id="rw-grade-btn" class="u002-btn" type="button"><span class="u002-fill" aria-hidden="true"></span><span class="u002-txt"><span>Chấm Part 4 (5 câu)</span><span aria-hidden="true">Đã chấm xong</span></span><span class="u002-orb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span></button></div></div>' +
        '<button id="rw-reset-btn" type="button" class="btn-secondary">Làm lại</button>' +
        '</div>' +
        renderReadingOutlineHtml('article');
    } else if (state.rwSubTab === 'cloze') {
      bodyHtml =
        '<div class="rw-cloze-box">' +
        '<h3 class="rw-prompt-title">' + esc(exam.partB.cloze.title) + '</h3>' +
        '<p class="rw-cloze-text">' + esc(exam.partB.cloze.textWithGaps) + '</p>' +
        '</div>' +
        renderMcqListHtml(exam.partB.cloze.questions, state.rwAnswers, isGraded, 'rw-c') +
        '<div class="runner-actions">' +
        '<div class="ux u002" data-state="idle" data-u002><div class="u002-mag"><button id="rw-grade-btn" class="u002-btn" type="button"><span class="u002-fill" aria-hidden="true"></span><span class="u002-txt"><span>Chấm Part 5 (5 câu)</span><span aria-hidden="true">Đã chấm xong</span></span><span class="u002-orb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span></button></div></div>' +
        '<button id="rw-reset-btn" type="button" class="btn-secondary">Làm lại</button>' +
        '</div>' +
        renderReadingOutlineHtml('cloze');
    } else {
      bodyHtml =
        '<h2 class="vg-block-title" style="margin-bottom:8px">C1. Sentence Transformation (5 câu)</h2>' +
        renderTransformsHtml(exam.partC.transformations, state.rwAnswers, isGraded, 'rw-tr') +
        '<div class="runner-actions">' +
        '<div class="ux u002" data-state="idle" data-u002><div class="u002-mag"><button id="rw-grade-btn" class="u002-btn" type="button"><span class="u002-fill" aria-hidden="true"></span><span class="u002-txt"><span>Chấm Transformation (5 câu)</span><span aria-hidden="true">Đã chấm xong</span></span><span class="u002-orb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span></button></div></div>' +
        '<button id="rw-reset-btn" type="button" class="btn-secondary">Làm lại C1</button>' +
        '</div>' +
        renderTransformTemplatesHtml() +
        '<h2 class="vg-block-title" style="margin:28px 0 10px">C2. Note / Email / Postcard (35–45 từ)</h2>' +
        renderWritingSectionHtml(exam.partC.writing, exam.partC.writing.id, 'rw-wr', true);
    }

    root.innerHTML =
      '<div class="section-heading">' +
      '<span class="eyebrow">Cuối kỳ · PET Reading &amp; Writing</span>' +
      '<h1 class="section-title">Reading &amp; Writing</h1>' +
      '<p class="section-deck">6 bộ đề cuối kỳ hoàn chỉnh: luyện lẻ Reading (Part 1, Part 4 có thanh tiến độ đọc, Part 5), Sentence Transformation và Writing 35–45 từ kèm dàn ý 4 bước &amp; checklist tự chấm.</p>' +
      '</div>' +
      examButtons +
      '<p class="mock-exam-desc">' + originBadge + ' <strong>' + esc(exam.title) + '</strong> — ' + esc(exam.subtitle) + '</p>' +
      '<div class="part-tabs" role="tablist" aria-label="Chọn phần luyện">' +
      '<button type="button" class="part-tab" role="tab" data-rw-sub="notices" aria-selected="' + (state.rwSubTab === 'notices') + '">Part 1 · Notices</button>' +
      '<button type="button" class="part-tab" role="tab" data-rw-sub="article" aria-selected="' + (state.rwSubTab === 'article') + '">Part 4 · Article</button>' +
      '<button type="button" class="part-tab" role="tab" data-rw-sub="cloze" aria-selected="' + (state.rwSubTab === 'cloze') + '">Part 5 · Cloze</button>' +
      '<button type="button" class="part-tab" role="tab" data-rw-sub="writing" aria-selected="' + (state.rwSubTab === 'writing') + '">Writing (C1 &amp; C2)</button>' +
      '</div>' +
      bodyHtml;

    root.querySelectorAll('[data-rw-exam]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.rwExamId === btn.dataset.rwExam) return;
        state.rwExamId = btn.dataset.rwExam;
        renderRw();
      });
    });
    root.querySelectorAll('[data-rw-sub]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.rwSubTab === btn.dataset.rwSub) return;
        state.rwSubTab = btn.dataset.rwSub;
        renderRw();
      });
    });

    bindAnswerInputs(root, state.rwAnswers);
    root.querySelectorAll('[data-u002]').forEach(window.TA1App.bindMagneticButton);
    root.querySelectorAll('[data-u044]').forEach(window.TA1App.initAccordion);
    root.querySelectorAll('[data-u058]').forEach(initArticle058);

    if (state.rwSubTab === 'writing') {
      bindWritingBlock(root, exam.partC.writing, exam.partC.writing.id, 'rw-wr');
    }

    var gradeBtn = document.getElementById('rw-grade-btn');
    if (gradeBtn) {
      gradeBtn.addEventListener('click', function () {
        state.rwGraded[gradedKey] = true;
        var ok = 0;
        var tot = 5;
        if (state.rwSubTab === 'notices') {
          exam.partB.notices.forEach(function (q) { if (state.rwAnswers[q.id] === q.answer) ok++; });
        } else if (state.rwSubTab === 'article') {
          exam.partB.article.questions.forEach(function (q) { if (state.rwAnswers[q.id] === q.answer) ok++; });
        } else if (state.rwSubTab === 'cloze') {
          exam.partB.cloze.questions.forEach(function (q) { if (state.rwAnswers[q.id] === q.answer) ok++; });
        } else {
          exam.partC.transformations.forEach(function (t) { if (gradeTransformation(state.rwAnswers[t.id], t)) ok++; });
        }
        renderRw();
        window.TA1App.toast('Kết quả: ' + ok + '/' + tot + ' câu đúng', { type: ok === tot ? 'ok' : 'info' });
      });
    }

    var resetBtn = document.getElementById('rw-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        delete state.rwGraded[gradedKey];
        var ids = state.rwSubTab === 'notices'
          ? exam.partB.notices.map(function (q) { return q.id; })
          : state.rwSubTab === 'article'
            ? exam.partB.article.questions.map(function (q) { return q.id; })
            : state.rwSubTab === 'cloze'
              ? exam.partB.cloze.questions.map(function (q) { return q.id; })
              : exam.partC.transformations.map(function (q) { return q.id; });
        ids.forEach(function (id) { delete state.rwAnswers[id]; });
        renderRw();
      });
    }
  }

  /* ===== TAB 2: #mock-root (50–55 min Final Exam + JSON Backup) ===== */
  function stopMockTimer() {
    if (state.mockTimerId) {
      clearInterval(state.mockTimerId);
      state.mockTimerId = 0;
    }
  }

  function updateMockStatusDom() {
    var timerEl = document.getElementById('mock-timer');
    var toggleBtn = document.getElementById('mock-timer-toggle');
    var progEl = document.getElementById('mock-progress');
    if (timerEl) {
      timerEl.textContent = formatTimer(state.mockTimeLeft);
      timerEl.classList.toggle('is-warn', state.mockTimeLeft > 0 && state.mockTimeLeft <= 300);
      timerEl.classList.toggle('is-done', state.mockTimeLeft === 0);
    }
    if (toggleBtn) toggleBtn.textContent = state.mockTimerId ? 'Tạm dừng' : 'Bắt đầu tính giờ';
    if (progEl) {
      var exam = getExam(state.mockExamId);
      if (exam) {
        var answered = 0;
        exam.partA.concat(exam.partB.notices, exam.partB.article.questions, exam.partB.cloze.questions).forEach(function (q) {
          if (state.mockAnswers[q.id] !== undefined) answered++;
        });
        exam.partC.transformations.forEach(function (t) {
          if (String(state.mockAnswers[t.id] || '').trim()) answered++;
        });
        var wc = countWords(state.store.drafts['mock_' + exam.id] || '');
        progEl.textContent = answered + '/35 câu đã điền · ' + wc + ' từ Writing';
      }
    }
  }

  function submitMockExam(autoSubmit) {
    stopMockTimer();
    var exam = getExam(state.mockExamId);
    if (!exam) return;
    var draftKey = 'mock_' + exam.id;
    var writingText = state.store.drafts[draftKey] || '';
    var checksMap = state.store.checks[draftKey] || {};
    var checksArr = Object.keys(checksMap).map(function (k) { return checksMap[k]; });
    var res = gradeFullExam(exam, state.mockAnswers, writingText, checksArr);
    state.mockResult = res;

    state.store.history.unshift({
      examId: exam.id,
      code: exam.code,
      at: new Date().toISOString(),
      autoCorrect: res.autoCorrect,
      autoTotal: res.autoTotal,
      autoScoreTen: res.autoScoreTen,
      wordCount: res.wordInfo.count
    });
    saveStore(state.store);
    renderMock();
    window.TA1App.toast(
      (autoSubmit ? 'Hết giờ! Đã tự nộp bài: ' : 'Đã chấm bài thi thử: ') +
      res.autoCorrect + '/' + res.autoTotal + ' (' + res.autoScoreTen.toFixed(1) + ' điểm)',
      { type: res.autoCorrect >= 28 ? 'ok' : 'info' }
    );
  }

  function renderStorageSectionHtml() {
    var st = rootObj.TA1Storage;
    var sum = st ? st.getSummary() : { listeningTests: 0, speakingScripts: 0, vocabMastered: 0, vocabWrong: 0, finalAttempts: 0, finalDrafts: 0 };
    return (
      '<section class="template-box mock-storage-box" aria-label="Sao lưu và khôi phục dữ liệu cục bộ">' +
      '<div class="template-box-head"><span class="template-kicker">Zero-PII · 100% cục bộ trên trình duyệt</span></div>' +
      '<h3>Sao lưu &amp; Khôi phục tiến độ (Xuất / Nhập JSON)</h3>' +
      '<p class="vg-vi" style="margin:0 0 12px">Dữ liệu không gửi lên bất kỳ máy chủ nào (tuân thủ Luật 91/2025/QH15). Hãy xuất JSON định kỳ để chuyển tiến độ sang thiết bị khác.</p>' +
      '<ul class="mock-stats-list">' +
      '<li><strong>' + sum.listeningTests + '</strong> đề Listening đã chấm</li>' +
      '<li><strong>' + sum.speakingScripts + '</strong> kịch bản Speaking đã lưu</li>' +
      '<li><strong>' + sum.vocabMastered + '</strong> từ đã thuộc · <strong>' + sum.vocabWrong + '</strong> câu sai</li>' +
      '<li><strong>' + sum.finalAttempts + '</strong> lần thi thử · <strong>' + sum.finalDrafts + '</strong> bản nháp Writing</li>' +
      '</ul>' +
      '<div class="runner-actions" style="margin-top:14px;padding-top:12px">' +
      '<button id="st-export-btn" type="button" class="btn-link-open">Xuất JSON sao lưu</button>' +
      '<label class="btn-link-open rw-file-label">' +
      '<span>Nhập tệp JSON</span>' +
      '<input id="st-import-input" type="file" accept=".json,application/json">' +
      '</label>' +
      '<button id="st-clear-btn" type="button" class="btn-secondary">Xóa toàn bộ tiến độ</button>' +
      '</div>' +
      '<p id="st-status" class="spk-status-note" role="status" aria-live="polite" hidden></p>' +
      '</section>'
    );
  }

  function renderMock() {
    var root = document.getElementById('mock-root');
    if (!root || !window.TA1App) return;
    var esc = window.TA1App.escapeHtml;
    var data = getData();
    var exam = getExam(state.mockExamId);
    if (!exam) return;
    var draftKey = 'mock_' + exam.id;
    var graded = Boolean(state.mockResult);

    var examButtons = renderExamGroupsHtml(data.exams, exam.id, 'data-mock-exam', 'Chọn đề thi thử');
    var mockOriginBadge = '<span class="tag' + (exam.group === 'extra' ? ' tag-extra' : '') + '">' + (exam.group === 'extra' ? 'Đề luyện thêm' : 'Đề ban đầu') + '</span>';

    var timePlan = data.mockTimePlan || [];
    var timePlanHtml = timePlan.length
      ? (
        '<section class="template-box rw-outline-box" aria-label="Dàn ý phân bổ 50–55 phút làm trọn đề">' +
        '<div class="ux u044" data-u044>' +
        '<div class="u044-it">' +
        '<button class="u044-q" type="button" aria-expanded="false">' +
        '<span class="u044-n">55p</span>' +
        '<span class="u044-t">Dàn ý phân bổ thời gian làm trọn đề A–B–C (50–55 phút)</span>' +
        '<span class="u044-pm" aria-hidden="true"></span>' +
        '</button>' +
        '<div class="u044-body" role="region"><div><div class="u044-a">' +
        '<ol class="rw-outline-list">' + timePlan.map(function (st) {
          return (
            '<li class="rw-outline-step">' +
            '<div class="rw-outline-meta"><strong>' + esc(st.stage) + ' — ' + esc(st.focus) + '</strong>' +
            '<span class="tag">' + esc(st.time) + '</span></div>' +
            '<span>' + esc(st.guideVi) + '</span>' +
            '</li>'
          );
        }).join('') + '</ol>' +
        '</div></div></div>' +
        '</div></div></section>'
      )
      : '';

    var summaryHtml = '';
    if (state.mockResult) {
      var b = state.mockResult.breakdown;
      summaryHtml =
        '<div class="score-summary" role="status" aria-live="polite">' +
        '<div class="score-summary-head">' +
        '<span class="score-big">' + state.mockResult.autoCorrect + ' / ' + state.mockResult.autoTotal + ' câu tự động đúng</span>' +
        '<span class="score-ten">Thang 10 (phần chấm máy): ' + state.mockResult.autoScoreTen.toFixed(1) + '</span>' +
        '</div>' +
        '<div class="score-breakdown">' +
        '<span>Part A: ' + b.partA.correct + '/' + b.partA.total + '</span>' +
        '<span>Notices: ' + b.notices.correct + '/' + b.notices.total + '</span>' +
        '<span>Article: ' + b.article.correct + '/' + b.article.total + '</span>' +
        '<span>Cloze: ' + b.cloze.correct + '/' + b.cloze.total + '</span>' +
        '<span>Transform: ' + b.transform.correct + '/' + b.transform.total + '</span>' +
        '<span>Writing: ' + esc(state.mockResult.wordInfo.label) + '</span>' +
        '</div>' +
        '</div>';
    }

    var contentHtml = '';
    if (state.mockPart === 'partA') {
      contentHtml = '<h2 class="vg-block-title" style="margin-bottom:8px">Phần A · Grammar &amp; Vocabulary (15 câu)</h2>' +
        renderMcqListHtml(exam.partA, state.mockAnswers, graded, 'mk-a');
    } else if (state.mockPart === 'partB') {
      contentHtml =
        '<h2 class="vg-block-title" style="margin-bottom:8px">B.I · Notices (5 câu)</h2>' +
        renderNoticesHtml(exam.partB.notices, state.mockAnswers, graded, 'mk-n') +
        '<h2 class="vg-block-title" style="margin:24px 0 10px">B.II · Reading Article (5 câu)</h2>' +
        renderArticle058Html(exam.partB.article, 'mk-article-058') +
        renderMcqListHtml(exam.partB.article.questions, state.mockAnswers, graded, 'mk-ar') +
        '<h2 class="vg-block-title" style="margin:24px 0 10px">B.III · Cloze Text (5 câu)</h2>' +
        '<div class="rw-cloze-box"><h3 class="rw-prompt-title">' + esc(exam.partB.cloze.title) + '</h3><p class="rw-cloze-text">' + esc(exam.partB.cloze.textWithGaps) + '</p></div>' +
        renderMcqListHtml(exam.partB.cloze.questions, state.mockAnswers, graded, 'mk-cl');
    } else {
      contentHtml =
        '<h2 class="vg-block-title" style="margin-bottom:8px">C.I · Sentence Transformation (5 câu)</h2>' +
        renderTransformsHtml(exam.partC.transformations, state.mockAnswers, graded, 'mk-tr') +
        '<h2 class="vg-block-title" style="margin:24px 0 10px">C.II · Writing (35–45 từ)</h2>' +
        renderWritingSectionHtml(exam.partC.writing, draftKey, 'mk-wr', graded);
    }

    var historyHtml = '';
    if (state.store.history.length > 0) {
      historyHtml =
        '<div class="mock-history">' +
        '<h3 class="vg-subhead">Lịch sử thi thử gần đây (' + state.store.history.length + ')</h3>' +
        '<ul class="mock-hist-list">' + state.store.history.slice(0, 6).map(function (h) {
          var d = '';
          try { d = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(h.at)); } catch (e) { d = h.at; }
          return '<li><span><strong>' + esc(h.code) + '</strong> · ' + esc(d) + '</span><span class="score-pill is-done">' + h.autoCorrect + '/' + h.autoTotal + ' (' + Number(h.autoScoreTen).toFixed(1) + ') · ' + h.wordCount + ' từ</span></li>';
        }).join('') + '</ul>' +
        '</div>';
    }

    root.innerHTML =
      '<div class="section-heading">' +
      '<span class="eyebrow">Cuối kỳ · 50–55 phút · 35 câu + Writing</span>' +
      '<h1 class="section-title">Thi thử Cuối kỳ &amp; Sao lưu JSON</h1>' +
      '<p class="section-deck">Phòng thi mô phỏng trọn vẹn cấu trúc A–B–C của học phần ENGL112, tự chấm điểm 35 câu khách quan &amp; kiểm tra độ dài Writing.</p>' +
      '</div>' +
      examButtons +
      '<p class="mock-exam-desc">' + mockOriginBadge + ' <strong>' + esc(exam.title) + '</strong> — ' + esc(exam.subtitle) + '</p>' +
      '<div class="spk-timer-box mock-timer-box">' +
      '<div>' +
      '<div class="spk-section-label" style="margin-bottom:2px">Đồng hồ phòng thi</div>' +
      '<div id="mock-timer" class="spk-timer">' + formatTimer(state.mockTimeLeft) + '</div>' +
      '<div id="mock-progress" class="spk-status-note">0/35 câu đã điền · 0 từ Writing</div>' +
      '</div>' +
      '<div class="spk-timer-controls">' +
      '<button id="mock-timer-toggle" type="button" class="btn-link-open">' + (state.mockTimerId ? 'Tạm dừng' : 'Bắt đầu tính giờ') + '</button>' +
      '<button id="mock-timer-reset" type="button" class="spk-mini-btn">Đặt lại</button>' +
      '<button type="button" class="spk-mini-btn" data-mock-min="50" aria-pressed="' + (state.mockMinutes === 50) + '">50p</button>' +
      '<button type="button" class="spk-mini-btn" data-mock-min="55" aria-pressed="' + (state.mockMinutes === 55) + '">55p</button>' +
      '</div>' +
      '</div>' +
      timePlanHtml +
      summaryHtml +
      '<div class="part-tabs" role="tablist" aria-label="Các phần đề thi thử">' +
      '<button type="button" class="part-tab" role="tab" data-mock-part="partA" aria-selected="' + (state.mockPart === 'partA') + '">Phần A · 15 MCQ</button>' +
      '<button type="button" class="part-tab" role="tab" data-mock-part="partB" aria-selected="' + (state.mockPart === 'partB') + '">Phần B · 15 Reading</button>' +
      '<button type="button" class="part-tab" role="tab" data-mock-part="partC" aria-selected="' + (state.mockPart === 'partC') + '">Phần C · Writing</button>' +
      '</div>' +
      contentHtml +
      '<div class="runner-actions">' +
      '<div class="ux u002" data-state="idle" data-u002><div class="u002-mag"><button id="mock-submit-btn" class="u002-btn" type="button"><span class="u002-fill" aria-hidden="true"></span><span class="u002-txt"><span>Nộp bài &amp; Chấm điểm</span><span aria-hidden="true">Đã chấm xong</span></span><span class="u002-orb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span></button></div></div>' +
      '<button id="mock-new-btn" type="button" class="btn-secondary">Làm lại từ đầu</button>' +
      '</div>' +
      historyHtml +
      renderStorageSectionHtml();

    /* Bind mock exam selector */
    root.querySelectorAll('[data-mock-exam]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.mockExamId === btn.dataset.mockExam) return;
        stopMockTimer();
        state.mockExamId = btn.dataset.mockExam;
        var nextExam = getExam(state.mockExamId);
        state.mockMinutes = nextExam.defaultMinutes || 50;
        state.mockTimeLeft = state.mockMinutes * 60;
        state.mockAnswers = {};
        state.mockResult = null;
        renderMock();
      });
    });

    /* Bind duration buttons */
    root.querySelectorAll('[data-mock-min]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        stopMockTimer();
        state.mockMinutes = parseInt(btn.dataset.mockMin, 10);
        state.mockTimeLeft = state.mockMinutes * 60;
        root.querySelectorAll('[data-mock-min]').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        updateMockStatusDom();
      });
    });

    /* Bind mock timer */
    document.getElementById('mock-timer-toggle').addEventListener('click', function () {
      if (state.mockTimerId) {
        stopMockTimer();
        updateMockStatusDom();
        return;
      }
      if (state.mockTimeLeft <= 0) state.mockTimeLeft = state.mockMinutes * 60;
      state.mockTimerId = setInterval(function () {
        state.mockTimeLeft = Math.max(0, state.mockTimeLeft - 1);
        updateMockStatusDom();
        if (state.mockTimeLeft === 0) submitMockExam(true);
      }, 1000);
      updateMockStatusDom();
    });
    document.getElementById('mock-timer-reset').addEventListener('click', function () {
      stopMockTimer();
      state.mockTimeLeft = state.mockMinutes * 60;
      updateMockStatusDom();
    });

    /* Bind mock part tabs */
    root.querySelectorAll('[data-mock-part]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.mockPart === btn.dataset.mockPart) return;
        state.mockPart = btn.dataset.mockPart;
        renderMock();
      });
    });

    bindAnswerInputs(root, state.mockAnswers, updateMockStatusDom);
    root.querySelectorAll('[data-u002]').forEach(window.TA1App.bindMagneticButton);
    root.querySelectorAll('[data-u044]').forEach(window.TA1App.initAccordion);
    root.querySelectorAll('[data-u058]').forEach(initArticle058);
    if (state.mockPart === 'partC') {
      bindWritingBlock(root, exam.partC.writing, draftKey, 'mk-wr', updateMockStatusDom);
    }

    document.getElementById('mock-submit-btn').addEventListener('click', function () { submitMockExam(false); });
    document.getElementById('mock-new-btn').addEventListener('click', function () {
      stopMockTimer();
      state.mockAnswers = {};
      state.mockResult = null;
      state.mockTimeLeft = state.mockMinutes * 60;
      renderMock();
    });

    /* Bind JSON backup controls */
    var st = rootObj.TA1Storage;
    var statusEl = document.getElementById('st-status');
    function showStMsg(msg, isErr) {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.hidden = false;
      statusEl.style.color = isErr ? 'var(--status-down)' : 'var(--status-up)';
    }

    document.getElementById('st-export-btn').addEventListener('click', function () {
      if (!st) return;
      var fname = st.downloadJson();
      showStMsg('Đã tải xuống tệp sao lưu: ' + fname, false);
      window.TA1App.toast('Đã xuất tệp sao lưu ' + fname, { type: 'ok' });
    });

    document.getElementById('st-import-input').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file || !st) return;
      var reader = new FileReader();
      reader.onload = function () {
        var res = st.applyImport(String(reader.result || ''));
        if (!res.ok) {
          showStMsg(res.error, true);
          window.TA1App.toast(res.error, { type: 'error' });
          e.target.value = '';
          return;
        }
        showStMsg('Khôi phục thành công ' + res.restoredKeys.length + ' nhóm dữ liệu. Đang đồng bộ giao diện...', false);
        window.TA1App.toast('Đã khôi phục tiến độ thành công!', { type: 'ok' });
        setTimeout(function () { location.reload(); }, 600);
      };
      reader.onerror = function () {
        showStMsg('Không đọc được tệp JSON đã chọn.', true);
      };
      reader.readAsText(file, 'utf-8');
    });

    document.getElementById('st-clear-btn').addEventListener('click', function () {
      if (!st) return;
      var snapshot = st.clearAll();
      state.store = { drafts: {}, checks: {}, history: [] };
      renderRw();
      renderMock();
      window.TA1App.toast('Đã xóa toàn bộ tiến độ cục bộ', {
        type: 'info',
        undoLabel: 'Hoàn tác',
        onUndo: function () {
          st.restoreSnapshot(snapshot);
          state.store = loadStore();
          renderRw();
          renderMock();
          window.TA1App.toast('Đã hoàn tác dữ liệu vừa xóa', { type: 'ok' });
        }
      });
    });

    updateMockStatusDom();
  }

  function onLeaveTab() {
    if (state.mockTimerId) {
      stopMockTimer();
      updateMockStatusDom();
    }
  }

  rootObj.TA1Final = {
    countWords: countWords,
    evaluateWordCount: evaluateWordCount,
    normalizeTransform: normalizeTransform,
    gradeTransformation: gradeTransformation,
    gradeFullExam: gradeFullExam,
    onLeaveTab: onLeaveTab
  };

  if (typeof document !== 'undefined') {
    function boot() {
      state.store = loadStore();
      if (document.getElementById('rw-root')) renderRw();
      if (document.getElementById('mock-root')) renderMock();
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }
})();
