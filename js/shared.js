/* ==========================================================================
   Medium Clone - Shared UI Shell (Navbar, Left Sidebar, Modals, Theme, Toasts)
   ========================================================================== */

(function (global) {
  const ICONS = {
    menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7.5"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>`,
    games: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/></svg>`,
    write: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    bell: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    home: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5z"/></svg>`,
    homeFilled: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5L2.5 10.2V21h6.8v-6.2h5.4V21h6.8V10.2L12 2.5z"/></svg>`,
    library: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 4h11a1 1 0 0 1 1 1v15l-6.5-4.2L5 20V5a1 1 0 0 1 1-1z"/></svg>`,
    profile: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/></svg>`,
    stories: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="13" y2="16"/></svg>`,
    stats: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="13" width="4" height="7" rx="1"/><rect x="10" y="9" width="4" height="11" rx="1"/><rect x="16" y="4" width="4" height="16" rx="1"/></svg>`,
    following: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 19.5a6.5 6.5 0 0 1 13 0"/><circle cx="17.5" cy="9.5" r="2.5"/><path d="M16 14.5a5 5 0 0 1 5.5 5"/></svg>`,
    plus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    star: `<svg width="15" height="15" viewBox="0 0 24 24" fill="#ffc017"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`,
    clap: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M11 5V3M15.5 6.5l1.5-1.5M6.5 6.5L5 5"/><path d="M7 13.5l5-5a1.8 1.8 0 0 1 2.5 2.5L12 13.5l4.2-4.2a1.7 1.7 0 0 1 2.4 2.4l-5.6 5.6a5 5 0 0 1-7.1 0l-.4-.4a5 5 0 0 1 0-7.1l4.1-4.1a1.6 1.6 0 0 1 2.3 2.3L7 13.5z"/></svg>`,
    comment: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" opacity="0.82"><path d="M12 3C6.48 3 2 6.8 2 11.5c0 2.38 1.15 4.53 3 6.06V21l3.64-1.95c1.05.29 2.18.45 3.36.45 5.52 0 10-3.8 10-8.5S17.52 3 12 3z"/></svg>`,
    repost: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
    dislike: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg>`,
    bookmark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/><line x1="12" y1="7" x2="12" y2="13"/><line x1="9" y1="10" x2="15" y2="10"/></svg>`,
    bookmarkSaved: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    more: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>`,
    compass: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`
  };

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
  }

  function showToast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2600);
  }

  function initShell(options) {
    const opts = Object.assign({
      activeNav: 'home',
      showPromoBanner: false,
      searchPlaceholder: 'Search',
      searchChip: null,
      onSearch: null,
      writeStyle: 'pill' // 'pill' on home, 'subtle' on other pages
    }, options);

    const state = global.MediumStore.loadState();
    applyTheme(state.theme);

    const headerTarget = document.getElementById('app-header');
    const sidebarTarget = document.getElementById('app-sidebar');
    const shellEl = document.querySelector('.app-shell');

    if (shellEl && state.sidebarCollapsed) {
      shellEl.classList.add('sidebar-collapsed');
    }

    if (headerTarget) {
      const chipHtml = opts.searchChip
        ? `<span class="search-filter-chip" id="search-chip">From ${opts.searchChip} <button type="button" id="clear-search-chip" aria-label="Clear filter">&times;</button></span>`
        : '';

      const writeBtnHtml = opts.writeStyle === 'pill'
        ? `<a href="write.html" class="write-pill" title="Write a story">${ICONS.write}<span>Write</span></a>`
        : `<a href="write.html" class="write-link-subtle" title="Write a story">${ICONS.write}<span>Write</span></a>`;

      headerTarget.innerHTML = `
        <header class="top-header">
          <div class="header-left">
            <button type="button" class="icon-btn" id="sidebar-toggle-btn" aria-label="Toggle navigation sidebar">
              ${ICONS.menu}
            </button>
            <a href="index.html" class="brand-logo" aria-label="Medium Home">Medium</a>
            <div class="search-box" role="search">
              ${ICONS.search}
              ${chipHtml}
              <input type="text" id="global-search-input" placeholder="${opts.searchPlaceholder}" aria-label="Search Medium" />
            </div>
          </div>

          <div class="header-right">
            <button type="button" class="pill-btn play-games-btn" id="play-games-btn">
              ${ICONS.games}
              <span>Play Games</span>
            </button>

            ${writeBtnHtml}

            <button type="button" class="icon-btn" id="theme-toggle-btn" title="Switch Dark / Light theme" aria-label="Toggle theme">
              ${state.theme === 'dark' ? ICONS.sun : ICONS.moon}
            </button>

            <div class="notif-wrapper">
              <button type="button" class="icon-btn" id="notif-btn" aria-label="Notifications">
                ${ICONS.bell}
                <span class="notif-dot"></span>
              </button>
              <div class="dropdown-panel" id="notif-dropdown">
                <div class="dropdown-header">
                  <span>Notifications</span>
                  <button type="button" id="mark-read-btn" style="font-size:12px;color:var(--accent-green);font-weight:500;">Mark all read</button>
                </div>
                <div id="notif-list"></div>
              </div>
            </div>

            <div class="profile-menu-wrapper">
              <button type="button" class="avatar-btn" id="user-menu-btn" aria-label="User menu">
                ${state.user.initial}
              </button>
              <div class="dropdown-panel" id="user-dropdown" style="width:240px;">
                <div class="dropdown-header" style="flex-direction:column;align-items:flex-start;gap:2px;">
                  <span style="font-size:14px;color:var(--text-primary);">${state.user.name}</span>
                  <span style="font-size:12px;color:var(--text-muted);font-weight:400;">${state.user.handle}</span>
                </div>
                <a href="profile.html" class="dropdown-item">${ICONS.profile} <span>Profile</span></a>
                <a href="library.html" class="dropdown-item">${ICONS.library} <span>Library</span></a>
                <a href="stories.html" class="dropdown-item">${ICONS.stories} <span>Stories</span></a>
                <a href="stats.html" class="dropdown-item">${ICONS.stats} <span>Stats</span></a>
                <div class="dropdown-divider"></div>
                <button type="button" class="dropdown-item" id="menu-theme-btn">
                  ${state.theme === 'dark' ? ICONS.sun : ICONS.moon}
                  <span>${state.theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
                </button>
                <button type="button" class="dropdown-item" id="menu-upgrade-btn">
                  ${ICONS.star}
                  <span>Upgrade Membership</span>
                </button>
                <div class="dropdown-divider"></div>
                <button type="button" class="dropdown-item" id="menu-reset-btn" style="color:var(--accent-red);">
                  <span>Reset Demo Data</span>
                </button>
              </div>
            </div>
          </div>
        </header>
      `;
    }

    if (sidebarTarget) {
      const navItems = [
        { key: 'home', label: 'Home', href: 'index.html', icon: opts.activeNav === 'home' ? ICONS.homeFilled : ICONS.home },
        { key: 'library', label: 'Library', href: 'library.html', icon: ICONS.library },
        { key: 'profile', label: 'Profile', href: 'profile.html', icon: ICONS.profile },
        { key: 'stories', label: 'Stories', href: 'stories.html', icon: ICONS.stories },
        { key: 'stats', label: 'Stats', href: 'stats.html', icon: ICONS.stats }
      ];

      const followedWritersHtml = (state.followedWriters || []).length > 0
        ? `<div class="sidebar-following-list">
            ${state.followedWriters.map((w) => `
              <a href="profile.html?writer=${encodeURIComponent(w)}" class="sidebar-followed-item">
                <span class="sidebar-followed-dot">${w.charAt(0).toUpperCase()}</span>
                <span>${w}</span>
              </a>
            `).join('')}
          </div>`
        : '';

      sidebarTarget.innerHTML = `
        <aside class="left-sidebar" aria-label="Main navigation">
          <nav class="sidebar-nav">
            ${navItems.map((item) => `
              <a href="${item.href}" class="sidebar-link ${opts.activeNav === item.key ? 'active' : ''}">
                ${item.icon}
                <span>${item.label}</span>
              </a>
            `).join('')}
          </nav>

          <div class="sidebar-divider"></div>

          <div class="sidebar-following-title">
            ${ICONS.following}
            <span>Following</span>
          </div>

          ${followedWritersHtml}

          <div class="sidebar-suggestions-box">
            <span style="margin-top:2px;color:var(--text-secondary);">${ICONS.plus}</span>
            <div>
              <div>Find writers and publications to follow.</div>
              <a href="library.html?tab=suggestions" class="sidebar-suggestions-link">See suggestions</a>
            </div>
          </div>

          <div class="sidebar-part-badge">
            College Clone · 4-Part Frontend
          </div>
        </aside>
      `;
    }

    // Promo banner
    const promoTarget = document.getElementById('promo-banner-slot');
    if (promoTarget && opts.showPromoBanner && !state.promoDismissed) {
      promoTarget.innerHTML = `
        <div class="promo-banner" id="welcome-promo-banner">
          <span class="promo-badge">Welcome Offer</span>
          <span>Access to everything. Now 30% off. <button type="button" class="promo-link" id="open-upgrade-from-banner">Upgrade now</button></span>
          <button type="button" class="promo-close" id="dismiss-promo-btn" aria-label="Dismiss offer">&times;</button>
        </div>
      `;
      const dismissBtn = document.getElementById('dismiss-promo-btn');
      if (dismissBtn) {
        dismissBtn.addEventListener('click', () => {
          const s = global.MediumStore.loadState();
          s.promoDismissed = true;
          global.MediumStore.saveState(s);
          promoTarget.innerHTML = '';
        });
      }
      const upgradeLink = document.getElementById('open-upgrade-from-banner');
      if (upgradeLink) {
        upgradeLink.addEventListener('click', openUpgradeModal);
      }
    }

    // Notifications rendering
    renderNotifications();

    // Wire events
    const sidebarBtn = document.getElementById('sidebar-toggle-btn');
    if (sidebarBtn && shellEl) {
      sidebarBtn.addEventListener('click', () => {
        if (window.innerWidth <= 1080) {
          shellEl.classList.toggle('sidebar-mobile-open');
        } else {
          shellEl.classList.toggle('sidebar-collapsed');
          const s = global.MediumStore.loadState();
          s.sidebarCollapsed = shellEl.classList.contains('sidebar-collapsed');
          global.MediumStore.saveState(s);
        }
      });
    }

    const searchInput = document.getElementById('global-search-input');
    if (searchInput) {
      const urlParams = new URLSearchParams(window.location.search);
      const qParam = urlParams.get('q');
      if (qParam) searchInput.value = qParam;

      searchInput.addEventListener('input', (e) => {
        if (typeof opts.onSearch === 'function') {
          opts.onSearch(e.target.value);
        }
      });

      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && typeof opts.onSearch !== 'function') {
          const val = searchInput.value.trim();
          window.location.href = val ? `index.html?q=${encodeURIComponent(val)}` : 'index.html';
        }
      });
    }

    const clearChipBtn = document.getElementById('clear-search-chip');
    if (clearChipBtn) {
      clearChipBtn.addEventListener('click', () => {
        const chip = document.getElementById('search-chip');
        if (chip) chip.remove();
        window.location.href = 'index.html';
      });
    }

    // Theme toggles
    function toggleTheme() {
      const s = global.MediumStore.loadState();
      s.theme = s.theme === 'dark' ? 'light' : 'dark';
      global.MediumStore.saveState(s);
      applyTheme(s.theme);
      const btn = document.getElementById('theme-toggle-btn');
      if (btn) btn.innerHTML = s.theme === 'dark' ? ICONS.sun : ICONS.moon;
      const menuBtn = document.getElementById('menu-theme-btn');
      if (menuBtn) {
        menuBtn.innerHTML = `${s.theme === 'dark' ? ICONS.sun : ICONS.moon}<span>${s.theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>`;
      }
      showToast(`Switched to ${s.theme === 'dark' ? 'Dark' : 'Light'} Mode`);
      window.dispatchEvent(new CustomEvent('medium:themechange', { detail: s.theme }));
    }

    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    const menuThemeBtn = document.getElementById('menu-theme-btn');
    if (menuThemeBtn) menuThemeBtn.addEventListener('click', toggleTheme);

    // Dropdown toggles
    const notifBtn = document.getElementById('notif-btn');
    const notifDrop = document.getElementById('notif-dropdown');
    const userBtn = document.getElementById('user-menu-btn');
    const userDrop = document.getElementById('user-dropdown');

    if (notifBtn && notifDrop) {
      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifDrop.classList.toggle('open');
        if (userDrop) userDrop.classList.remove('open');
      });
    }

    if (userBtn && userDrop) {
      userBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        userDrop.classList.toggle('open');
        if (notifDrop) notifDrop.classList.remove('open');
      });
    }

    document.addEventListener('click', (e) => {
      if (notifDrop && !notifDrop.contains(e.target) && e.target !== notifBtn) {
        notifDrop.classList.remove('open');
      }
      if (userDrop && !userDrop.contains(e.target) && e.target !== userBtn) {
        userDrop.classList.remove('open');
      }
    });

    const markReadBtn = document.getElementById('mark-read-btn');
    if (markReadBtn) {
      markReadBtn.addEventListener('click', () => {
        const dot = document.querySelector('.notif-dot');
        if (dot) dot.style.display = 'none';
        document.querySelectorAll('.notif-item-unread').forEach((el) => {
          el.classList.remove('notif-item-unread');
        });
        showToast('All notifications marked as read');
      });
    }

    const upgradeMenuBtn = document.getElementById('menu-upgrade-btn');
    if (upgradeMenuBtn) {
      upgradeMenuBtn.addEventListener('click', () => {
        if (userDrop) userDrop.classList.remove('open');
        openUpgradeModal();
      });
    }

    const resetMenuBtn = document.getElementById('menu-reset-btn');
    if (resetMenuBtn) {
      resetMenuBtn.addEventListener('click', () => {
        global.MediumStore.resetState();
        showToast('Demo data reset! Reloading...');
        setTimeout(() => window.location.reload(), 600);
      });
    }

    const gamesBtn = document.getElementById('play-games-btn');
    if (gamesBtn) {
      gamesBtn.addEventListener('click', openGamesModal);
    }
  }

  function renderNotifications() {
    const listEl = document.getElementById('notif-list');
    if (!listEl) return;
    const notifs = global.MediumStore.DEFAULT_NOTIFICATIONS;
    listEl.innerHTML = notifs.map((n) => `
      <a href="${n.link}" class="dropdown-item ${n.unread ? 'notif-item-unread' : ''}" style="flex-direction:column;align-items:flex-start;gap:4px;">
        <span style="font-size:13px;line-height:1.4;color:var(--text-primary);">${n.text}</span>
        <span style="font-size:11.5px;color:var(--text-muted);">${n.time}</span>
      </a>
    `).join('');
  }

  function ensureModalRoot() {
    let backdrop = document.getElementById('shared-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'shared-modal-backdrop';
      backdrop.className = 'modal-backdrop';
      backdrop.innerHTML = `<div class="modal-dialog" id="shared-modal-dialog"></div>`;
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal();
      });
    }
    return backdrop;
  }

  function openModal(html) {
    const backdrop = ensureModalRoot();
    const dialog = document.getElementById('shared-modal-dialog');
    dialog.innerHTML = `
      <button type="button" class="modal-close" id="shared-modal-close" aria-label="Close modal">&times;</button>
      ${html}
    `;
    backdrop.classList.add('open');
    document.getElementById('shared-modal-close').addEventListener('click', closeModal);
  }

  function closeModal() {
    const backdrop = document.getElementById('shared-modal-backdrop');
    if (backdrop) backdrop.classList.remove('open');
  }

  function openUpgradeModal() {
    openModal(`
      <div style="text-align:center;padding:8px 4px;">
        <span class="promo-badge" style="display:inline-block;margin-bottom:14px;">Welcome Offer · 30% Off</span>
        <h2 style="font-family:var(--font-serif);font-size:30px;margin:0 0 10px;">Support great writing on Medium</h2>
        <p style="color:var(--text-secondary);font-size:14.5px;margin:0 0 22px;">
          Get unlimited access to every member-only story, listen to audio narrations, and unlock Pro Writer Tools.
        </p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;text-align:left;margin-bottom:22px;">
          <div style="border:1px solid var(--border-strong);border-radius:10px;padding:16px;">
            <div style="font-weight:600;margin-bottom:4px;">Medium Member</div>
            <div style="font-size:22px;font-weight:700;margin-bottom:6px;">$3.50 <span style="font-size:13px;font-weight:400;color:var(--text-muted);">/ month</span></div>
            <div style="font-size:12.5px;color:var(--text-secondary);">Read everything ad-free &amp; support writers you love.</div>
          </div>
          <div style="border:1.5px solid var(--accent-green);border-radius:10px;padding:16px;">
            <div style="font-weight:600;margin-bottom:4px;color:var(--accent-green);">Friend of Medium</div>
            <div style="font-size:22px;font-weight:700;margin-bottom:6px;">$10.50 <span style="font-size:13px;font-weight:400;color:var(--text-muted);">/ month</span></div>
            <div style="font-size:12.5px;color:var(--text-secondary);">4x writer earnings &amp; share friend links freely.</div>
          </div>
        </div>
        <button type="button" class="pill-btn green" id="confirm-upgrade-btn" style="width:100%;justify-content:center;height:42px;">
          Claim 30% Welcome Offer (Demo)
        </button>
      </div>
    `);
    document.getElementById('confirm-upgrade-btn').addEventListener('click', () => {
      closeModal();
      showToast('Demo Membership activated! Enjoy reading.');
    });
  }

  function openGamesModal() {
    const questions = [
      {
        q: 'Which metric measures how many viewers finished reading your story?',
        opts: ['Views', 'Read Ratio', 'Impressions', 'Bookmarks'],
        ans: 1
      },
      {
        q: 'What does "TK" mean in Medium drafting etiquette?',
        opts: ['To Come (placeholder reminder)', 'Top Keyword', 'Track Knowledge', 'Text Kernel'],
        ans: 0
      },
      {
        q: 'How many claps can a single Medium reader give one story?',
        opts: ['1', '10', 'Up to 50', 'Unlimited'],
        ans: 2
      }
    ];
    let idx = 0;
    let score = 0;

    function renderQuiz() {
      if (idx >= questions.length) {
        openModal(`
          <div style="text-align:center;padding:12px 0;">
            <div style="font-size:36px;margin-bottom:8px;">🎉</div>
            <h2 style="font-family:var(--font-serif);font-size:26px;margin:0 0 8px;">Daily Medium Trivia Complete!</h2>
            <p style="color:var(--text-secondary);margin-bottom:20px;">You scored <strong>${score} / ${questions.length}</strong>.</p>
            <button type="button" class="pill-btn solid" id="game-done-btn" style="margin:0 auto;">Back to Reading</button>
          </div>
        `);
        document.getElementById('game-done-btn').addEventListener('click', closeModal);
        return;
      }
      const item = questions[idx];
      openModal(`
        <div>
          <div style="font-size:12px;color:var(--accent-green);font-weight:600;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px;">
            Medium Daily Trivia · Question ${idx + 1} of ${questions.length}
          </div>
          <h3 style="font-family:var(--font-serif);font-size:22px;margin:0 0 18px;line-height:1.35;">${item.q}</h3>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${item.opts.map((opt, i) => `
              <button type="button" class="pill-btn quiz-opt-btn" data-idx="${i}" style="justify-content:flex-start;height:auto;padding:12px 16px;border-radius:8px;text-align:left;">
                ${opt}
              </button>
            `).join('')}
          </div>
        </div>
      `);
      document.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const chosen = Number(btn.dataset.idx);
          if (chosen === item.ans) {
            score++;
            showToast('Correct!');
          } else {
            showToast(`Answer: ${item.opts[item.ans]}`);
          }
          idx++;
          setTimeout(renderQuiz, 350);
        });
      });
    }
    renderQuiz();
  }

  global.MediumShell = {
    ICONS,
    initShell,
    showToast,
    openModal,
    closeModal,
    openUpgradeModal,
    openGamesModal
  };
})(window);
