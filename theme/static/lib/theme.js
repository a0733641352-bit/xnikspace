'use strict';

// ============================================================
// HaForum Theme – JavaScript
// ============================================================

const HaForum = {

  // --- אתחול ---
  init() {
    this.darkMode.init();
    this.rtl.init();
    this.search.init();
    this.animations.init();
    this.notifications.init();
    this.composer.init();
    this.tooltips.init();
    this.stats.init();
    console.log('[HaForum] ערכת עיצוב הופעלה ✓');
  },

  // --- מצב כהה ---
  darkMode: {
    KEY: 'haforum-dark-mode',

    init() {
      const saved = localStorage.getItem(this.KEY);
      if (saved === 'true' || (saved === null && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        this.enable(false);
      }
      this.renderToggle();
    },

    enable(save = true) {
      document.documentElement.classList.add('dark-mode');
      document.body.classList.add('dark-mode');
      if (save) localStorage.setItem(this.KEY, 'true');
      document.querySelectorAll('[data-dark-icon]').forEach(el => {
        el.textContent = el.dataset.lightIcon || '☀️';
      });
    },

    disable(save = true) {
      document.documentElement.classList.remove('dark-mode');
      document.body.classList.remove('dark-mode');
      if (save) localStorage.setItem(this.KEY, 'false');
      document.querySelectorAll('[data-dark-icon]').forEach(el => {
        el.textContent = el.dataset.darkIcon || '🌙';
      });
    },

    toggle() {
      const isDark = document.body.classList.contains('dark-mode');
      isDark ? this.disable() : this.enable();
    },

    renderToggle() {
      const btn = document.getElementById('dark-mode-toggle');
      if (!btn) return;
      const isDark = document.body.classList.contains('dark-mode');
      btn.innerHTML = isDark ? '☀️' : '🌙';
      btn.setAttribute('title', isDark ? 'מצב בהיר' : 'מצב כהה');
      btn.addEventListener('click', () => this.toggle());
    }
  },

  // --- RTL ---
  rtl: {
    init() {
      document.documentElement.setAttribute('dir', 'rtl');
      document.documentElement.setAttribute('lang', 'he');
      this.fixBootstrapRTL();
      this.fixDropdowns();
      this.fixToasts();
    },

    fixBootstrapRTL() {
      // היפוך chevrons בתפריטים
      document.querySelectorAll('.dropdown-toggle::after').forEach(el => {
        el.style.marginRight = '0.3em';
        el.style.marginLeft = '0';
      });
    },

    fixDropdowns() {
      document.querySelectorAll('.dropdown-menu').forEach(menu => {
        menu.classList.add('dropdown-menu-end');
        menu.style.textAlign = 'right';
      });
    },

    fixToasts() {
      const toastContainer = document.querySelector('.toast-container');
      if (toastContainer) {
        toastContainer.classList.remove('top-0', 'end-0');
        toastContainer.classList.add('top-0', 'start-0');
      }
    }
  },

  // --- חיפוש ---
  search: {
    debounceTimer: null,
    MIN_CHARS: 2,

    init() {
      const inputs = document.querySelectorAll('.haforum-search-input, #search-fields-query, .hero-search input');
      inputs.forEach(input => {
        input.setAttribute('placeholder', 'חפש דיונים, נושאים, משתמשים...');
        input.setAttribute('dir', 'rtl');
        input.addEventListener('input', (e) => this.onInput(e));
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') this.doSearch(input.value);
        });
      });
    },

    onInput(e) {
      clearTimeout(this.debounceTimer);
      const val = e.target.value.trim();
      if (val.length < this.MIN_CHARS) return;
      this.debounceTimer = setTimeout(() => this.suggest(val), 300);
    },

    suggest(query) {
      // הצגת הצעות חיפוש (חיבור ל-API של NodeBB)
      fetch(`/api/search?term=${encodeURIComponent(query)}&in=titlesposts`)
        .then(r => r.json())
        .then(data => this.renderSuggestions(data))
        .catch(() => {});
    },

    renderSuggestions(data) {
      let box = document.getElementById('search-suggestions');
      if (!box) {
        box = document.createElement('div');
        box.id = 'search-suggestions';
        box.className = 'search-suggestions-box';
        box.style.cssText = `
          position:absolute; top:100%; right:0; left:0;
          background:#fff; border:1px solid #e2e8f0;
          border-radius:12px; box-shadow:0 8px 24px rgba(0,0,0,.12);
          z-index:9999; max-height:320px; overflow-y:auto;
          direction:rtl; text-align:right; margin-top:4px;
        `;
        const parent = document.querySelector('.hero-search, .navbar-search');
        if (parent) { parent.style.position = 'relative'; parent.appendChild(box); }
      }

      if (!data || !data.topics || data.topics.length === 0) {
        box.innerHTML = '<div style="padding:16px;color:#94a3b8;font-size:.875rem;">אין תוצאות</div>';
        return;
      }

      box.innerHTML = data.topics.slice(0, 6).map(t => `
        <a href="/topic/${t.slug}" style="
          display:flex; align-items:center; gap:10px;
          padding:12px 16px; text-decoration:none; color:#1e293b;
          border-bottom:1px solid #f1f5f9; transition:background .15s;
        " onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='transparent'">
          <span style="font-size:1rem;">💬</span>
          <span style="font-size:.875rem; font-weight:500;">${this.escHtml(t.title)}</span>
        </a>
      `).join('');

      document.addEventListener('click', (e) => {
        if (!box.contains(e.target)) box.remove();
      }, { once: true });
    },

    doSearch(query) {
      if (query.trim().length < this.MIN_CHARS) return;
      window.location.href = `/search?term=${encodeURIComponent(query)}&in=titlesposts`;
    },

    escHtml(str) {
      return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    }
  },

  // --- אנימציות ---
  animations: {
    init() {
      if (!window.IntersectionObserver) return;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('animate-in');
              entry.target.style.opacity = '1';
            }, i * 60);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

      document.querySelectorAll('.category-card, .topic-row, .post, .sidebar-widget').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
      });
    }
  },

  // --- התראות ---
  notifications: {
    init() {
      this.loadCount();
      setInterval(() => this.loadCount(), 60000);
    },

    loadCount() {
      fetch('/api/notifications?page=1')
        .then(r => r.json())
        .then(data => {
          const count = data.notifications
            ? data.notifications.filter(n => !n.read).length
            : 0;
          this.renderBadge(count);
        })
        .catch(() => {});
    },

    renderBadge(count) {
      const badge = document.getElementById('notif-badge');
      if (!badge) return;
      badge.textContent = count > 99 ? '99+' : count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    },

    showToast(msg, type = 'info') {
      const colors = {
        info:    { bg: '#eff6ff', color: '#2563eb', icon: 'ℹ️' },
        success: { bg: '#ecfdf5', color: '#059669', icon: '✓' },
        warning: { bg: '#fffbeb', color: '#d97706', icon: '⚠️' },
        error:   { bg: '#fff1f2', color: '#dc2626', icon: '✕' }
      };
      const c = colors[type] || colors.info;

      const toast = document.createElement('div');
      toast.style.cssText = `
        position:fixed; top:20px; right:20px; z-index:99999;
        background:${c.bg}; color:${c.color}; border-radius:12px;
        padding:14px 20px; font-size:.9rem; font-weight:600;
        box-shadow:0 8px 24px rgba(0,0,0,.12); direction:rtl;
        display:flex; align-items:center; gap:10px;
        animation:fadeInUp .3s ease both; max-width:360px;
      `;
      toast.innerHTML = `<span>${c.icon}</span><span>${msg}</span>`;
      document.body.appendChild(toast);
      setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 400); }, 4000);
    }
  },

  // --- עורך הודעות ---
  composer: {
    init() {
      this.fixDirection();
      this.addCharCounter();
      this.addMarkdownToolbar();
    },

    fixDirection() {
      const textareas = document.querySelectorAll('textarea, [contenteditable]');
      textareas.forEach(ta => {
        ta.setAttribute('dir', 'rtl');
        ta.style.textAlign = 'right';
        ta.style.fontFamily = "'Heebo', sans-serif";
      });
    },

    addCharCounter() {
      const title = document.querySelector('#title');
      if (!title) return;
      const counter = document.createElement('div');
      counter.style.cssText = 'font-size:.75rem;color:#94a3b8;text-align:left;margin-top:4px;';
      title.parentNode.appendChild(counter);
      title.addEventListener('input', () => {
        const len = title.value.length;
        const max = 80;
        counter.textContent = `${len}/${max}`;
        counter.style.color = len > max * 0.9 ? '#dc2626' : '#94a3b8';
      });
    },

    addMarkdownToolbar() {
      const editor = document.querySelector('.write-container textarea, #content');
      if (!editor) return;

      const toolbar = document.createElement('div');
      toolbar.style.cssText = `
        display:flex; gap:4px; padding:8px; flex-wrap:wrap;
        background:#f8fafc; border-radius:8px 8px 0 0;
        border:1px solid #e2e8f0; border-bottom:none; direction:rtl;
      `;

      const btns = [
        { label: 'ב', title: 'מודגש', wrap: ['**','**'] },
        { label: 'נ', title: 'נטוי',  wrap: ['*','*'] },
        { label: '—', title: 'קו חוצה', wrap: ['~~','~~'] },
        { label: '<>', title: 'קוד',   wrap: ['`','`'] },
        { label: '🔗', title: 'קישור', wrap: ['[','](url)'] },
        { label: '>', title: 'ציטוט', prefix: '> ' },
      ];

      btns.forEach(b => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.title = b.title;
        btn.textContent = b.label;
        btn.style.cssText = `
          border:1px solid #e2e8f0; background:#fff; border-radius:6px;
          padding:4px 10px; font-size:.85rem; cursor:pointer; font-weight:700;
          transition:all .15s; font-family:'Heebo',sans-serif;
        `;
        btn.addEventListener('mouseenter', () => btn.style.background = '#eff6ff');
        btn.addEventListener('mouseleave', () => btn.style.background = '#fff');
        btn.addEventListener('click', () => {
          if (b.wrap) this.wrapSelection(editor, b.wrap[0], b.wrap[1]);
          if (b.prefix) this.prefixLine(editor, b.prefix);
          editor.focus();
        });
        toolbar.appendChild(btn);
      });

      editor.parentNode.insertBefore(toolbar, editor);
    },

    wrapSelection(el, before, after) {
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const selected = el.value.substring(start, end);
      el.value = el.value.substring(0, start) + before + selected + after + el.value.substring(end);
      el.selectionStart = start + before.length;
      el.selectionEnd = end + before.length;
    },

    prefixLine(el, prefix) {
      const start = el.selectionStart;
      const lineStart = el.value.lastIndexOf('\n', start - 1) + 1;
      el.value = el.value.substring(0, lineStart) + prefix + el.value.substring(lineStart);
      el.selectionStart = el.selectionEnd = start + prefix.length;
    }
  },

  // --- Tooltips ---
  tooltips: {
    init() {
      document.querySelectorAll('[title]').forEach(el => {
        el.addEventListener('mouseenter', (e) => this.show(e.target));
        el.addEventListener('mouseleave', () => this.hide());
      });
    },

    show(el) {
      const text = el.getAttribute('title');
      if (!text) return;
      el._origTitle = text;
      el.removeAttribute('title');

      const tip = document.createElement('div');
      tip.id = 'haforum-tooltip';
      tip.textContent = text;
      tip.style.cssText = `
        position:fixed; background:#1e293b; color:#f1f5f9;
        padding:6px 12px; border-radius:8px; font-size:.78rem;
        z-index:99999; pointer-events:none; white-space:nowrap;
        font-family:'Heebo',sans-serif; direction:rtl;
        box-shadow:0 4px 12px rgba(0,0,0,.2);
      `;
      document.body.appendChild(tip);

      const rect = el.getBoundingClientRect();
      tip.style.top = (rect.top - tip.offsetHeight - 8) + 'px';
      tip.style.left = (rect.left + rect.width / 2 - tip.offsetWidth / 2) + 'px';
    },

    hide() {
      const tip = document.getElementById('haforum-tooltip');
      if (tip) tip.remove();
    }
  },

  // --- סטטיסטיקות חיות ---
  stats: {
    init() {
      this.loadStats();
    },

    loadStats() {
      fetch('/api/admin/analytics/daily')
        .then(r => r.json())
        .then(data => this.renderStats(data))
        .catch(() => {});
    },

    renderStats(data) {
      const containers = document.querySelectorAll('[data-stat]');
      containers.forEach(el => {
        const key = el.dataset.stat;
        if (data[key] !== undefined) {
          el.textContent = Number(data[key]).toLocaleString('he-IL');
        }
      });
    }
  }
};

// הפעלה
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => HaForum.init());
} else {
  HaForum.init();
}

window.HaForum = HaForum;
