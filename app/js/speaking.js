/* Mô-đun Speaking (Part 1: 6 câu + Part 2: 9 thẻ theo PDF gốc ĐH Thủy Lợi)
 * Lưu kịch bản cá nhân 100% cục bộ tại localStorage['ta1_speaking_v1'] (Zero-PII).
 * Export countWords & formatTimer trên window.TA1Speaking để test Node.js.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'ta1_speaking_v1';
  var WORD_GOAL = 120;
  var RING_CIRC = 75.4;

  /* ===== Pure Helpers (Node-testable) ===== */
  function countWords(text) {
    var trimmed = String(text == null ? '' : text).trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }

  function formatTimer(seconds) {
    var s = Math.max(0, Math.floor(Number(seconds) || 0));
    var m = Math.floor(s / 60);
    var rem = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (rem < 10 ? '0' : '') + rem;
  }

  /* ===== Storage ===== */
  function loadStore() {
    if (typeof localStorage === 'undefined') return { scripts: {}, practiced: {} };
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return {
        scripts: parsed && parsed.scripts && typeof parsed.scripts === 'object' ? parsed.scripts : {},
        practiced: parsed && parsed.practiced && typeof parsed.practiced === 'object' ? parsed.practiced : {}
      };
    } catch (e) {
      return { scripts: {}, practiced: {} };
    }
  }

  function saveStore(store) {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        scripts: store.scripts,
        practiced: store.practiced,
        updatedAt: new Date().toISOString()
      }));
    } catch (e) { /* storage disabled or full */ }
  }

  /* ===== Browser State ===== */
  var state = {
    mode: 'part1', // 'part1' | 'part2'
    unitFilter: 'all',
    activeCardId: 'u1-1',
    timerPreset: 120,
    timerLeft: 120,
    timerId: 0,
    ttsRate: 1,
    ttsNotice: '',
    store: { scripts: {}, practiced: {} },
    // Recorder resources (always released on stop/switch/leave)
    recState: 'idle', // 'idle' | 'listen' | 'ready'
    recError: '',
    recUrl: '',
    recDuration: 0,
    recStartedAt: 0,
    mediaRecorder: null,
    mediaStream: null,
    audioCtx: null,
    analyser: null,
    rafId: 0,
    recChunks: []
  };

  function getData() {
    return window.TA1_SPEAKING_DATA || { part1: null, cards: [] };
  }

  function getActiveItem() {
    var data = getData();
    if (state.mode === 'part1') return data.part1;
    for (var i = 0; i < data.cards.length; i++) {
      if (data.cards[i].id === state.activeCardId) return data.cards[i];
    }
    return data.cards[0] || data.part1;
  }

  function isReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* ===== Timer ===== */
  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = 0;
    }
  }

  function resetTimer(presetSec) {
    stopTimer();
    if (typeof presetSec === 'number') state.timerPreset = presetSec;
    state.timerLeft = state.timerPreset;
    updateTimerDom();
  }

  function updateTimerDom() {
    var el = document.getElementById('spk-timer');
    var toggle = document.getElementById('spk-timer-toggle');
    if (el) {
      el.textContent = formatTimer(state.timerLeft);
      el.classList.toggle('is-done', state.timerLeft === 0);
      el.classList.toggle('is-warn', state.timerLeft > 0 && state.timerLeft <= 30);
    }
    if (toggle) {
      toggle.textContent = state.timerId ? 'Tạm dừng' : 'Bắt đầu';
    }
  }

  function toggleTimer() {
    if (state.timerId) {
      stopTimer();
      updateTimerDom();
      return;
    }
    if (state.timerLeft <= 0) state.timerLeft = state.timerPreset;
    state.timerId = setInterval(function () {
      state.timerLeft = Math.max(0, state.timerLeft - 1);
      updateTimerDom();
      if (state.timerLeft === 0) {
        stopTimer();
        updateTimerDom();
        if (window.TA1App) window.TA1App.toast('Hết giờ luyện nói!', { type: 'info' });
      }
    }, 1000);
    updateTimerDom();
  }

  /* ===== TTS (speechSynthesis) ===== */
  function stopTts() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    }
  }

  function speakText(text) {
    state.ttsNotice = '';
    if (typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      state.ttsNotice = 'Trình duyệt này chưa hỗ trợ đọc mẫu (speechSynthesis).';
      updateTtsNotice();
      return;
    }
    stopTts();
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB';
      u.rate = state.ttsRate;
      var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      var pick = voices.find(function (v) { return /^en[-_]GB/i.test(v.lang); }) ||
        voices.find(function (v) { return /^en[-_]US/i.test(v.lang); }) ||
        voices.find(function (v) { return /^en/i.test(v.lang); });
      if (pick) u.voice = pick;
      u.onerror = function () {
        state.ttsNotice = 'Không phát được giọng đọc mẫu trên thiết bị này.';
        updateTtsNotice();
      };
      window.speechSynthesis.speak(u);
    } catch (e) {
      state.ttsNotice = 'Không phát được giọng đọc mẫu trên thiết bị này.';
      updateTtsNotice();
    }
  }

  function updateTtsNotice() {
    var el = document.getElementById('spk-tts-notice');
    if (el) {
      el.textContent = state.ttsNotice;
      el.hidden = !state.ttsNotice;
    }
  }

  function questionsToText(item) {
    var parts = [];
    item.questions.forEach(function (q, i) {
      parts.push('Question ' + (i + 1) + '. ' + q.text);
      if (Array.isArray(q.sub)) {
        q.sub.forEach(function (sq) { parts.push(sq); });
      }
    });
    return parts.join(' ');
  }

  /* ===== Audio Recorder + Lucian #084 Voice Wave ===== */
  function revokeRecUrl() {
    if (state.recUrl) {
      try { URL.revokeObjectURL(state.recUrl); } catch (e) { /* ignore */ }
      state.recUrl = '';
    }
  }

  function cleanupAudioGraph() {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
    if (state.audioCtx) {
      try { state.audioCtx.close(); } catch (e) { /* ignore */ }
      state.audioCtx = null;
    }
    state.analyser = null;
    if (state.mediaStream) {
      try {
        state.mediaStream.getTracks().forEach(function (t) { t.stop(); });
      } catch (e) { /* ignore */ }
      state.mediaStream = null;
    }
  }

  function stopRecording(discard) {
    if (state.mediaRecorder && state.mediaRecorder.state !== 'inactive') {
      if (discard) {
        state.mediaRecorder.onstop = null;
      }
      try { state.mediaRecorder.stop(); } catch (e) { /* ignore */ }
    }
    state.mediaRecorder = null;
    cleanupAudioGraph();
    if (discard) {
      state.recChunks = [];
      revokeRecUrl();
      state.recState = 'idle';
      state.recDuration = 0;
    }
  }

  function animateWave() {
    var root = document.getElementById('spk-rec-widget');
    if (!root || state.recState !== 'listen' || !state.analyser) return;
    var dots = root.querySelectorAll('.u084-dots i');
    var data = new Uint8Array(state.analyser.frequencyBinCount);
    var rm = isReducedMotion();

    function frame() {
      if (state.recState !== 'listen' || !state.analyser) return;
      state.analyser.getByteFrequencyData(data);
      var step = Math.max(1, Math.floor(data.length / 5));
      for (var i = 0; i < dots.length; i++) {
        var val = rm ? 0.35 : (data[i * step] || 0) / 255;
        dots[i].style.setProperty('--h', Math.min(1, val * 1.25).toFixed(3));
      }
      state.rafId = requestAnimationFrame(frame);
    }
    state.rafId = requestAnimationFrame(frame);
  }

  function friendlyMicError(err) {
    var name = err && err.name ? err.name : '';
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
      return 'Trình duyệt đã chặn quyền micro. Hãy cấp quyền micro trong thanh địa chỉ rồi thử lại (bạn vẫn luyện nói & lưu kịch bản bình thường).';
    }
    if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
      return 'Không tìm thấy micro trên thiết bị. Hãy kiểm tra lại kết nối micro.';
    }
    if (name === 'NotReadableError' || name === 'TrackStartError') {
      return 'Micro đang được ứng dụng khác sử dụng.';
    }
    return 'Không thể truy cập micro trên trình duyệt này. Bạn vẫn có thể bấm nghe mẫu và tự luyện nói với đồng hồ.';
  }

  function updateRecorderDom() {
    var widget = document.getElementById('spk-rec-widget');
    var lab = document.getElementById('spk-rec-lab');
    var mic = document.getElementById('spk-rec-mic');
    var hint = document.getElementById('spk-rec-hint');
    var errEl = document.getElementById('spk-rec-err');
    var pb = document.getElementById('spk-playback');
    var audio = document.getElementById('spk-rec-audio');
    var durEl = document.getElementById('spk-rec-dur');
    if (!widget) return;

    widget.setAttribute('data-s', state.recState);
    if (lab) {
      lab.textContent = state.recState === 'listen'
        ? 'Đang ghi âm...'
        : (state.recState === 'ready' ? 'Đã có bản ghi' : 'Sẵn sàng ghi âm');
    }
    if (mic) {
      mic.setAttribute('aria-label', state.recState === 'listen' ? 'Dừng ghi âm' : 'Bắt đầu ghi âm');
      mic.setAttribute('aria-pressed', String(state.recState === 'listen'));
    }
    if (hint) {
      hint.textContent = state.recState === 'listen'
        ? 'Bấm nút micro lần nữa để dừng và nghe lại.'
        : 'Bấm để ghi âm giọng nói cục bộ (không gửi lên mạng).';
    }
    if (errEl) {
      errEl.textContent = state.recError;
      errEl.hidden = !state.recError;
    }
    if (state.recState !== 'listen') {
      widget.querySelectorAll('.u084-dots i').forEach(function (d) { d.style.setProperty('--h', '0'); });
    }
    if (pb && audio) {
      pb.hidden = !state.recUrl;
      if (state.recUrl && audio.src !== state.recUrl) audio.src = state.recUrl;
      if (!state.recUrl) audio.removeAttribute('src');
    }
    if (durEl) {
      durEl.textContent = state.recDuration ? 'Thời lượng: ' + formatTimer(state.recDuration) : '';
    }
  }

  function toggleRecording() {
    if (state.recState === 'listen') {
      stopRecording(false);
      return;
    }
    state.recError = '';
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      state.recError = 'Trình duyệt không hỗ trợ ghi âm (MediaRecorder). Hãy dùng Chrome/Edge mới hơn hoặc luyện với đồng hồ + TTS.';
      updateRecorderDom();
      return;
    }
    revokeRecUrl();
    state.recChunks = [];
    updateRecorderDom();

    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(function (stream) {
        state.mediaStream = stream;
        var mr;
        try {
          mr = new MediaRecorder(stream);
        } catch (err) {
          cleanupAudioGraph();
          state.recError = friendlyMicError(err);
          state.recState = 'idle';
          updateRecorderDom();
          return;
        }
        state.mediaRecorder = mr;
        state.recStartedAt = Date.now();
        mr.ondataavailable = function (ev) {
          if (ev.data && ev.data.size > 0) state.recChunks.push(ev.data);
        };
        mr.onstop = function () {
          cleanupAudioGraph();
          if (state.recChunks.length > 0) {
            var blob = new Blob(state.recChunks, { type: mr.mimeType || 'audio/webm' });
            revokeRecUrl();
            state.recUrl = URL.createObjectURL(blob);
            state.recDuration = Math.max(1, Math.round((Date.now() - state.recStartedAt) / 1000));
            state.recState = 'ready';
          } else {
            state.recState = 'idle';
          }
          state.recChunks = [];
          updateRecorderDom();
        };
        mr.onerror = function () {
          cleanupAudioGraph();
          state.recError = 'Đã xảy ra lỗi khi ghi âm. Vui lòng thử lại.';
          state.recState = 'idle';
          updateRecorderDom();
        };

        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          try {
            state.audioCtx = new AudioCtx();
            var source = state.audioCtx.createMediaStreamSource(stream);
            state.analyser = state.audioCtx.createAnalyser();
            state.analyser.fftSize = 64;
            source.connect(state.analyser);
          } catch (e) {
            state.analyser = null;
          }
        }

        mr.start();
        state.recState = 'listen';
        updateRecorderDom();
        animateWave();
      })
      .catch(function (err) {
        cleanupAudioGraph();
        state.recError = friendlyMicError(err);
        state.recState = 'idle';
        updateRecorderDom();
      });
  }

  /* ===== Composer (#028) Helpers ===== */
  function growTextarea(ta) {
    if (!ta) return;
    ta.style.height = '110px';
    var next = Math.min(360, Math.max(110, ta.scrollHeight));
    ta.style.height = next + 'px';
    ta.style.overflowY = ta.scrollHeight > 360 ? 'auto' : 'hidden';
  }

  function updateComposerRing(ta) {
    var box = document.getElementById('spk-composer');
    var countEl = document.getElementById('spk-word-count');
    if (!box || !ta || !countEl) return;
    var n = countWords(ta.value);
    var p = Math.min(1, n / WORD_GOAL);
    box.style.setProperty('--p', p.toFixed(3));
    box.classList.toggle('is-goal', n >= WORD_GOAL);
    countEl.textContent = n + ' / ' + WORD_GOAL + ' từ';
  }

  /* ===== Render Helpers ===== */
  function renderCardListHtml() {
    var esc = window.TA1App.escapeHtml;
    var cards = getData().cards;
    var filtered = cards.filter(function (c) {
      return state.unitFilter === 'all' || String(c.unit) === state.unitFilter;
    });

    var filtersHtml =
      '<div class="spk-toolbar">' +
      '<div class="filter-row" role="group" aria-label="Lọc thẻ Part 2 theo Unit" style="margin-bottom:0">' +
      '<button type="button" class="filter-btn" data-spk-unit="all" aria-pressed="' + (state.unitFilter === 'all') + '">Tất cả (9)</button>' +
      '<button type="button" class="filter-btn" data-spk-unit="1" aria-pressed="' + (state.unitFilter === '1') + '">Unit 1</button>' +
      '<button type="button" class="filter-btn" data-spk-unit="2" aria-pressed="' + (state.unitFilter === '2') + '">Unit 2</button>' +
      '<button type="button" class="filter-btn" data-spk-unit="3" aria-pressed="' + (state.unitFilter === '3') + '">Unit 3</button>' +
      '<button type="button" class="filter-btn" data-spk-unit="4" aria-pressed="' + (state.unitFilter === '4') + '">Unit 4</button>' +
      '</div>' +
      '<div class="ux u002" data-state="idle" data-u002>' +
      '<div class="u002-mag">' +
      '<button id="spk-random-btn" class="u002-btn" type="button">' +
      '<span class="u002-fill" aria-hidden="true"></span>' +
      '<span class="u002-txt"><span>Bốc ngẫu nhiên 1 thẻ</span><span aria-hidden="true">Đã chọn thẻ</span></span>' +
      '<span class="u002-orb" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>' +
      '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>' +
      '</span>' +
      '</button>' +
      '</div>' +
      '</div>' +
      '</div>';

    var rowsHtml = filtered.map(function (c) {
      var hasScript = Boolean(state.store.scripts[c.id] && state.store.scripts[c.id].trim());
      var activeCls = c.id === state.activeCardId ? ' is-active' : '';
      return (
        '<li class="spk-card-row' + activeCls + '">' +
        '<span class="test-code">' + esc(c.code) + '</span>' +
        '<div class="test-info">' +
        '<button type="button" class="spk-card-btn" data-spk-card="' + esc(c.id) + '">' + esc(c.title) + '</button>' +
        '<p class="test-sub">' + esc(c.titleVi) + ' · ' + c.questions.length + ' câu</p>' +
        '</div>' +
        '<div class="test-meta">' +
        '<span class="tag">Unit ' + c.unit + '</span>' +
        (hasScript ? '<span class="score-pill is-done">Đã lưu kịch bản</span>' : '<span class="score-pill">Chưa viết</span>') +
        '</div>' +
        '</li>'
      );
    }).join('');

    return filtersHtml + '<ul class="spk-card-list">' + rowsHtml + '</ul>';
  }

  function renderQuestionsHtml(item) {
    var esc = window.TA1App.escapeHtml;
    return '<ol class="spk-q-list">' + item.questions.map(function (q) {
      var subHtml = Array.isArray(q.sub) && q.sub.length
        ? '<ul class="spk-sub-list">' + q.sub.map(function (sq) { return '<li>' + esc(sq) + '</li>'; }).join('') + '</ul>'
        : '';
      return '<li>' + esc(q.text) + subHtml + '</li>';
    }).join('') + '</ol>';
  }

  function renderTemplatesHtml(item) {
    var esc = window.TA1App.escapeHtml;
    var phrasesHtml = item.phrases.map(function (p) {
      return '<li><strong>' + esc(p.en) + '</strong> — ' + esc(p.vi) + '</li>';
    }).join('');

    return (
      '<section class="template-box" aria-label="Mẫu để trả lời Speaking">' +
      '<div class="template-box-head"><span class="template-kicker">Mẫu để trả lời · Speaking</span></div>' +
      '<h3>Khung điền khuyết, cụm gợi ý &amp; bài nói mẫu</h3>' +
      '<div class="ux u044" data-u044>' +
      '<div class="u044-it open">' +
      '<button class="u044-q" type="button" aria-expanded="true">' +
      '<span class="u044-n">01</span><span class="u044-t">Khung mẫu điền khuyết</span><span class="u044-pm" aria-hidden="true"></span>' +
      '</button>' +
      '<div class="u044-body" role="region"><div><div class="u044-a">' +
      '<p>Thay thông tin cá nhân vào các chỗ trong ngoặc vuông <code>[...]</code> rồi lưu thành kịch bản riêng:</p>' +
      '<pre class="spk-skeleton-pre">' + esc(item.skeleton) + '</pre>' +
      '<div class="spk-inline-actions">' +
      '<button id="spk-insert-tpl" type="button" class="spk-mini-btn">Chèn vào ô kịch bản</button>' +
      '</div>' +
      '</div></div></div>' +
      '</div>' +
      '<div class="u044-it">' +
      '<button class="u044-q" type="button" aria-expanded="false">' +
      '<span class="u044-n">02</span><span class="u044-t">Cụm từ &amp; từ vựng gợi ý Anh–Việt</span><span class="u044-pm" aria-hidden="true"></span>' +
      '</button>' +
      '<div class="u044-body" role="region"><div><div class="u044-a">' +
      '<ul class="u044-list">' + phrasesHtml + '</ul>' +
      '</div></div></div>' +
      '</div>' +
      '<div class="u044-it">' +
      '<button class="u044-q" type="button" aria-expanded="false">' +
      '<span class="u044-n">03</span><span class="u044-t">Bài nói mẫu hoàn chỉnh (chuẩn B1)</span><span class="u044-pm" aria-hidden="true"></span>' +
      '</button>' +
      '<div class="u044-body" role="region"><div><div class="u044-a">' +
      '<p>' + esc(item.sample) + '</p>' +
      '<p class="u044-sample"><strong>Tóm ý tiếng Việt:</strong> ' + esc(item.sampleVi) + '</p>' +
      '<div class="spk-inline-actions">' +
      '<button id="spk-tts-sample" type="button" class="spk-mini-btn">Nghe bài mẫu (TTS)</button>' +
      '<button id="spk-tts-stop-2" type="button" class="spk-mini-btn">Dừng đọc</button>' +
      '</div>' +
      '</div></div></div>' +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  function render() {
    var root = document.getElementById('speaking-root');
    if (!root || !window.TA1App) return;
    var esc = window.TA1App.escapeHtml;
    var item = getActiveItem();
    if (!item) return;

    var savedCount = 0;
    var data = getData();
    if (data.part1 && state.store.scripts[data.part1.id] && state.store.scripts[data.part1.id].trim()) savedCount++;
    data.cards.forEach(function (c) {
      if (state.store.scripts[c.id] && state.store.scripts[c.id].trim()) savedCount++;
    });

    var scriptVal = state.store.scripts[item.id] || '';
    var badge = state.mode === 'part1' ? 'Part 1 · 3 điểm · ≤ 2 phút' : 'Unit ' + item.unit + ' · Thẻ ' + item.code + ' · ≤ 3 phút';

    root.innerHTML =
      '<div class="section-heading">' +
      '<span class="eyebrow">Giữa kỳ · ' + savedCount + '/10 kịch bản đã lưu</span>' +
      '<h1 class="section-title">Speaking</h1>' +
      '<p class="section-deck">Luyện Part 1 (6 câu giới thiệu bản thân) và trọn bộ 9 thẻ Part 2 theo PDF gốc ĐH Thủy Lợi. Kịch bản cá nhân lưu 100% cục bộ trên trình duyệt.</p>' +
      '</div>' +
      '<div class="spk-mode-tabs" role="tablist" aria-label="Chọn phần thi nói">' +
      '<button type="button" class="part-tab" role="tab" data-spk-mode="part1" aria-selected="' + (state.mode === 'part1') + '">Part 1 · Giới thiệu (6 câu)</button>' +
      '<button type="button" class="part-tab" role="tab" data-spk-mode="part2" aria-selected="' + (state.mode === 'part2') + '">Part 2 · 9 thẻ chủ đề</button>' +
      '</div>' +
      (state.mode === 'part2' ? renderCardListHtml() : '') +
      '<div class="spk-workspace">' +
      '<div class="spk-col">' +
      '<div class="spk-card-head">' +
      '<span class="tag">' + esc(badge) + '</span>' +
      '<h2 class="spk-card-title">' + esc(item.title) + '</h2>' +
      '<p class="spk-card-sub">' + esc(item.titleVi) + '</p>' +
      '</div>' +
      renderQuestionsHtml(item) +
      '<div class="spk-tts-bar">' +
      '<button id="spk-tts-q" type="button" class="spk-mini-btn">Nghe câu hỏi (TTS)</button>' +
      '<button id="spk-tts-speed" type="button" class="spk-mini-btn" aria-pressed="' + (state.ttsRate !== 1) + '">Tốc độ: ' + state.ttsRate + 'x</button>' +
      '<button id="spk-tts-stop" type="button" class="spk-mini-btn">Dừng đọc</button>' +
      '</div>' +
      '<p id="spk-tts-notice" class="spk-status-note"' + (state.ttsNotice ? '' : ' hidden') + '>' + esc(state.ttsNotice) + '</p>' +
      '<div class="spk-timer-box">' +
      '<div><div class="spk-section-label" style="margin-bottom:2px">Đồng hồ luyện nói</div><div id="spk-timer" class="spk-timer">' + formatTimer(state.timerLeft) + '</div></div>' +
      '<div class="spk-timer-controls">' +
      '<button id="spk-timer-toggle" type="button" class="btn-link-open">' + (state.timerId ? 'Tạm dừng' : 'Bắt đầu') + '</button>' +
      '<button id="spk-timer-reset" type="button" class="spk-mini-btn">Đặt lại</button>' +
      '<button type="button" class="spk-mini-btn" data-spk-preset="120" aria-pressed="' + (state.timerPreset === 120) + '">2p</button>' +
      '<button type="button" class="spk-mini-btn" data-spk-preset="180" aria-pressed="' + (state.timerPreset === 180) + '">3p</button>' +
      '</div>' +
      '</div>' +
      '<div id="spk-rec-widget" class="ux u084" data-s="' + esc(state.recState) + '">' +
      '<span id="spk-rec-lab" class="u084-lab" aria-live="polite">Sẵn sàng ghi âm</span>' +
      '<div class="u084-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>' +
      '<button id="spk-rec-mic" class="u084-mic" type="button" aria-label="Bắt đầu ghi âm">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/></svg>' +
      '</button>' +
      '<p id="spk-rec-hint" class="u084-hint"></p>' +
      '<p id="spk-rec-err" class="u084-err"' + (state.recError ? '' : ' hidden') + '>' + esc(state.recError) + '</p>' +
      '<div id="spk-playback" class="spk-playback"' + (state.recUrl ? '' : ' hidden') + '>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
      '<span id="spk-rec-dur" class="spk-status-note" style="margin:0"></span>' +
      '<button id="spk-rec-del" type="button" class="spk-mini-btn">Xóa bản ghi</button>' +
      '</div>' +
      '<audio id="spk-rec-audio" controls></audio>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="spk-col">' +
      '<div>' +
      '<h2 class="spk-section-label">Kịch bản nói cá nhân (tự lưu cục bộ)</h2>' +
      '<div id="spk-composer" class="ux u028">' +
      '<div class="u028-box">' +
      '<textarea id="spk-script" class="u028-ta" rows="4" placeholder="Soạn bài nói của riêng bạn hoặc bấm &quot;Chèn vào ô kịch bản&quot; từ khung mẫu bên dưới..." aria-label="Kịch bản nói cá nhân">' + esc(scriptVal) + '</textarea>' +
      '<div class="u028-foot">' +
      '<button id="spk-clear-script" type="button" class="spk-mini-btn">Xóa nháp</button>' +
      '<div class="u028-meta">' +
      '<span id="spk-word-count" class="u028-count">0 / ' + WORD_GOAL + ' từ</span>' +
      '<span class="u028-ring" aria-hidden="true"><svg viewBox="0 0 30 30"><circle class="bg" cx="15" cy="15" r="12"/><circle class="fg" cx="15" cy="15" r="12"/></svg></span>' +
      '</div>' +
      '<button id="spk-save-script" type="button" class="u028-send">Lưu kịch bản</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      (window.TA1AiGrader ? window.TA1AiGrader.renderPanelHtml('spk', 'speaking') : '') +
      '</div>' +
      renderTemplatesHtml(item) +
      '</div>' +
      '</div>';

    /* Bind mode switch */
    root.querySelectorAll('[data-spk-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.dataset.spkMode;
        if (state.mode === next) return;
        stopTts();
        stopRecording(true);
        state.recError = '';
        state.mode = next;
        resetTimer(next === 'part1' ? 120 : 180);
        render();
      });
    });

    /* Bind Part 2 unit filters */
    root.querySelectorAll('[data-spk-unit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.unitFilter = btn.dataset.spkUnit;
        render();
      });
    });

    /* Bind Part 2 card selection */
    root.querySelectorAll('[data-spk-card]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.dataset.spkCard;
        if (state.activeCardId === id) return;
        stopTts();
        stopRecording(true);
        state.recError = '';
        state.activeCardId = id;
        resetTimer(180);
        render();
      });
    });

    /* Bind random card */
    var randomBtn = document.getElementById('spk-random-btn');
    if (randomBtn) {
      randomBtn.addEventListener('click', function () {
        var pool = getData().cards.filter(function (c) {
          return state.unitFilter === 'all' || String(c.unit) === state.unitFilter;
        });
        if (!pool.length) return;
        var candidates = pool.length > 1 ? pool.filter(function (c) { return c.id !== state.activeCardId; }) : pool;
        var pick = candidates[Math.floor(Math.random() * candidates.length)];
        stopTts();
        stopRecording(true);
        state.recError = '';
        state.activeCardId = pick.id;
        resetTimer(180);
        render();
        window.TA1App.toast('Đã bốc thẻ ' + pick.code + ': ' + pick.title, { type: 'info' });
      });
    }

    /* Bind TTS */
    document.getElementById('spk-tts-q').addEventListener('click', function () {
      speakText(questionsToText(item));
    });
    document.getElementById('spk-tts-sample').addEventListener('click', function () {
      speakText(item.sample);
    });
    document.getElementById('spk-tts-stop').addEventListener('click', stopTts);
    document.getElementById('spk-tts-stop-2').addEventListener('click', stopTts);
    document.getElementById('spk-tts-speed').addEventListener('click', function (e) {
      state.ttsRate = state.ttsRate === 1 ? 0.85 : 1;
      e.currentTarget.textContent = 'Tốc độ: ' + state.ttsRate + 'x';
      e.currentTarget.setAttribute('aria-pressed', String(state.ttsRate !== 1));
    });

    /* Bind timer */
    document.getElementById('spk-timer-toggle').addEventListener('click', toggleTimer);
    document.getElementById('spk-timer-reset').addEventListener('click', function () { resetTimer(); });
    root.querySelectorAll('[data-spk-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        resetTimer(parseInt(btn.dataset.spkPreset, 10));
        root.querySelectorAll('[data-spk-preset]').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
      });
    });

    /* Bind recorder */
    document.getElementById('spk-rec-mic').addEventListener('click', toggleRecording);
    document.getElementById('spk-rec-del').addEventListener('click', function () {
      stopRecording(true);
      updateRecorderDom();
    });

    /* Bind composer (#028) */
    var ta = document.getElementById('spk-script');
    ta.addEventListener('input', function () {
      growTextarea(ta);
      updateComposerRing(ta);
    });
    document.getElementById('spk-save-script').addEventListener('click', function () {
      state.store.scripts[item.id] = ta.value;
      saveStore(state.store);
      updateSavedBadges();
      window.TA1App.toast('Đã lưu kịch bản cá nhân (' + countWords(ta.value) + ' từ)', { type: 'ok' });
    });
    document.getElementById('spk-clear-script').addEventListener('click', function () {
      var prev = ta.value;
      ta.value = '';
      growTextarea(ta);
      updateComposerRing(ta);
      window.TA1App.toast('Đã xóa nháp trong ô soạn', {
        type: 'info',
        undoLabel: 'Hoàn tác',
        onUndo: function () {
          ta.value = prev;
          growTextarea(ta);
          updateComposerRing(ta);
        }
      });
    });
    document.getElementById('spk-insert-tpl').addEventListener('click', function () {
      var prev = ta.value;
      ta.value = item.skeleton;
      growTextarea(ta);
      updateComposerRing(ta);
      ta.focus();
      window.TA1App.toast('Đã chèn khung mẫu vào ô kịch bản', {
        type: 'info',
        undoLabel: 'Hoàn tác',
        onUndo: function () {
          ta.value = prev;
          growTextarea(ta);
          updateComposerRing(ta);
        }
      });
    });

    if (window.TA1AiGrader) {
      window.TA1AiGrader.bindPanel(root, {
        prefix: 'spk',
        mode: 'speaking',
        getText: function () { return ta.value; },
        getContext: function () { return item; },
        onApplyImproved: function (improved) {
          var prev = ta.value;
          ta.value = improved;
          growTextarea(ta);
          updateComposerRing(ta);
          ta.focus();
          window.TA1App.toast('Đã thay bằng kịch bản gợi ý từ AI', {
            type: 'ok',
            undoLabel: 'Hoàn tác',
            onUndo: function () {
              ta.value = prev;
              growTextarea(ta);
              updateComposerRing(ta);
            }
          });
        }
      });
    }

    growTextarea(ta);
    updateComposerRing(ta);
    updateTimerDom();
    updateRecorderDom();

    root.querySelectorAll('[data-u002]').forEach(window.TA1App.bindMagneticButton);
    root.querySelectorAll('[data-u044]').forEach(window.TA1App.initAccordion);
  }

  function updateSavedBadges() {
    var data = getData();
    var savedCount = 0;
    if (data.part1 && state.store.scripts[data.part1.id] && state.store.scripts[data.part1.id].trim()) savedCount++;
    data.cards.forEach(function (c) {
      if (state.store.scripts[c.id] && state.store.scripts[c.id].trim()) savedCount++;
    });
    var eye = document.querySelector('#speaking-root .eyebrow');
    if (eye) eye.textContent = 'Giữa kỳ · ' + savedCount + '/10 kịch bản đã lưu';
    document.querySelectorAll('[data-spk-card]').forEach(function (btn) {
      var row = btn.closest('.spk-card-row');
      var pill = row ? row.querySelector('.score-pill') : null;
      if (!pill) return;
      var has = Boolean(state.store.scripts[btn.dataset.spkCard] && state.store.scripts[btn.dataset.spkCard].trim());
      pill.textContent = has ? 'Đã lưu kịch bản' : 'Chưa viết';
      pill.classList.toggle('is-done', has);
    });
  }

  function onLeaveTab() {
    stopTimer();
    stopTts();
    stopRecording(false);
    updateTimerDom();
  }

  window.TA1Speaking = {
    countWords: countWords,
    formatTimer: formatTimer,
    onLeaveTab: onLeaveTab
  };

  if (typeof document !== 'undefined') {
    function boot() {
      state.store = loadStore();
      render();
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }
})();
