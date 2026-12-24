/* Bộ lập lịch lặp lại ngắt quãng SM-2 thuần (Zero-PII, zero-dependency)
 * Export trên (window|globalThis).TA1Srs để dùng trên trình duyệt và kiểm thử Node.js.
 */
(function () {
  'use strict';

  var DAY_MS = 86400000;
  var MIN_EF = 1.3;
  var DEFAULT_EF = 2.5;
  var rootObj = typeof window !== 'undefined' ? window : globalThis;

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function createDefaultRecord() {
    return {
      repetitions: 0,
      interval: 0,
      easeFactor: DEFAULT_EF,
      dueAt: 0,
      lapses: 0,
      lastReviewedAt: 0
    };
  }

  function normalizeRecord(record) {
    var base = createDefaultRecord();
    if (!record || typeof record !== 'object') return base;
    if (Number.isFinite(record.repetitions) && record.repetitions >= 0) base.repetitions = Math.floor(record.repetitions);
    if (Number.isFinite(record.interval) && record.interval >= 0) base.interval = Math.floor(record.interval);
    if (Number.isFinite(record.easeFactor) && record.easeFactor >= MIN_EF) base.easeFactor = round2(record.easeFactor);
    if (Number.isFinite(record.dueAt) && record.dueAt >= 0) base.dueAt = record.dueAt;
    if (Number.isFinite(record.lapses) && record.lapses >= 0) base.lapses = Math.floor(record.lapses);
    if (Number.isFinite(record.lastReviewedAt) && record.lastReviewedAt >= 0) base.lastReviewedAt = record.lastReviewedAt;
    return base;
  }

  function reviewCard(record, rating, nowMs) {
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var r = normalizeRecord(record);
    var rep = r.repetitions;
    var ef = r.easeFactor;
    var iv = r.interval;

    if (rating === 'again') {
      r.repetitions = 0;
      r.interval = 0;
      r.lapses = r.lapses + 1;
      r.easeFactor = Math.max(MIN_EF, round2(ef - 0.2));
      r.dueAt = now;
    } else if (rating === 'hard') {
      if (rep === 0) iv = 1;
      else if (rep === 1) iv = 3;
      else iv = Math.max(1, Math.round(iv * 1.2));
      r.repetitions = rep + 1;
      r.interval = iv;
      r.easeFactor = Math.max(MIN_EF, round2(ef - 0.15));
      r.dueAt = now + iv * DAY_MS;
    } else if (rating === 'easy') {
      if (rep === 0) iv = 4;
      else if (rep === 1) iv = 8;
      else iv = Math.max(1, Math.round(iv * ef * 1.3));
      r.repetitions = rep + 1;
      r.interval = iv;
      r.easeFactor = Math.max(MIN_EF, round2(ef + 0.1));
      r.dueAt = now + iv * DAY_MS;
    } else {
      /* good (q = 4) */
      if (rep === 0) iv = 1;
      else if (rep === 1) iv = 6;
      else iv = Math.max(1, Math.round(iv * ef));
      r.repetitions = rep + 1;
      r.interval = iv;
      r.easeFactor = Math.max(MIN_EF, round2(ef + (0.1 - (5 - 4) * (0.08 + (5 - 4) * 0.02))));
      r.dueAt = now + iv * DAY_MS;
    }

    r.lastReviewedAt = now;
    return r;
  }

  function formatIntervalVi(days) {
    if (!Number.isFinite(days) || days <= 0) return 'Hôm nay';
    if (days === 1) return '1 ngày';
    return Math.round(days) + ' ngày';
  }

  function previewIntervals(record, nowMs) {
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    return {
      again: formatIntervalVi(reviewCard(record, 'again', now).interval),
      hard: formatIntervalVi(reviewCard(record, 'hard', now).interval),
      good: formatIntervalVi(reviewCard(record, 'good', now).interval),
      easy: formatIntervalVi(reviewCard(record, 'easy', now).interval)
    };
  }

  function isDue(record, nowMs) {
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    if (!record || !record.lastReviewedAt) return true;
    return (record.dueAt || 0) <= now;
  }

  function isMastered(record) {
    return Boolean(record && record.repetitions >= 2 && record.interval >= 6);
  }

  function migrateLegacyMastered(masteredCards, srsCards, nowMs) {
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var out = {};
    if (srsCards && typeof srsCards === 'object' && !Array.isArray(srsCards)) {
      Object.keys(srsCards).forEach(function (id) {
        out[id] = normalizeRecord(srsCards[id]);
      });
    }
    if (masteredCards && typeof masteredCards === 'object' && !Array.isArray(masteredCards)) {
      Object.keys(masteredCards).forEach(function (id) {
        if (masteredCards[id] === true && !Object.prototype.hasOwnProperty.call(out, id)) {
          out[id] = {
            repetitions: 2,
            interval: 6,
            easeFactor: DEFAULT_EF,
            dueAt: now + 6 * DAY_MS,
            lapses: 0,
            lastReviewedAt: now
          };
        }
      });
    }
    return out;
  }

  function sortCardsByPriority(cards, srsMap, nowMs) {
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var map = srsMap && typeof srsMap === 'object' ? srsMap : {};
    var indexed = (Array.isArray(cards) ? cards : []).map(function (card, idx) {
      var rec = map[card.id];
      var group = 1; /* mới chưa học */
      var due = 0;
      if (rec && rec.lastReviewedAt > 0) {
        if ((rec.dueAt || 0) <= now) {
          group = 0; /* đã học & đến hạn */
          due = rec.dueAt || 0;
        } else {
          group = 2; /* chưa đến hạn */
          due = rec.dueAt || 0;
        }
      }
      return { card: card, group: group, due: due, idx: idx };
    });

    indexed.sort(function (a, b) {
      if (a.group !== b.group) return a.group - b.group;
      if (a.group !== 1 && a.due !== b.due) return a.due - b.due;
      return a.idx - b.idx;
    });

    return indexed.map(function (item) { return item.card; });
  }

  function recordQuizOutcome(quizSrsMap, qId, isCorrect, nowMs) {
    var out = {};
    if (quizSrsMap && typeof quizSrsMap === 'object' && !Array.isArray(quizSrsMap)) {
      Object.keys(quizSrsMap).forEach(function (k) {
        out[k] = quizSrsMap[k];
      });
    }
    out[String(qId)] = reviewCard(out[String(qId)], isCorrect ? 'good' : 'again', nowMs);
    return out;
  }

  rootObj.TA1Srs = {
    DAY_MS: DAY_MS,
    MIN_EF: MIN_EF,
    DEFAULT_EF: DEFAULT_EF,
    createDefaultRecord: createDefaultRecord,
    reviewCard: reviewCard,
    formatIntervalVi: formatIntervalVi,
    previewIntervals: previewIntervals,
    isDue: isDue,
    isMastered: isMastered,
    migrateLegacyMastered: migrateLegacyMastered,
    sortCardsByPriority: sortCardsByPriority,
    recordQuizOutcome: recordQuizOutcome
  };
})();
