/* Mô-đun AI chấm bài Writing & Speaking theo chuẩn BYOK (Zero-PII — Luật 91/2025/QH15)
 * - Gọi trực tiếp từ trình duyệt tới nhà cung cấp AI (Google Gemini / OpenRouter) bằng API key của chính người dùng.
 * - KHÓA 'ta1_byok_config_v1' cố tình KHÔNG nằm trong TA1Storage.MANAGED_KEYS để không bao giờ xuất key vào tệp sao lưu JSON.
 * - Mặc định chỉ lưu ở sessionStorage (tự xóa khi đóng tab), có nút Xóa key 1 bấm.
 * Export trên (window|globalThis).TA1AiGrader để dùng trên trình duyệt và kiểm thử Node.js.
 */
(function () {
  'use strict';

  var BYOK_KEY = 'ta1_byok_config_v1';
  var DEFAULT_MODELS = {
    gemini: 'gemini-2.5-flash',
    openrouter: 'openai/gpt-4o-mini'
  };
  var TIMEOUT_MS = 25000;
  var rootObj = typeof window !== 'undefined' ? window : globalThis;

  function resolveStorages(storages) {
    if (storages) return { session: storages.session || null, local: storages.local || null };
    return {
      session: typeof sessionStorage !== 'undefined' ? sessionStorage : null,
      local: typeof localStorage !== 'undefined' ? localStorage : null
    };
  }

  function safeParse(raw) {
    if (!raw || typeof raw !== 'string') return null;
    try {
      var obj = JSON.parse(raw);
      return obj && typeof obj === 'object' && !Array.isArray(obj) ? obj : null;
    } catch (e) {
      return null;
    }
  }

  function defaultConfig() {
    return {
      provider: 'gemini',
      model: DEFAULT_MODELS.gemini,
      apiKey: '',
      persist: 'session'
    };
  }

  function normalizeConfig(obj, fallbackPersist) {
    var provider = obj && obj.provider === 'openrouter' ? 'openrouter' : 'gemini';
    var model = obj && typeof obj.model === 'string' && obj.model.trim()
      ? obj.model.trim()
      : DEFAULT_MODELS[provider];
    var apiKey = obj && typeof obj.apiKey === 'string' ? obj.apiKey.trim() : '';
    var persist = fallbackPersist === 'local' || (obj && obj.persist === 'local') ? 'local' : 'session';
    return { provider: provider, model: model, apiKey: apiKey, persist: persist };
  }

  function loadConfig(storages) {
    var st = resolveStorages(storages);
    try {
      if (st.session) {
        var sRaw = safeParse(st.session.getItem(BYOK_KEY));
        if (sRaw) return normalizeConfig(sRaw, 'session');
      }
      if (st.local) {
        var lRaw = safeParse(st.local.getItem(BYOK_KEY));
        if (lRaw) return normalizeConfig(lRaw, 'local');
      }
    } catch (e) { /* storage disabled */ }
    return defaultConfig();
  }

  function saveConfig(cfg, storages) {
    var st = resolveStorages(storages);
    var norm = normalizeConfig(cfg, cfg && cfg.persist === 'local' ? 'local' : 'session');
    try {
      if (st.session) st.session.removeItem(BYOK_KEY);
      if (st.local) st.local.removeItem(BYOK_KEY);
      var target = norm.persist === 'local' ? st.local : st.session;
      if (target) target.setItem(BYOK_KEY, JSON.stringify(norm));
    } catch (e) { /* storage full or disabled */ }
    return norm;
  }

  function clearConfig(storages) {
    var st = resolveStorages(storages);
    try {
      if (st.session) st.session.removeItem(BYOK_KEY);
      if (st.local) st.local.removeItem(BYOK_KEY);
    } catch (e) { /* ignore */ }
  }

  function hasApiKey(storages) {
    return Boolean(loadConfig(storages).apiKey);
  }

  function countWordsSimple(text) {
    var s = String(text == null ? '' : text).trim();
    return s ? s.split(/\s+/).length : 0;
  }

  function buildWritingPrompt(writing, text) {
    var w = writing || {};
    var bullets = Array.isArray(w.bullets) ? w.bullets.map(function (b, i) { return (i + 1) + '. ' + b; }).join('\n') : '';
    var wc = countWordsSimple(text);
    var systemPrompt =
      'Bạn là giám khảo tiếng Anh chuẩn B1/PET cho học phần Tiếng Anh 1 (ENGL112). ' +
      'Chấm bài viết ngắn (Note/Email/Postcard, yêu cầu chuẩn 35–45 từ) hoàn toàn bằng tiếng Việt rõ ràng, súc tích. ' +
      'CHỈ trả về JSON hợp lệ theo đúng cấu trúc sau (không thêm markdown thừa):\n' +
      '{"score": 0-10, "bandLabel": "string", "summaryVi": "string", ' +
      '"criteria": [{"name": "string", "noteVi": "string"}], ' +
      '"errors": [{"original": "string", "fix": "string", "reasonVi": "string"}], ' +
      '"improvedVersion": "string (35-45 từ tiếng Anh tự nhiên)"}';
    var userPrompt =
      'Loại bài: ' + (w.kind || 'Note/Email/Postcard') + '\n' +
      'Đề bài: ' + (w.title || '') + '\n' +
      (bullets ? 'Các ý bắt buộc:\n' + bullets + '\n' : '') +
      'Số từ học viên viết: ' + wc + ' từ (chuẩn 35–45 từ)\n' +
      'Bài làm của học viên:\n"""\n' + String(text || '').trim() + '\n"""\n' +
      'Hãy chấm theo 3 tiêu chí: (1) Đủ 3 ý & độ dài 35–45 từ, (2) Ngữ pháp & thì động từ, (3) Từ vựng & liên kết.';
    return { systemPrompt: systemPrompt, userPrompt: userPrompt };
  }

  function buildSpeakingPrompt(item, text) {
    var it = item || {};
    var qs = Array.isArray(it.questions)
      ? it.questions.map(function (q, i) { return (i + 1) + '. ' + (typeof q === 'string' ? q : (q.q || q.en || '')); }).join('\n')
      : '';
    var systemPrompt =
      'Bạn là giảng viên luyện thi Speaking B1/ENGL112. ' +
      'Nhận xét kịch bản trả lời nói bằng tiếng Việt ngắn gọn, dễ áp dụng khi thi thật. ' +
      'CHỈ trả về JSON hợp lệ theo đúng cấu trúc sau:\n' +
      '{"score": 0-10, "bandLabel": "string", "summaryVi": "string", ' +
      '"criteria": [{"name": "string", "noteVi": "string"}], ' +
      '"errors": [{"original": "string", "fix": "string", "reasonVi": "string"}], ' +
      '"improvedVersion": "string (bản kịch bản tiếng Anh tự nhiên, dễ nói)"}';
    var userPrompt =
      'Chủ đề Speaking: ' + (it.title || '') + '\n' +
      (qs ? 'Câu hỏi gợi ý:\n' + qs + '\n' : '') +
      'Kịch bản của học viên:\n"""\n' + String(text || '').trim() + '\n"""\n' +
      'Hãy góp ý theo 3 tiêu chí: (1) Đủ ý & bố cục, (2) Ngữ pháp & Từ vựng B1, (3) Độ tự nhiên khi nói & lưu ý phát âm.';
    return { systemPrompt: systemPrompt, userPrompt: userPrompt };
  }

  function buildRequestSpec(config, systemPrompt, userPrompt) {
    var cfg = normalizeConfig(config, config && config.persist);
    if (cfg.provider === 'openrouter') {
      return {
        url: 'https://openrouter.ai/api/v1/chat/completions',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + cfg.apiKey,
          'X-Title': 'TA1 Exam Prep'
        },
        body: {
          model: cfg.model,
          temperature: 0.2,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ]
        }
      };
    }
    /* Google Gemini: truyền key qua header x-goog-api-key, TUYỆT ĐỐI KHÔNG gắn lên URL */
    return {
      url: 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(cfg.model) + ':generateContent',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': cfg.apiKey
      },
      body: {
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json'
        }
      }
    };
  }

  function extractProviderText(provider, json) {
    if (!json || typeof json !== 'object') return '';
    if (provider === 'openrouter') {
      var ch = json.choices && json.choices[0];
      return ch && ch.message && typeof ch.message.content === 'string' ? ch.message.content : '';
    }
    var cand = json.candidates && json.candidates[0];
    var parts = cand && cand.content && Array.isArray(cand.content.parts) ? cand.content.parts : [];
    return parts.map(function (p) { return p && typeof p.text === 'string' ? p.text : ''; }).join('').trim();
  }

  function parseAiResponse(rawText) {
    var s = String(rawText == null ? '' : rawText).trim();
    if (!s) {
      return { ok: false, error: 'AI trả về phản hồi rỗng. Hãy thử lại.' };
    }
    var cleaned = s.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    var parsed = safeParse(cleaned);
    if (!parsed) {
      var first = cleaned.indexOf('{');
      var last = cleaned.lastIndexOf('}');
      if (first >= 0 && last > first) {
        parsed = safeParse(cleaned.slice(first, last + 1));
      }
    }
    if (!parsed) {
      return {
        ok: true,
        rawText: s,
        score: null,
        bandLabel: '',
        summaryVi: s,
        criteria: [],
        errors: [],
        improvedVersion: ''
      };
    }

    var scoreNum = typeof parsed.score === 'number' && Number.isFinite(parsed.score)
      ? Math.max(0, Math.min(10, Math.round(parsed.score * 10) / 10))
      : null;

    var criteria = Array.isArray(parsed.criteria)
      ? parsed.criteria.slice(0, 6).map(function (c) {
          return {
            name: String((c && c.name) || 'Tiêu chí'),
            noteVi: String((c && (c.noteVi || c.comment || c.note)) || '')
          };
        })
      : [];

    var errors = Array.isArray(parsed.errors)
      ? parsed.errors.slice(0, 10).map(function (er) {
          return {
            original: String((er && er.original) || ''),
            fix: String((er && er.fix) || ''),
            reasonVi: String((er && (er.reasonVi || er.reason)) || '')
          };
        })
      : [];

    return {
      ok: true,
      score: scoreNum,
      bandLabel: String(parsed.bandLabel || ''),
      summaryVi: String(parsed.summaryVi || parsed.summary || ''),
      criteria: criteria,
      errors: errors,
      improvedVersion: String(parsed.improvedVersion || '')
    };
  }

  function friendlyHttpError(status) {
    if (status === 401 || status === 403) {
      return 'API key không hợp lệ hoặc không có quyền truy cập model này (mã ' + status + ').';
    }
    if (status === 429) {
      return 'Đã vượt hạn mức gọi AI tạm thời (429). Vui lòng đợi ít phút rồi thử lại.';
    }
    if (status === 404) {
      return 'Không tìm thấy model đã cấu hình (404). Hãy kiểm tra lại tên model trong Cài đặt AI.';
    }
    return 'Nhà cung cấp AI trả lỗi HTTP ' + status + '. Vui lòng thử lại.';
  }

  function gradeSubmission(kind, context, text, opts) {
    var options = opts || {};
    var bodyText = String(text == null ? '' : text).trim();
    if (bodyText.length < 10) {
      return Promise.resolve({
        ok: false,
        error: 'Hãy viết ít nhất 10 ký tự trước khi gửi AI chấm.'
      });
    }

    var cfg = options.config ? normalizeConfig(options.config, options.config.persist) : loadConfig(options.storages);
    if (!cfg.apiKey) {
      return Promise.resolve({
        ok: false,
        needKey: true,
        error: 'Bạn chưa nhập API key cá nhân (BYOK). Hãy mở "Cài đặt AI" để dán key của bạn.'
      });
    }

    var fetchFn = options.fetchFn || (typeof fetch !== 'undefined' ? fetch : null);
    if (typeof fetchFn !== 'function') {
      return Promise.resolve({ ok: false, error: 'Môi trường này không hỗ trợ fetch().' });
    }

    var prompts = kind === 'speaking'
      ? buildSpeakingPrompt(context, bodyText)
      : buildWritingPrompt(context, bodyText);
    var spec = buildRequestSpec(cfg, prompts.systemPrompt, prompts.userPrompt);

    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, TIMEOUT_MS) : null;

    var reqInit = {
      method: 'POST',
      headers: spec.headers,
      body: JSON.stringify(spec.body)
    };
    if (controller) reqInit.signal = controller.signal;

    return Promise.resolve()
      .then(function () { return fetchFn(spec.url, reqInit); })
      .then(function (resp) {
        if (timer) clearTimeout(timer);
        if (!resp || !resp.ok) {
          return { ok: false, status: resp ? resp.status : 0, error: friendlyHttpError(resp ? resp.status : 0) };
        }
        return resp.json().then(function (json) {
          var rawText = extractProviderText(cfg.provider, json);
          return parseAiResponse(rawText);
        });
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        var isAbort = err && err.name === 'AbortError';
        return {
          ok: false,
          error: isAbort
            ? 'Hết thời gian chờ (25 giây). Hãy kiểm tra mạng và thử lại.'
            : 'Không kết nối được tới nhà cung cấp AI. Hãy kiểm tra mạng hoặc CORS trình duyệt.'
        };
      });
  }

  /* ===== Shared UI Helpers ===== */
  function statusLabel(cfg) {
    if (!cfg || !cfg.apiKey) return 'Chưa nhập key (offline 100%)';
    var name = cfg.provider === 'openrouter' ? 'OpenRouter' : 'Gemini';
    var where = cfg.persist === 'local' ? 'máy này' : 'phiên này';
    return name + ' · sẵn sàng (' + where + ')';
  }

  function renderPanelHtml(prefix, mode) {
    var esc = rootObj.TA1App ? rootObj.TA1App.escapeHtml : function (s) { return String(s || ''); };
    var cfg = loadConfig();
    var btnLabel = mode === 'speaking' ? 'AI góp ý kịch bản (BYOK)' : 'AI chấm bài (BYOK)';
    return (
      '<div class="ai-panel" data-ai-panel="' + esc(prefix) + '">' +
      '<div class="ai-bar">' +
      '<button id="' + esc(prefix) + '-ai-run" type="button" class="btn-secondary ai-run-btn">' + btnLabel + '</button>' +
      '<button id="' + esc(prefix) + '-ai-cfg-toggle" type="button" class="spk-mini-btn">Cài đặt AI</button>' +
      '<span id="' + esc(prefix) + '-ai-status" class="ai-status' + (cfg.apiKey ? ' is-ready' : '') + '">' + esc(statusLabel(cfg)) + '</span>' +
      '</div>' +
      '<div id="' + esc(prefix) + '-ai-cfg" class="ai-cfg" hidden>' +
      '<p class="ai-privacy-note"><strong>Chế độ BYOK tùy chọn (Luật 91/2025/QH15):</strong> Trình duyệt gửi trực tiếp bài làm tới nhà cung cấp AI bạn chọn bằng API key của chính bạn; không qua máy chủ trung gian và <strong>không xuất key vào tệp sao lưu JSON</strong>. Không nhập họ tên thật, SĐT hay dữ liệu cá nhân nhạy cảm.</p>' +
      '<div class="ai-cfg-grid">' +
      '<label class="ai-field"><span>Nhà cung cấp</span>' +
      '<select id="' + esc(prefix) + '-ai-provider">' +
      '<option value="gemini"' + (cfg.provider === 'gemini' ? ' selected' : '') + '>Google Gemini</option>' +
      '<option value="openrouter"' + (cfg.provider === 'openrouter' ? ' selected' : '') + '>OpenRouter</option>' +
      '</select></label>' +
      '<label class="ai-field"><span>Tên model</span>' +
      '<input id="' + esc(prefix) + '-ai-model" type="text" value="' + esc(cfg.model) + '" autocomplete="off" spellcheck="false"></label>' +
      '<label class="ai-field ai-field-full"><span>API key cá nhân</span>' +
      '<div class="ai-key-row">' +
      '<input id="' + esc(prefix) + '-ai-key" type="password" value="' + esc(cfg.apiKey) + '" placeholder="Dán API key của bạn..." autocomplete="off" spellcheck="false">' +
      '<button id="' + esc(prefix) + '-ai-eye" type="button" class="spk-mini-btn">Hiện</button>' +
      '</div></label>' +
      '<label class="ai-field ai-field-full"><span>Nơi lưu key cục bộ</span>' +
      '<select id="' + esc(prefix) + '-ai-persist">' +
      '<option value="session"' + (cfg.persist !== 'local' ? ' selected' : '') + '>Chỉ phiên này — tự xóa khi đóng tab (khuyên dùng)</option>' +
      '<option value="local"' + (cfg.persist === 'local' ? ' selected' : '') + '>Lưu trên trình duyệt này (vẫn tách khỏi JSON backup)</option>' +
      '</select></label>' +
      '</div>' +
      '<div class="runner-actions" style="margin-top:10px">' +
      '<button id="' + esc(prefix) + '-ai-save" type="button" class="btn-link-open">Lưu cấu hình AI</button>' +
      '<button id="' + esc(prefix) + '-ai-clear" type="button" class="btn-secondary">Xóa key ngay</button>' +
      '</div>' +
      '</div>' +
      '<div id="' + esc(prefix) + '-ai-out" class="ai-out" aria-live="polite" hidden></div>' +
      '</div>'
    );
  }

  function renderResultHtml(res, esc) {
    if (!res.ok) {
      return '<div class="ai-res-box is-err"><p style="margin:0">' + esc(res.error || 'Có lỗi khi gọi AI.') + '</p></div>';
    }
    var scoreHtml = res.score !== null
      ? '<span class="score-pill is-done">Điểm tham khảo: ' + esc(res.score) + '/10' + (res.bandLabel ? ' · ' + esc(res.bandLabel) : '') + '</span>'
      : (res.bandLabel ? '<span class="score-pill">' + esc(res.bandLabel) + '</span>' : '');
    var critHtml = res.criteria && res.criteria.length
      ? '<ul class="ai-crit-list">' + res.criteria.map(function (c) {
          return '<li><strong>' + esc(c.name) + ':</strong> ' + esc(c.noteVi) + '</li>';
        }).join('') + '</ul>'
      : '';
    var errHtml = res.errors && res.errors.length
      ? '<h4 class="vg-subhead">Gợi ý sửa lỗi</h4><ul class="ai-err-list">' + res.errors.map(function (e) {
          return '<li><del>' + esc(e.original) + '</del> → <strong>' + esc(e.fix) + '</strong>' + (e.reasonVi ? ' <span class="vg-vi">— ' + esc(e.reasonVi) + '</span>' : '') + '</li>';
        }).join('') + '</ul>'
      : '';
    var impHtml = res.improvedVersion
      ? '<div class="ai-improved"><h4 class="vg-subhead">Bản gợi ý cải thiện</h4>' +
        '<p class="ai-improved-text">' + esc(res.improvedVersion) + '</p>' +
        '<div class="runner-actions" style="margin-top:8px">' +
        '<button type="button" class="spk-mini-btn" data-ai-copy>Chép bản gợi ý</button>' +
        '<button type="button" class="spk-mini-btn" data-ai-apply>Thay vào ô soạn</button>' +
        '</div></div>'
      : '';

    return (
      '<div class="ai-res-box">' +
      '<div class="ai-res-head"><strong>Nhận xét từ AI (tham khảo)</strong>' + scoreHtml + '</div>' +
      (res.summaryVi ? '<p class="ai-res-summary">' + esc(res.summaryVi) + '</p>' : '') +
      critHtml + errHtml + impHtml +
      '</div>'
    );
  }

  function bindPanel(container, opts) {
    if (!container || !opts) return;
    var prefix = opts.prefix;
    var runBtn = document.getElementById(prefix + '-ai-run');
    var toggleBtn = document.getElementById(prefix + '-ai-cfg-toggle');
    var cfgBox = document.getElementById(prefix + '-ai-cfg');
    var statusEl = document.getElementById(prefix + '-ai-status');
    var providerEl = document.getElementById(prefix + '-ai-provider');
    var modelEl = document.getElementById(prefix + '-ai-model');
    var keyEl = document.getElementById(prefix + '-ai-key');
    var eyeBtn = document.getElementById(prefix + '-ai-eye');
    var persistEl = document.getElementById(prefix + '-ai-persist');
    var saveBtn = document.getElementById(prefix + '-ai-save');
    var clearBtn = document.getElementById(prefix + '-ai-clear');
    var outEl = document.getElementById(prefix + '-ai-out');
    if (!runBtn || !outEl) return;

    var esc = rootObj.TA1App ? rootObj.TA1App.escapeHtml : function (s) { return String(s || ''); };
    var syncStatus = function () {
      var c = loadConfig();
      if (statusEl) {
        statusEl.textContent = statusLabel(c);
        statusEl.classList.toggle('is-ready', Boolean(c.apiKey));
      }
    };

    if (toggleBtn && cfgBox) {
      toggleBtn.addEventListener('click', function () {
        cfgBox.hidden = !cfgBox.hidden;
      });
    }
    if (providerEl && modelEl) {
      providerEl.addEventListener('change', function () {
        var nextP = providerEl.value === 'openrouter' ? 'openrouter' : 'gemini';
        if (!modelEl.value.trim() || modelEl.value === DEFAULT_MODELS.gemini || modelEl.value === DEFAULT_MODELS.openrouter) {
          modelEl.value = DEFAULT_MODELS[nextP];
        }
      });
    }
    if (eyeBtn && keyEl) {
      eyeBtn.addEventListener('click', function () {
        var show = keyEl.type === 'password';
        keyEl.type = show ? 'text' : 'password';
        eyeBtn.textContent = show ? 'Ẩn' : 'Hiện';
      });
    }
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        var saved = saveConfig({
          provider: providerEl ? providerEl.value : 'gemini',
          model: modelEl ? modelEl.value : '',
          apiKey: keyEl ? keyEl.value : '',
          persist: persistEl ? persistEl.value : 'session'
        });
        syncStatus();
        if (cfgBox && saved.apiKey) cfgBox.hidden = true;
        if (rootObj.TA1App) {
          rootObj.TA1App.toast(saved.apiKey ? 'Đã lưu cấu hình AI cục bộ (tách khỏi JSON backup)' : 'Đã cập nhật cấu hình (chưa có key)', { type: saved.apiKey ? 'ok' : 'info' });
        }
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        clearConfig();
        if (keyEl) keyEl.value = '';
        syncStatus();
        if (rootObj.TA1App) rootObj.TA1App.toast('Đã xóa sạch API key khỏi trình duyệt', { type: 'info' });
      });
    }

    runBtn.addEventListener('click', function () {
      var text = typeof opts.getText === 'function' ? opts.getText() : '';
      var ctx = typeof opts.getContext === 'function' ? opts.getContext() : {};
      runBtn.disabled = true;
      outEl.hidden = false;
      outEl.innerHTML = '<div class="ai-res-box"><p style="margin:0">Đang gửi bài tới AI...</p></div>';

      gradeSubmission(opts.mode, ctx, text).then(function (res) {
        runBtn.disabled = false;
        if (res.needKey && cfgBox) cfgBox.hidden = false;
        outEl.innerHTML = renderResultHtml(res, esc);

        if (res.ok && res.improvedVersion) {
          var copyBtn = outEl.querySelector('[data-ai-copy]');
          if (copyBtn) {
            copyBtn.addEventListener('click', function () {
              if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(res.improvedVersion).then(function () {
                  if (rootObj.TA1App) rootObj.TA1App.toast('Đã chép bản gợi ý', { type: 'ok' });
                }).catch(function () {});
              }
            });
          }
          var applyBtn = outEl.querySelector('[data-ai-apply]');
          if (applyBtn && typeof opts.onApplyImproved === 'function') {
            applyBtn.addEventListener('click', function () {
              opts.onApplyImproved(res.improvedVersion);
            });
          }
        }
      });
    });
  }

  rootObj.TA1AiGrader = {
    BYOK_KEY: BYOK_KEY,
    DEFAULT_MODELS: DEFAULT_MODELS,
    loadConfig: loadConfig,
    saveConfig: saveConfig,
    clearConfig: clearConfig,
    hasApiKey: hasApiKey,
    buildWritingPrompt: buildWritingPrompt,
    buildSpeakingPrompt: buildSpeakingPrompt,
    buildRequestSpec: buildRequestSpec,
    extractProviderText: extractProviderText,
    parseAiResponse: parseAiResponse,
    gradeSubmission: gradeSubmission,
    renderPanelHtml: renderPanelHtml,
    bindPanel: bindPanel
  };
})();
