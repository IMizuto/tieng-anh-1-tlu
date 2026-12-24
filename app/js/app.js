/* Điều phối khung chính TA1: theme, tabs, lightbox, Lucian #002 / #044 / #435 */
(function () {
  'use strict';

  var THEME_KEY = 'ta1_theme';
  var rmQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  function isReducedMotion() {
    return Boolean(rmQuery && rmQuery.matches);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function encodeAssetPath(relPath) {
    return '../' + String(relPath || '')
      .replace(/^\/+/, '')
      .split('/')
      .map(encodeURIComponent)
      .join('/');
  }

  /* ===== Theme Toggle ===== */
  function readStoredTheme() {
    try {
      var val = localStorage.getItem(THEME_KEY);
      return val === 'dark' || val === 'light' ? val : null;
    } catch (e) {
      return null;
    }
  }

  function effectiveTheme() {
    var attr = document.documentElement.dataset.theme;
    if (attr === 'dark' || attr === 'light') return attr;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    return 'light';
  }

  function applyTheme(theme, persist) {
    document.documentElement.dataset.theme = theme;
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.textContent = theme === 'dark' ? 'Giao diện Sáng' : 'Giao diện Tối';
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
    }
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* storage disabled */ }
    }
  }

  /* ===== Main Tabs ===== */
  function initTabs() {
    var tablist = document.querySelector('.main-tabs');
    if (!tablist) return;
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('[data-panel]'));

    function activate(tabId, focusTab) {
      var matched = tabs.some(function (t) { return t.dataset.tab === tabId; }) ? tabId : 'listening';
      tabs.forEach(function (t) {
        var active = t.dataset.tab === matched;
        t.setAttribute('aria-selected', String(active));
        t.tabIndex = active ? 0 : -1;
        if (active && focusTab) t.focus();
      });
      panels.forEach(function (p) {
        p.hidden = p.dataset.panel !== matched;
      });
      if (matched !== 'listening' && window.TA1Listening && typeof window.TA1Listening.onLeaveTab === 'function') {
        window.TA1Listening.onLeaveTab();
      } else if (matched === 'listening' && window.TA1Listening && typeof window.TA1Listening.onEnterTab === 'function') {
        window.TA1Listening.onEnterTab();
      }
      if (matched !== 'speaking' && window.TA1Speaking && typeof window.TA1Speaking.onLeaveTab === 'function') {
        window.TA1Speaking.onLeaveTab();
      }
      if (matched !== 'vocab' && window.TA1VocabGrammar && typeof window.TA1VocabGrammar.onLeaveTab === 'function') {
        window.TA1VocabGrammar.onLeaveTab();
      }
      if (matched !== 'mock' && window.TA1Final && typeof window.TA1Final.onLeaveTab === 'function') {
        window.TA1Final.onLeaveTab();
      }
      if (location.hash !== '#' + matched) {
        try { history.replaceState(null, '', '#' + matched); } catch (e) { /* ignore */ }
      }
    }

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { activate(t.dataset.tab, false); });
      t.addEventListener('keydown', function (e) {
        var next = -1;
        if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next >= 0) {
          e.preventDefault();
          activate(tabs[next].dataset.tab, true);
        }
      });
    });

    window.addEventListener('hashchange', function () {
      var h = (location.hash || '').replace('#', '');
      if (h) activate(h, false);
    });

    var initial = (location.hash || '').replace('#', '') || 'listening';
    activate(initial, false);
  }

  /* ===== Lightbox ===== */
  var lastLightboxTrigger = null;

  function openLightbox(src, caption, triggerEl) {
    var box = document.getElementById('lightbox');
    var img = document.getElementById('lightbox-img');
    var cap = document.getElementById('lightbox-caption');
    var closeBtn = document.getElementById('lightbox-close');
    if (!box || !img) return;
    lastLightboxTrigger = triggerEl || document.activeElement;
    img.src = src;
    img.alt = caption || 'Ảnh đề thi phóng to';
    if (cap) cap.textContent = caption || 'Trang đề thi';
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var box = document.getElementById('lightbox');
    if (!box || box.hidden) return;
    box.hidden = true;
    document.body.style.overflow = '';
    var img = document.getElementById('lightbox-img');
    if (img) img.removeAttribute('src');
    if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
      lastLightboxTrigger.focus();
    }
    lastLightboxTrigger = null;
  }

  function initLightbox() {
    var box = document.getElementById('lightbox');
    var closeBtn = document.getElementById('lightbox-close');
    if (!box) return;
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    box.addEventListener('click', function (e) {
      if (e.target === box) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !box.hidden) closeLightbox();
    });
  }

  /* ===== Lucian #002 Magnetic Arrow Button ===== */
  function bindMagneticButton(root) {
    if (!root || root.dataset.u002Bound === '1') return;
    var btn = root.querySelector('.u002-btn');
    var mag = root.querySelector('.u002-mag');
    var txt = root.querySelector('.u002-txt');
    var orb = root.querySelector('.u002-orb');
    if (!btn || !mag || !txt || !orb) return;
    root.dataset.u002Bound = '1';
    var timer = 0;

    root.addEventListener('pointermove', function (e) {
      if (isReducedMotion()) return;
      var r = btn.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2);
      var dy = e.clientY - (r.top + r.height / 2);
      var p = Math.max(0, 1 - Math.hypot(dx, dy) / 220);
      mag.style.translate = (dx * 0.08 * p).toFixed(1) + 'px ' + (dy * 0.14 * p).toFixed(1) + 'px';
      txt.style.translate = (dx * 0.03 * p).toFixed(1) + 'px ' + (dy * 0.05 * p).toFixed(1) + 'px';
      orb.style.translate = (dx * 0.06 * p).toFixed(1) + 'px ' + (dy * 0.08 * p).toFixed(1) + 'px';
    });

    root.addEventListener('pointerleave', function () {
      mag.style.translate = txt.style.translate = orb.style.translate = '0px 0px';
    });

    btn.addEventListener('click', function () {
      if (isReducedMotion()) return;
      clearTimeout(timer);
      root.dataset.state = 'idle';
      void btn.offsetWidth;
      root.dataset.state = 'go';
      timer = setTimeout(function () {
        if (root.isConnected) root.dataset.state = 'idle';
      }, 950);
    });
  }

  /* ===== Lucian #044 FAQ Accordion ===== */
  var accSeq = 0;
  function initAccordion(container) {
    if (!container) return;
    var items = Array.prototype.slice.call(container.querySelectorAll('.u044-it'));
    var qs = items.map(function (it) { return it.querySelector('.u044-q'); });
    var uid = 'u044-' + (++accSeq);

    function setOpen(it, open) {
      it.classList.toggle('open', open);
      var q = it.querySelector('.u044-q');
      if (q) q.setAttribute('aria-expanded', String(open));
    }

    items.forEach(function (it, i) {
      var q = qs[i];
      var body = it.querySelector('.u044-body');
      if (!q || !body) return;
      q.id = uid + '-q' + i;
      body.id = uid + '-a' + i;
      q.setAttribute('aria-controls', body.id);
      body.setAttribute('aria-labelledby', q.id);
      setOpen(it, it.classList.contains('open'));

      q.addEventListener('click', function () {
        var willOpen = !it.classList.contains('open');
        items.forEach(function (o) { if (o !== it) setOpen(o, false); });
        setOpen(it, willOpen);
      });

      q.addEventListener('keydown', function (e) {
        var n = -2;
        if (e.key === 'ArrowDown') n = i + 1;
        else if (e.key === 'ArrowUp') n = i - 1;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = qs.length - 1;
        if (n === -2) return;
        e.preventDefault();
        qs[(n + qs.length) % qs.length].focus();
      });
    });
  }

  /* ===== Lucian #435 Toast Notifications ===== */
  var toasts = [];
  var toastOpen = false;
  var toastPaused = false;
  var toastLeaveT = 0;
  var TOAST_MAX = 3;
  var TOAST_GAP = 8;

  function initToastRegion() {
    var rg = document.getElementById('toast-region');
    if (!rg || rg.dataset.bound === '1') return rg;
    rg.dataset.bound = '1';

    function setOpen(v) {
      if (toastOpen === v) return;
      toastOpen = v;
      toastPaused = v;
      rg.classList.toggle('is-paused', v);
      toasts.forEach(function (t) {
        if (t.gone) return;
        if (v) {
          clearTimeout(t.tm);
          t.left = Math.max(600, t.left - (Date.now() - t.t0));
        } else {
          scheduleToast(t, rg);
        }
      });
      layoutToasts(rg);
    }

    rg.addEventListener('pointerenter', function () { clearTimeout(toastLeaveT); setOpen(true); });
    rg.addEventListener('pointerleave', function () {
      clearTimeout(toastLeaveT);
      toastLeaveT = setTimeout(function () { if (!rg.contains(document.activeElement)) setOpen(false); }, 140);
    });
    rg.addEventListener('focusin', function () { setOpen(true); });
    rg.addEventListener('focusout', function (e) { if (!rg.contains(e.relatedTarget)) setOpen(false); });
    rg.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var el = e.target.closest('.u435-t');
      var t = toasts.filter(function (x) { return x.el === el; })[0];
      if (t && !t.gone) {
        e.preventDefault();
        dismissToast(t, rg);
      }
    });
    return rg;
  }

  function layoutToasts(rg) {
    var live = toasts.filter(function (t) { return !t.gone; });
    var n = live.length;
    var offset = 0;
    for (var k = n - 1; k >= 0; k--) {
      var t = live[k];
      var i = n - 1 - k;
      var h = t.el.offsetHeight || 54;
      var y = toastOpen ? -offset : -i * 10;
      var s = toastOpen ? 1 : 1 - i * 0.05;
      t.el.style.setProperty('--y', y + 'px');
      t.el.style.setProperty('--s', s.toFixed(3));
      t.el.style.setProperty('--o', i < TOAST_MAX ? '1' : '0');
      t.el.style.zIndex = String(20 - i);
      t.el.classList.toggle('is-back', !toastOpen && i > 0);
      offset += h + TOAST_GAP;
    }
    rg.style.height = (toastOpen && n > 1 ? offset : 76) + 'px';
  }

  function scheduleToast(t, rg) {
    clearTimeout(t.tm);
    t.t0 = Date.now();
    if (!toastPaused) {
      t.tm = setTimeout(function () { dismissToast(t, rg); }, t.left);
    }
  }

  function startToastBar(t, ms, rg) {
    var pb = t.el.querySelector('.u435-pb');
    if (pb) pb.innerHTML = '<i style="animation-duration:' + ms + 'ms"></i>';
    t.left = ms;
    scheduleToast(t, rg);
  }

  function dismissToast(t, rg, dir, quiet) {
    if (t.gone) return;
    t.gone = true;
    clearTimeout(t.tm);
    var el = t.el;
    el.style.pointerEvents = 'none';
    var done = function () {
      el.remove();
      var idx = toasts.indexOf(t);
      if (idx >= 0) toasts.splice(idx, 1);
      layoutToasts(rg);
    };
    layoutToasts(rg);
    if (isReducedMotion() || !el.animate) {
      done();
      return;
    }
    var y = el.style.getPropertyValue('--y') || '0px';
    var s = el.style.getPropertyValue('--s') || '1';
    if (dir) {
      el.animate(
        [
          { transform: 'translate3d(' + (t.dx || 0) + 'px,' + y + ',0) scale(' + s + ')', opacity: 1 },
          { transform: 'translate3d(' + (dir * 360) + 'px,' + y + ',0) scale(' + s + ')', opacity: 0 }
        ],
        { duration: 220, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }
      ).onfinish = done;
    } else {
      el.animate(
        [
          { opacity: quiet ? 0 : 1 },
          { transform: 'translate3d(0,calc(' + y + ' + 12px),0) scale(' + (Number(s) * 0.95) + ')', opacity: 0 }
        ],
        { duration: 220, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' }
      ).onfinish = done;
    }
  }

  function bindSwipe(t, rg) {
    var el = t.el;
    var active = false;
    var x0 = 0;
    el.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.target.closest('button') || t.gone) return;
      active = true;
      x0 = e.clientX;
      t.dx = 0;
      el.classList.add('is-drag');
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });
    el.addEventListener('pointermove', function (e) {
      if (!active) return;
      t.dx = e.clientX - x0;
      el.style.setProperty('--x', t.dx.toFixed(1) + 'px');
      el.style.opacity = String(Math.max(0.35, 1 - Math.abs(t.dx) / 300));
    });
    function end() {
      if (!active) return;
      active = false;
      el.style.opacity = '';
      if (Math.abs(t.dx) > 80) {
        dismissToast(t, rg, t.dx > 0 ? 1 : -1);
        return;
      }
      el.classList.remove('is-drag');
      el.style.setProperty('--x', '0px');
      t.dx = 0;
    }
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }

  function toast(message, opts) {
    var rg = initToastRegion();
    if (!rg) return;
    opts = opts || {};
    var type = opts.type || 'ok';
    var hasUndo = typeof opts.onUndo === 'function';
    var duration = opts.duration || 4200;

    var el = document.createElement('div');
    el.className = 'u435-t';
    el.setAttribute('role', type === 'error' ? 'alert' : 'status');
    var iconClass = type === 'error' ? 'ok is-error' : (type === 'info' ? 'ok is-info' : 'ok');
    var iconSvg = type === 'error'
      ? '<svg viewBox="0 0 24 24"><path d="M12 7v6M12 17h.01"/></svg>'
      : '<svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9"/></svg>';

    el.innerHTML =
      '<span class="u435-ic" aria-hidden="true">' +
      '<span class="' + iconClass + '">' + iconSvg + '</span>' +
      '<span class="bk"><svg viewBox="0 0 24 24"><path d="M9 14 4.5 9.5 9 5"/><path d="M4.5 9.5h9a5.5 5.5 0 0 1 0 11H11"/></svg></span>' +
      '</span>' +
      '<span class="u435-tx"><b></b><b aria-hidden="true">Đã hoàn tác</b></span>' +
      (hasUndo ? '<button type="button" class="u435-un">' + escapeHtml(opts.undoLabel || 'Hoàn tác') + '</button>' : '') +
      '<button type="button" class="u435-x" aria-label="Đóng thông báo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
      '<span class="u435-pb" aria-hidden="true"></span>';

    var bs = el.querySelectorAll('.u435-tx b');
    bs[0].textContent = String(message || '');

    var t = { el: el };
    el.querySelector('.u435-x').addEventListener('click', function () { dismissToast(t, rg); });
    if (hasUndo) {
      el.querySelector('.u435-un').addEventListener('click', function () {
        if (t.undone) return;
        t.undone = true;
        el.classList.add('is-undo');
        bs[0].setAttribute('aria-hidden', 'true');
        bs[1].removeAttribute('aria-hidden');
        try { opts.onUndo(); } catch (err) { /* ignore */ }
        startToastBar(t, 2000, rg);
      });
    }

    bindSwipe(t, rg);
    toasts.push(t);
    if (!isReducedMotion()) {
      el.style.setProperty('--y', '64px');
      el.style.setProperty('--s', '.92');
      el.style.setProperty('--o', '0');
      el.style.transition = 'none';
      rg.appendChild(el);
      void el.offsetWidth;
      el.style.transition = '';
    } else {
      rg.appendChild(el);
    }

    startToastBar(t, duration, rg);
    var live = toasts.filter(function (x) { return !x.gone; });
    if (live.length > TOAST_MAX) dismissToast(live[0], rg, 0, true);
    layoutToasts(rg);
  }

  window.TA1App = {
    toast: toast,
    initAccordion: initAccordion,
    bindMagneticButton: bindMagneticButton,
    encodeAssetPath: encodeAssetPath,
    openLightbox: openLightbox,
    closeLightbox: closeLightbox,
    escapeHtml: escapeHtml
  };

  function boot() {
    var stored = readStoredTheme();
    applyTheme(stored || effectiveTheme(), false);
    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(effectiveTheme() === 'dark' ? 'light' : 'dark', true);
      });
    }
    initLightbox();
    initToastRegion();
    initTabs();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
