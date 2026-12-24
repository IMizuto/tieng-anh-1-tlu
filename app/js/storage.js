/* Mô-đun Sao lưu & Khôi phục JSON cục bộ (Zero-PII — Luật 91/2025/QH15)
 * Quản lý đúng 5 khóa localStorage của TA1, không gửi dữ liệu ra ngoài trình duyệt.
 * Export pure helpers trên (window|globalThis).TA1Storage để kiểm thử Node.js.
 */
(function () {
  'use strict';

  var APP_TAG = 'TA1_ENGL112';
  var VERSION = 1;
  var MANAGED_KEYS = [
    'ta1_theme',
    'ta1_listening_v1',
    'ta1_listening_supp_v1',
    'ta1_speaking_v1',
    'ta1_vocab_v1',
    'ta1_final_v1'
  ];

  var rootObj = typeof window !== 'undefined' ? window : globalThis;

  function getStore(storageObj) {
    if (storageObj) return storageObj;
    return typeof localStorage !== 'undefined' ? localStorage : null;
  }

  function isPlainObject(val) {
    return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
  }

  function safeParseObject(raw) {
    if (!raw || typeof raw !== 'string') return null;
    try {
      var p = JSON.parse(raw);
      return isPlainObject(p) ? p : null;
    } catch (e) {
      return null;
    }
  }

  function exportPayload(storageObj) {
    var st = getStore(storageObj);
    var data = {};
    if (st) {
      MANAGED_KEYS.forEach(function (key) {
        var raw = null;
        try { raw = st.getItem(key); } catch (e) { raw = null; }
        if (raw === null || raw === undefined) return;
        if (key === 'ta1_theme') {
          if (raw === 'light' || raw === 'dark') data[key] = raw;
        } else {
          var parsed = safeParseObject(raw);
          if (parsed) data[key] = parsed;
        }
      });
    }
    return {
      app: APP_TAG,
      version: VERSION,
      exportedAt: new Date().toISOString(),
      data: data
    };
  }

  function validateBackup(raw) {
    var obj = raw;
    if (typeof raw === 'string') {
      try {
        obj = JSON.parse(raw);
      } catch (e) {
        return { ok: false, error: 'Tệp JSON không hợp lệ hoặc bị hỏng cú pháp.' };
      }
    }
    if (!isPlainObject(obj)) {
      return { ok: false, error: 'Cấu trúc tệp sao lưu không phải JSON object.' };
    }
    if (obj.app !== APP_TAG) {
      return { ok: false, error: 'Tệp không đúng định dạng sao lưu của TA1 (thiếu nhãn TA1_ENGL112).' };
    }
    if (obj.version !== VERSION) {
      return { ok: false, error: 'Phiên bản tệp sao lưu không được hỗ trợ (cần version 1).' };
    }
    if (!isPlainObject(obj.data)) {
      return { ok: false, error: 'Trường "data" trong tệp sao lưu không hợp lệ.' };
    }

    var clean = {};
    var keys = [];
    for (var i = 0; i < MANAGED_KEYS.length; i++) {
      var k = MANAGED_KEYS[i];
      if (!Object.prototype.hasOwnProperty.call(obj.data, k)) continue;
      var val = obj.data[k];
      if (k === 'ta1_theme') {
        if (val !== 'light' && val !== 'dark') {
          return { ok: false, error: 'Giá trị giao diện "ta1_theme" phải là "light" hoặc "dark".' };
        }
        clean[k] = val;
        keys.push(k);
      } else {
        if (!isPlainObject(val)) {
          return { ok: false, error: 'Khóa "' + k + '" phải là object hợp lệ.' };
        }
        clean[k] = val;
        keys.push(k);
      }
    }

    return { ok: true, data: clean, keys: keys };
  }

  function applyImport(raw, storageObj) {
    var st = getStore(storageObj);
    if (!st) return { ok: false, error: 'Trình duyệt không hỗ trợ lưu trữ cục bộ (localStorage).' };
    var check = validateBackup(raw);
    if (!check.ok) return check;
    try {
      check.keys.forEach(function (k) {
        if (k === 'ta1_theme') {
          st.setItem(k, check.data[k]);
        } else {
          st.setItem(k, JSON.stringify(check.data[k]));
        }
      });
    } catch (e) {
      return { ok: false, error: 'Không ghi được vào localStorage (có thể đã đầy bộ nhớ).' };
    }
    return { ok: true, restoredKeys: check.keys };
  }

  function getSummary(storageObj) {
    var st = getStore(storageObj);
    var out = {
      listeningTests: 0,
      speakingScripts: 0,
      vocabMastered: 0,
      vocabWrong: 0,
      finalAttempts: 0,
      finalDrafts: 0
    };
    if (!st) return out;
    try {
      var l = safeParseObject(st.getItem('ta1_listening_v1'));
      if (l) out.listeningTests = Object.keys(l).length;

      var s = safeParseObject(st.getItem('ta1_speaking_v1'));
      if (s && isPlainObject(s.scripts)) {
        out.speakingScripts = Object.keys(s.scripts).filter(function (k) {
          return typeof s.scripts[k] === 'string' && s.scripts[k].trim().length > 0;
        }).length;
      }

      var v = safeParseObject(st.getItem('ta1_vocab_v1'));
      if (v) {
        if (isPlainObject(v.masteredCards)) {
          out.vocabMastered = Object.keys(v.masteredCards).filter(function (k) { return Boolean(v.masteredCards[k]); }).length;
        }
        if (Array.isArray(v.wrongQuizIds)) out.vocabWrong = v.wrongQuizIds.length;
      }

      var f = safeParseObject(st.getItem('ta1_final_v1'));
      if (f) {
        if (Array.isArray(f.history)) out.finalAttempts = f.history.length;
        if (isPlainObject(f.drafts)) {
          out.finalDrafts = Object.keys(f.drafts).filter(function (k) {
            return typeof f.drafts[k] === 'string' && f.drafts[k].trim().length > 0;
          }).length;
        }
      }
    } catch (e) { /* ignore */ }
    return out;
  }

  function clearAll(storageObj) {
    var st = getStore(storageObj);
    var snapshot = {};
    if (!st) return snapshot;
    MANAGED_KEYS.forEach(function (k) {
      try {
        var val = st.getItem(k);
        if (val !== null && val !== undefined) snapshot[k] = val;
        st.removeItem(k);
      } catch (e) { /* ignore */ }
    });
    return snapshot;
  }

  function restoreSnapshot(snapshot, storageObj) {
    var st = getStore(storageObj);
    if (!st || !isPlainObject(snapshot)) return;
    Object.keys(snapshot).forEach(function (k) {
      if (MANAGED_KEYS.indexOf(k) < 0) return;
      try { st.setItem(k, snapshot[k]); } catch (e) { /* ignore */ }
    });
  }

  function downloadJson() {
    var payload = exportPayload();
    var json = JSON.stringify(payload, null, 2);
    var now = new Date();
    var yyyy = now.getFullYear();
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var dd = String(now.getDate()).padStart(2, '0');
    var filename = 'ta1-backup-' + yyyy + '-' + mm + '-' + dd + '.json';

    var blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    return filename;
  }

  rootObj.TA1Storage = {
    APP_TAG: APP_TAG,
    VERSION: VERSION,
    MANAGED_KEYS: MANAGED_KEYS,
    exportPayload: exportPayload,
    validateBackup: validateBackup,
    applyImport: applyImport,
    getSummary: getSummary,
    clearAll: clearAll,
    restoreSnapshot: restoreSnapshot,
    downloadJson: downloadJson
  };
})();
