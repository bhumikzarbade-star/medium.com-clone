/* ==========================================================================
   PART 2: Profile, Reading Lists, Library & Suggestions Logic
   ========================================================================== */

(function () {
  const { MediumStore, MediumShell } = window;

  const isProfilePage = Boolean(document.getElementById('profile-page-root'));
  const isLibraryPage = Boolean(document.getElementById('library-page-root'));

  let activeProfileTab = 'home';
  let activeLibraryTab = 'lists';
  let profileSearchQuery = '';
  let isEditingAbout = false;

  const lockSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-1px;margin-left:6px;"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;

  function renderReadingListCard(list, state, allArticles) {
    const count = (list.articleIds || []).length;
    const countText = count === 0 ? 'No stories' : `${count} ${count === 1 ? 'story' : 'stories'}`;
    const thumbs = (list.articleIds || [])
      .slice(0, 3)
      .map((id) => allArticles.find((a) => a.id === id))
      .filter(Boolean)
      .map((a) => a.thumbnail);

    return `
      <div class="reading-list-card" data-list-id="${list.id}">
        <div class="reading-list-info">
          <div>
            <div class="reading-list-owner">
              <span class="avatar-circle" style="width:20px;height:20px;font-size:10px;background:#0b57a4;">${state.user.initial}</span>
              <span>${state.user.name}</span>
            </div>
            <h3 class="reading-list-title">${list.name}</h3>
          </div>
          <div class="reading-list-meta-row">
            <div>
              <span>${countText}</span>
              ${list.isPrivate ? lockSvg : ''}
            </div>
            <button type="button" class="icon-btn open-list-modal-btn" data-list-id="${list.id}" aria-label="View list details" style="width:28px;height:28px;">
              ${MediumShell.ICONS.more}
            </button>
          </div>
        </div>
        <div class="reading-list-mosaic">
          <div class="mosaic-slot">${thumbs[0] ? `<img src="${thumbs[0]}" alt="" />` : ''}</div>
          <div class="mosaic-slot">${thumbs[1] ? `<img src="${thumbs[1]}" alt="" />` : ''}</div>
          <div class="mosaic-slot">${thumbs[2] ? `<img src="${thumbs[2]}" alt="" />` : ''}</div>
        </div>
      </div>
    `;
  }

  function openListModal(listId) {
    const state = MediumStore.loadState();
    const allArticles = MediumStore.getAllArticles(state);
    const list = state.lists.find((l) => l.id === listId);
    if (!list) return;
    const stories = (list.articleIds || []).map((id) => allArticles.find((a) => a.id === id)).filter(Boolean);

    MediumShell.openModal(`
      <h2 style="font-family:var(--font-serif);margin:0 0 6px;">${list.name}</h2>
      <p style="font-size:13.5px;color:var(--text-secondary);margin:0 0 18px;">
        ${stories.length} ${stories.length === 1 ? 'story' : 'stories'} ${list.isPrivate ? '· Private list' : '· Public list'}
      </p>
      ${stories.length === 0
        ? `<p style="color:var(--text-muted);font-size:14px;">No stories in this list yet. Click the bookmark icon on any story in the Home feed to save it here!</p>`
        : stories.map((a) => `
          <div class="compact-story-item">
            <div style="min-width:0;">
              <a href="article.html?id=${encodeURIComponent(a.id)}" style="font-weight:600;display:block;margin-bottom:3px;">${a.title}</a>
              <span style="font-size:12.5px;color:var(--text-muted);">${a.author} · ${a.date}</span>
            </div>
            <button type="button" class="pill-btn remove-from-list-btn" data-art-id="${a.id}" style="height:30px;padding:0 12px;font-size:12px;">Remove</button>
          </div>
        `).join('')}
    `);

    document.querySelectorAll('.remove-from-list-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = MediumStore.loadState();
        const target = s.lists.find((l) => l.id === listId);
        if (target) {
          target.articleIds = target.articleIds.filter((id) => id !== btn.dataset.artId);
          MediumStore.saveState(s);
          MediumShell.showToast('Removed from list');
          openListModal(listId);
          if (isProfilePage) renderProfileTab();
          if (isLibraryPage) renderLibraryTab();
        }
      });
    });
  }

  /* ========================================================================
     Profile Page Rendering
     ======================================================================== */
  function renderProfileTab() {
    const contentEl = document.getElementById('profile-tab-content');
    if (!contentEl) return;

    const state = MediumStore.loadState();
    const allArticles = MediumStore.getAllArticles(state);

    document.getElementById('profile-display-name').textContent = state.user.name;
    document.getElementById('profile-avatar').textContent = state.user.initial;
    document.getElementById('profile-stats-summary').textContent =
      `${state.user.followers} Followers · ${state.user.followingCount + state.followedWriters.length} Following`;

    if (activeProfileTab === 'home') {
      const filteredLists = state.lists.filter((l) =>
        !profileSearchQuery || l.name.toLowerCase().includes(profileSearchQuery)
      );
      contentEl.innerHTML = filteredLists.length
        ? filteredLists.map((l) => renderReadingListCard(l, state, allArticles)).join('')
        : `<p style="color:var(--text-muted);">No lists match "${profileSearchQuery}".</p>`;

      contentEl.querySelectorAll('.open-list-modal-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          openListModal(btn.dataset.listId);
        });
      });
      contentEl.querySelectorAll('.reading-list-card').forEach((card) => {
        card.addEventListener('click', () => openListModal(card.dataset.listId));
      });
    } else if (activeProfileTab === 'reposts') {
      const reposts = state.repostedIds
        .map((id) => allArticles.find((a) => a.id === id))
        .filter(Boolean)
        .filter((a) => !profileSearchQuery || a.title.toLowerCase().includes(profileSearchQuery));

      if (reposts.length === 0) {
        contentEl.innerHTML = `
          <div style="padding:48px 0;text-align:center;color:var(--text-secondary);">
            <p style="margin-bottom:12px;">You haven't reposted any stories yet.</p>
            <a href="index.html" class="pill-btn">Browse Home feed</a>
          </div>
        `;
        return;
      }

      contentEl.innerHTML = reposts.map((a) => `
        <div class="compact-story-item">
          <div>
            <div style="font-size:12px;color:var(--accent-green);margin-bottom:4px;">Reposted by ${state.user.name}</div>
            <a href="article.html?id=${encodeURIComponent(a.id)}" style="font-size:18px;font-weight:700;display:block;margin-bottom:4px;">${a.title}</a>
            <div style="font-size:13.5px;color:var(--text-secondary);">${a.author} · ${a.date}</div>
          </div>
          <a href="article.html?id=${encodeURIComponent(a.id)}" class="pill-btn">Read</a>
        </div>
      `).join('');
    } else if (activeProfileTab === 'activity') {
      const claps = state.clappedIds.map((id) => allArticles.find((a) => a.id === id)).filter(Boolean);
      const highlights = state.highlights || [];
      if (claps.length === 0 && highlights.length === 0) {
        contentEl.innerHTML = `<p style="color:var(--text-secondary);padding:32px 0;">No recent claps or highlights yet.</p>`;
        return;
      }
      contentEl.innerHTML = `
        <h3 style="font-size:16px;margin:0 0 12px;">Recent Claps (${claps.length})</h3>
        ${claps.length === 0
          ? `<p style="color:var(--text-muted);font-size:14px;margin-bottom:24px;">Clap on stories from the Home feed to see them here.</p>`
          : claps.map((a) => `
            <div class="compact-story-item">
              <div>
                <a href="article.html?id=${encodeURIComponent(a.id)}" style="font-weight:600;">${a.title}</a>
                <div style="font-size:12.5px;color:var(--text-muted);">Clapped · ${a.author}</div>
              </div>
              <a href="article.html?id=${encodeURIComponent(a.id)}" class="pill-btn" style="height:30px;font-size:12px;">Open</a>
            </div>
          `).join('')}
        <h3 style="font-size:16px;margin:28px 0 12px;">Highlights (${highlights.length})</h3>
        ${highlights.map((h) => `
          <div class="highlight-card">
            <div class="highlight-quote">"${h.quote}"</div>
            <div style="font-size:12.5px;color:var(--text-muted);">From <a href="article.html?id=${encodeURIComponent(h.articleId)}" style="text-decoration:underline;">${h.articleTitle}</a> · ${h.author}</div>
          </div>
        `).join('')}
      `;
    } else if (activeProfileTab === 'about') {
      if (isEditingAbout) {
        contentEl.innerHTML = `
          <div class="about-card">
            <label style="font-size:13px;color:var(--text-muted);display:block;margin-bottom:6px;">Headline</label>
            <input type="text" id="edit-about-title" value="${state.user.aboutTitle.replace(/"/g, '&quot;')}" style="width:100%;padding:10px 12px;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-input);font-size:16px;font-weight:600;" />
            <label style="font-size:13px;color:var(--text-muted);display:block;margin-top:14px;">About Story</label>
            <textarea class="about-textarea" id="edit-about-body">${state.user.aboutBody}</textarea>
            <div style="display:flex;gap:10px;justify-content:flex-end;">
              <button type="button" class="pill-btn" id="cancel-about-btn">Cancel</button>
              <button type="button" class="pill-btn green" id="save-about-btn">Save</button>
            </div>
          </div>
        `;
        document.getElementById('cancel-about-btn').addEventListener('click', () => {
          isEditingAbout = false;
          renderProfileTab();
        });
        document.getElementById('save-about-btn').addEventListener('click', () => {
          const s = MediumStore.loadState();
          s.user.aboutTitle = document.getElementById('edit-about-title').value.trim() || s.user.aboutTitle;
          s.user.aboutBody = document.getElementById('edit-about-body').value.trim() || s.user.aboutBody;
          MediumStore.saveState(s);
          isEditingAbout = false;
          MediumShell.showToast('About page updated');
          renderProfileTab();
        });
      } else {
        contentEl.innerHTML = `
          <div class="about-card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;">
              <h2 style="font-family:var(--font-serif);font-size:26px;margin:0;">${state.user.aboutTitle}</h2>
              <button type="button" class="pill-btn" id="edit-about-btn">Edit</button>
            </div>
            <p style="font-size:16px;line-height:1.7;color:var(--text-secondary);white-space:pre-line;margin:0 0 18px;">${state.user.aboutBody}</p>
            <div style="font-size:13px;color:var(--text-muted);border-top:1px solid var(--border-subtle);padding-top:14px;">
              Medium member since 2026 · ${state.user.followers} Followers · ${state.user.followingCount + state.followedWriters.length} Following
            </div>
          </div>
        `;
        document.getElementById('edit-about-btn').addEventListener('click', () => {
          isEditingAbout = true;
          renderProfileTab();
        });
      }
    }
  }

  function initProfilePage() {
    const state = MediumStore.loadState();
    const params = new URLSearchParams(window.location.search);
    if (params.get('tab')) activeProfileTab = params.get('tab');

    MediumShell.initShell({
      activeNav: 'profile',
      showPromoBanner: true,
      searchPlaceholder: 'Search profile',
      searchChip: 'Dhruvzarba...',
      writeStyle: 'subtle',
      onSearch: (q) => {
        profileSearchQuery = q.trim().toLowerCase();
        renderProfileTab();
      }
    });

    const tooltip = document.getElementById('about-callout-tooltip');
    const dismissTip = document.getElementById('dismiss-about-tooltip');
    if (dismissTip && tooltip) {
      dismissTip.addEventListener('click', () => {
        tooltip.style.display = 'none';
      });
    }

    document.querySelectorAll('[data-profile-tab]').forEach((btn) => {
      if (btn.dataset.profileTab === activeProfileTab) btn.classList.add('active');
      else btn.classList.remove('active');
      btn.addEventListener('click', () => {
        activeProfileTab = btn.dataset.profileTab;
        document.querySelectorAll('[data-profile-tab]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (tooltip && activeProfileTab === 'about') tooltip.style.display = 'none';
        renderProfileTab();
      });
    });

    const moreBtn = document.getElementById('profile-more-btn');
    if (moreBtn) {
      moreBtn.addEventListener('click', () => {
        const s = MediumStore.loadState();
        MediumShell.openModal(`
          <h3 style="margin:0 0 16px;">Edit Profile</h3>
          <label style="font-size:13px;color:var(--text-muted);display:block;margin-bottom:6px;">Display Name</label>
          <input type="text" id="modal-profile-name" value="${s.user.name}" style="width:100%;padding:10px 12px;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-input);margin-bottom:14px;" />
          <label style="font-size:13px;color:var(--text-muted);display:block;margin-bottom:6px;">Short Bio</label>
          <textarea id="modal-profile-bio" style="width:100%;min-height:80px;padding:10px 12px;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-input);margin-bottom:16px;">${s.user.bio}</textarea>
          <div style="display:flex;justify-content:space-between;gap:10px;">
            <button type="button" class="pill-btn" id="copy-profile-link">Copy profile link</button>
            <button type="button" class="pill-btn green" id="save-profile-modal">Save changes</button>
          </div>
        `);
        document.getElementById('copy-profile-link').addEventListener('click', () => {
          MediumShell.showToast(`Copied medium.com/${s.user.handle}`);
        });
        document.getElementById('save-profile-modal').addEventListener('click', () => {
          const updated = MediumStore.loadState();
          const newName = document.getElementById('modal-profile-name').value.trim();
          const newBio = document.getElementById('modal-profile-bio').value.trim();
          if (newName) {
            updated.user.name = newName;
            updated.user.initial = newName.charAt(0).toUpperCase();
          }
          if (newBio) updated.user.bio = newBio;
          MediumStore.saveState(updated);
          MediumShell.closeModal();
          MediumShell.showToast('Profile saved');
          renderProfileTab();
        });
      });
    }

    renderProfileTab();
  }

  /* ========================================================================
     Library Page Rendering
     ======================================================================== */
  function renderLibraryTab() {
    const contentEl = document.getElementById('library-tab-content');
    if (!contentEl) return;

    const state = MediumStore.loadState();
    const allArticles = MediumStore.getAllArticles(state);

    if (activeLibraryTab === 'lists') {
      contentEl.innerHTML = state.lists.map((l) => renderReadingListCard(l, state, allArticles)).join('');
      contentEl.querySelectorAll('.reading-list-card').forEach((card) => {
        card.addEventListener('click', () => openListModal(card.dataset.listId));
      });
    } else if (activeLibraryTab === 'saved') {
      const savedIds = Array.from(new Set(state.lists.flatMap((l) => l.articleIds || [])));
      const savedStories = savedIds.map((id) => allArticles.find((a) => a.id === id)).filter(Boolean);
      if (savedStories.length === 0) {
        contentEl.innerHTML = `
          <div style="padding:48px 0;text-align:center;color:var(--text-secondary);">
            <p style="margin-bottom:14px;">No saved stories yet. Click the bookmark icon on any story to save it.</p>
            <a href="index.html" class="pill-btn solid">Explore stories</a>
          </div>
        `;
        return;
      }
      contentEl.innerHTML = savedStories.map((a) => `
        <div class="compact-story-item">
          <div>
            <a href="article.html?id=${encodeURIComponent(a.id)}" style="font-size:18px;font-weight:700;display:block;margin-bottom:4px;">${a.title}</a>
            <div style="font-size:13px;color:var(--text-secondary);">${a.author} · ${a.date} · ${a.readTime || '5 min read'}</div>
          </div>
          <a href="article.html?id=${encodeURIComponent(a.id)}" class="pill-btn">Read</a>
        </div>
      `).join('');
    } else if (activeLibraryTab === 'highlights') {
      if ((state.highlights || []).length === 0) {
        contentEl.innerHTML = `<p style="color:var(--text-secondary);padding:32px 0;">No highlights yet. Open any story and click a paragraph to highlight it!</p>`;
        return;
      }
      contentEl.innerHTML = state.highlights.map((h) => `
        <div class="highlight-card">
          <div class="highlight-quote">"${h.quote}"</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;font-size:12.5px;color:var(--text-muted);">
            <span>From <a href="article.html?id=${encodeURIComponent(h.articleId)}" style="text-decoration:underline;">${h.articleTitle}</a> · ${h.author} (${h.date})</span>
            <button type="button" class="remove-hl-btn" data-hl-id="${h.id}" style="color:var(--accent-red);font-size:12px;">Delete</button>
          </div>
        </div>
      `).join('');
      contentEl.querySelectorAll('.remove-hl-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const s = MediumStore.loadState();
          s.highlights = s.highlights.filter((h) => h.id !== btn.dataset.hlId);
          MediumStore.saveState(s);
          MediumShell.showToast('Highlight removed');
          renderLibraryTab();
        });
      });
    } else if (activeLibraryTab === 'history') {
      const historyStories = (state.historyIds || [])
        .map((id) => allArticles.find((a) => a.id === id))
        .filter(Boolean);
      contentEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <span style="font-size:14px;color:var(--text-secondary);">Stories you have opened recently</span>
          ${historyStories.length ? `<button type="button" class="pill-btn" id="clear-history-btn" style="height:30px;font-size:12.5px;">Clear history</button>` : ''}
        </div>
        ${historyStories.length === 0
          ? `<p style="color:var(--text-muted);padding:24px 0;">Your reading history is empty.</p>`
          : historyStories.map((a) => `
            <div class="compact-story-item">
              <div>
                <a href="article.html?id=${encodeURIComponent(a.id)}" style="font-weight:700;font-size:17px;display:block;margin-bottom:3px;">${a.title}</a>
                <span style="font-size:13px;color:var(--text-muted);">${a.author} · ${a.date}</span>
              </div>
              <a href="article.html?id=${encodeURIComponent(a.id)}" class="pill-btn">Read again</a>
            </div>
          `).join('')}
      `;
      const clearBtn = document.getElementById('clear-history-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          const s = MediumStore.loadState();
          s.historyIds = [];
          MediumStore.saveState(s);
          MediumShell.showToast('Reading history cleared');
          renderLibraryTab();
        });
      }
    } else if (activeLibraryTab === 'suggestions') {
      contentEl.innerHTML = `
        <h2 style="font-size:18px;margin:0 0 8px;">Writers and publications to follow</h2>
        <p style="font-size:13.5px;color:var(--text-secondary);margin:0 0 18px;">Writers you follow appear in your Left Sidebar for quick access.</p>
        ${MediumStore.SUGGESTED_WRITERS.map((w) => {
          const isFollowing = state.followedWriters.includes(w.name);
          return `
            <div class="suggestion-card">
              <div style="display:flex;align-items:center;gap:14px;min-width:0;">
                <span class="avatar-circle" style="width:42px;height:42px;font-size:16px;background:${w.avatarBg};">${w.name.charAt(0)}</span>
                <div style="min-width:0;">
                  <div style="font-weight:600;">${w.name} <span style="font-weight:400;color:var(--text-muted);font-size:13px;">${w.handle}</span></div>
                  <div style="font-size:13.5px;color:var(--text-secondary);margin-top:2px;">${w.bio}</div>
                </div>
              </div>
              <button type="button" class="pill-btn ${isFollowing ? 'solid' : ''} toggle-follow-suggestion" data-writer="${w.name}">
                ${isFollowing ? 'Following' : 'Follow'}
              </button>
            </div>
          `;
        }).join('')}
      `;
      contentEl.querySelectorAll('.toggle-follow-suggestion').forEach((btn) => {
        btn.addEventListener('click', () => {
          const name = btn.dataset.writer;
          const s = MediumStore.loadState();
          const idx = s.followedWriters.indexOf(name);
          if (idx === -1) {
            s.followedWriters.push(name);
            MediumShell.showToast(`Following ${name}`);
          } else {
            s.followedWriters.splice(idx, 1);
            MediumShell.showToast(`Unfollowed ${name}`);
          }
          MediumStore.saveState(s);
          MediumShell.initShell({ activeNav: 'library', writeStyle: 'subtle' });
          renderLibraryTab();
        });
      });
    }
  }

  function initLibraryPage() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tab')) activeLibraryTab = params.get('tab');

    MediumShell.initShell({
      activeNav: 'library',
      showPromoBanner: false,
      writeStyle: 'subtle'
    });

    document.querySelectorAll('[data-library-tab]').forEach((btn) => {
      if (btn.dataset.libraryTab === activeLibraryTab) btn.classList.add('active');
      else btn.classList.remove('active');
      btn.addEventListener('click', () => {
        activeLibraryTab = btn.dataset.libraryTab;
        document.querySelectorAll('[data-library-tab]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderLibraryTab();
      });
    });

    const newListBtn = document.getElementById('new-list-btn');
    if (newListBtn) {
      newListBtn.addEventListener('click', () => {
        MediumShell.openModal(`
          <h2 style="font-family:var(--font-serif);margin:0 0 16px;">Create a new list</h2>
          <label style="font-size:13px;color:var(--text-muted);display:block;margin-bottom:6px;">List name</label>
          <input type="text" id="new-list-name" placeholder="e.g. AI Research Papers" style="width:100%;padding:10px 12px;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-input);margin-bottom:14px;" />
          <label style="display:flex;align-items:center;gap:8px;font-size:14px;margin-bottom:20px;cursor:pointer;">
            <input type="checkbox" id="new-list-private" checked />
            <span>Make it private</span>
          </label>
          <div style="display:flex;justify-content:flex-end;gap:10px;">
            <button type="button" class="pill-btn" id="cancel-new-list">Cancel</button>
            <button type="button" class="pill-btn green" id="create-new-list">Create</button>
          </div>
        `);
        document.getElementById('cancel-new-list').addEventListener('click', MediumShell.closeModal);
        document.getElementById('create-new-list').addEventListener('click', () => {
          const name = document.getElementById('new-list-name').value.trim();
          if (!name) return MediumShell.showToast('Please enter a list name');
          const s = MediumStore.loadState();
          s.lists.push({
            id: 'list-' + Date.now(),
            name,
            description: '',
            isPrivate: document.getElementById('new-list-private').checked,
            articleIds: []
          });
          MediumStore.saveState(s);
          MediumShell.closeModal();
          MediumShell.showToast(`Created list "${name}"`);
          activeLibraryTab = 'lists';
          renderLibraryTab();
        });
      });
    }

    renderLibraryTab();
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (isProfilePage) initProfilePage();
    if (isLibraryPage) initLibraryPage();
  });
})();
