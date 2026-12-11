/* ==========================================================================
   PART 3: Stories Dashboard & Distraction-Free Editor Logic
   ========================================================================== */

(function () {
  const { MediumStore, MediumShell } = window;

  const isStoriesPage = Boolean(document.getElementById('stories-page-root'));
  const isEditorPage = Boolean(document.getElementById('editor-page-root'));

  let activeTab = 'drafts';
  let storiesSearch = '';

  function renderTkBanner() {
    const slot = document.getElementById('tk-banner-slot');
    if (!slot) return;
    const state = MediumStore.loadState();
    if (state.tkBannerDismissed) {
      slot.innerHTML = '';
      return;
    }
    slot.innerHTML = `
      <div class="tk-banner">
        <div class="tk-banner-left">
          <img src="assets/banner-tk.svg" alt="Write more, more often" class="tk-banner-img" />
          <div class="tk-banner-text">
            Write more, more often. <button type="button" id="learn-tk-btn">Learn more about TK</button>
          </div>
        </div>
        <button type="button" class="icon-btn" id="dismiss-tk-btn" aria-label="Dismiss banner">&times;</button>
      </div>
    `;

    document.getElementById('dismiss-tk-btn').addEventListener('click', () => {
      const s = MediumStore.loadState();
      s.tkBannerDismissed = true;
      MediumStore.saveState(s);
      slot.innerHTML = '';
    });

    document.getElementById('learn-tk-btn').addEventListener('click', () => {
      MediumShell.openModal(`
        <h2 style="font-family:var(--font-serif);margin:0 0 10px;">What does "TK" mean?</h2>
        <p style="color:var(--text-secondary);line-height:1.6;">
          <strong>TK</strong> ("To Come") is a classic journalism shorthand used as a temporary placeholder for facts, quotes, or links you plan to fill in before publishing.
        </p>
        <p style="color:var(--text-secondary);line-height:1.6;margin-bottom:20px;">
          Medium's editor highlights <code>TK</code> reminders so you keep writing with momentum and never accidentally publish unfinished placeholders.
        </p>
        <a href="write.html" class="pill-btn green">Try writing with TK</a>
      `);
    });
  }

  function renderCalloutCard() {
    const slot = document.getElementById('stories-callout-slot');
    if (!slot) return;
    const state = MediumStore.loadState();
    if (activeTab !== 'drafts' || state.writeCardDismissed) {
      slot.innerHTML = '';
      return;
    }
    slot.innerHTML = `
      <div class="stories-callout-card">
        <div class="stories-callout-art">
          <a href="write.html" class="stories-callout-sheet">
            <span class="write-promo-plus">+</span>
            <span>Just start writing</span>
          </a>
        </div>
        <div class="stories-callout-body">
          <button type="button" class="icon-btn" id="dismiss-stories-callout" aria-label="Close" style="position:absolute;top:12px;right:12px;">&times;</button>
          <h3>Write, grow, and reach readers on Medium</h3>
          <div class="stories-callout-links">
            <a href="write.html?template=starter">Get your ten-step writing starter kit ↗</a>
            <a href="write.html">Join our Medium Writing 101 Webinar ↗</a>
            <a href="article.html?id=art-2">Read Medium tips &amp; tricks ↗</a>
            <a href="write.html">Or just start writing! ↗</a>
          </div>
        </div>
      </div>
    `;
    document.getElementById('dismiss-stories-callout').addEventListener('click', () => {
      const s = MediumStore.loadState();
      s.writeCardDismissed = true;
      MediumStore.saveState(s);
      slot.innerHTML = '';
    });
  }

  function renderStoriesList() {
    const slot = document.getElementById('stories-list-slot');
    if (!slot) return;

    const state = MediumStore.loadState();
    const list = (state.stories[activeTab] || []).filter((item) =>
      !storiesSearch || (item.title + ' ' + (item.subtitle || '')).toLowerCase().includes(storiesSearch)
    );

    renderCalloutCard();

    if (list.length === 0) {
      slot.innerHTML = `
        <div style="padding:36px 0;text-align:center;color:var(--text-secondary);">
          <p style="margin-bottom:14px;">No stories in <strong>${activeTab}</strong> yet.</p>
          <a href="write.html" class="pill-btn solid">Start a new story</a>
        </div>
      `;
      return;
    }

    slot.innerHTML = list.map((item) => {
      if (activeTab === 'submissions') {
        return `
          <div class="story-row-card">
            <div>
              <span class="story-row-title">${item.title}</span>
              <div class="story-row-meta">
                <span>Submitted to <strong>${item.publication}</strong></span>
                <span>·</span>
                <span style="color:var(--accent-green);font-weight:500;">${item.status}</span>
                <span>· ${item.submittedAt}</span>
              </div>
            </div>
          </div>
        `;
      }

      const metaText = activeTab === 'drafts'
        ? `${item.updatedAt || 'Saved recently'} · ${item.wordCount || 0} words`
        : activeTab === 'scheduled'
          ? `Scheduled for ${item.scheduledFor}`
          : activeTab === 'published'
            ? `Published ${item.publishedAt} · ${item.readTime || '4 min read'} · ${item.views || 0} views`
            : `Unlisted · ${item.publishedAt || 'Saved'}`;

      const viewLink = item.articleId ? `article.html?id=${encodeURIComponent(item.articleId)}` : `write.html?draftId=${encodeURIComponent(item.id)}`;

      return `
        <div class="story-row-card">
          <div style="min-width:0;flex:1;">
            <a href="${viewLink}" class="story-row-title">${item.title || 'Untitled story'}</a>
            ${item.subtitle ? `<p class="story-row-subtitle">${item.subtitle}</p>` : ''}
            <div class="story-row-meta">
              <span>${metaText}</span>
              ${(item.tags || []).map((t) => `<span class="topic-chip" style="padding:2px 10px;font-size:12px;">${t}</span>`).join('')}
            </div>
          </div>
          <div class="story-row-actions">
            ${activeTab === 'drafts'
              ? `<a href="write.html?draftId=${encodeURIComponent(item.id)}" class="pill-btn" style="height:32px;font-size:13px;">Edit draft</a>`
              : ''}
            ${activeTab === 'published' && item.articleId
              ? `<a href="article.html?id=${encodeURIComponent(item.articleId)}" class="pill-btn" style="height:32px;font-size:13px;">Read</a>`
              : ''}
            <button type="button" class="pill-btn delete-story-btn" data-id="${item.id}" style="height:32px;font-size:13px;color:var(--accent-red);">Delete</button>
          </div>
        </div>
      `;
    }).join('');

    slot.querySelectorAll('.delete-story-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = MediumStore.loadState();
        s.stories[activeTab] = (s.stories[activeTab] || []).filter((x) => x.id !== btn.dataset.id);
        MediumStore.saveState(s);
        MediumShell.showToast('Story removed');
        renderStoriesList();
      });
    });
  }

  function initStoriesPage() {
    MediumShell.initShell({
      activeNav: 'stories',
      showPromoBanner: false,
      writeStyle: 'subtle',
      onSearch: (q) => {
        storiesSearch = q.trim().toLowerCase();
        renderStoriesList();
      }
    });

    renderTkBanner();

    document.querySelectorAll('[data-stories-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.storiesTab;
        document.querySelectorAll('[data-stories-tab]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderStoriesList();
      });
    });

    const importBtn = document.getElementById('import-story-btn');
    if (importBtn) {
      importBtn.addEventListener('click', () => {
        MediumShell.openModal(`
          <h2 style="font-family:var(--font-serif);margin:0 0 10px;">Import a story</h2>
          <p style="font-size:14px;color:var(--text-secondary);margin:0 0 16px;">
            Enter a blog URL or title to import it directly into your Drafts for editing.
          </p>
          <input type="text" id="import-url-input" placeholder="https://yourblog.com/my-article" style="width:100%;padding:10px 12px;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-input);margin-bottom:12px;" />
          <input type="text" id="import-title-input" placeholder="Imported Story Title" style="width:100%;padding:10px 12px;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-input);margin-bottom:18px;" />
          <div style="display:flex;justify-content:flex-end;gap:10px;">
            <button type="button" class="pill-btn" id="cancel-import-btn">Cancel</button>
            <button type="button" class="pill-btn green" id="confirm-import-btn">Import to Drafts</button>
          </div>
        `);
        document.getElementById('cancel-import-btn').addEventListener('click', MediumShell.closeModal);
        document.getElementById('confirm-import-btn').addEventListener('click', () => {
          const urlVal = document.getElementById('import-url-input').value.trim();
          const titleVal = document.getElementById('import-title-input').value.trim() || 'Imported Story from Web';
          const s = MediumStore.loadState();
          s.stories.drafts.unshift({
            id: 'st-draft-' + Date.now(),
            title: titleVal,
            subtitle: urlVal ? `Imported from ${urlVal}` : 'Imported draft ready for editing.',
            body: 'Your imported content appears here. Edit, format, and add topics before publishing!',
            tags: ['Writing'],
            updatedAt: 'Imported just now',
            wordCount: 14
          });
          MediumStore.saveState(s);
          MediumShell.closeModal();
          MediumShell.showToast('Story imported into Drafts!');
          activeTab = 'drafts';
          document.querySelectorAll('[data-stories-tab]').forEach((b) => {
            b.classList.toggle('active', b.dataset.storiesTab === 'drafts');
          });
          renderStoriesList();
        });
      });
    }

    renderStoriesList();
  }

  /* ========================================================================
     Distraction-Free Story Editor (write.html)
     ======================================================================== */
  function initEditorPage() {
    const state = MediumStore.loadState();
    document.documentElement.setAttribute('data-theme', state.theme === 'light' ? 'light' : 'dark');

    const avatarBtn = document.getElementById('editor-avatar-btn');
    if (avatarBtn) avatarBtn.textContent = state.user.initial;

    const statusLabel = document.getElementById('editor-status-label');
    if (statusLabel) statusLabel.textContent = `Draft in ${state.user.name}`;

    const themeBtn = document.getElementById('editor-theme-btn');
    if (themeBtn) {
      themeBtn.innerHTML = state.theme === 'dark' ? MediumShell.ICONS.sun : MediumShell.ICONS.moon;
      themeBtn.addEventListener('click', () => {
        const s = MediumStore.loadState();
        s.theme = s.theme === 'dark' ? 'light' : 'dark';
        MediumStore.saveState(s);
        document.documentElement.setAttribute('data-theme', s.theme === 'light' ? 'light' : 'dark');
        themeBtn.innerHTML = s.theme === 'dark' ? MediumShell.ICONS.sun : MediumShell.ICONS.moon;
      });
    }

    const titleInput = document.getElementById('story-title-input');
    const subtitleInput = document.getElementById('story-subtitle-input');
    const bodyInput = document.getElementById('story-body-input');
    const tagsInput = document.getElementById('story-tags-input');
    const visibilitySelect = document.getElementById('story-visibility-select');
    const thumbSelect = document.getElementById('story-thumb-select');
    const wordCountEl = document.getElementById('editor-word-count');

    const params = new URLSearchParams(window.location.search);
    const draftId = params.get('draftId');
    const template = params.get('template');

    if (draftId) {
      const existing = state.stories.drafts.find((d) => d.id === draftId);
      if (existing) {
        titleInput.value = existing.title || '';
        subtitleInput.value = existing.subtitle || '';
        bodyInput.value = existing.body || '';
        tagsInput.value = (existing.tags || []).join(', ');
      }
    } else if (template === 'starter') {
      titleInput.value = 'My Ten-Step Writing Starter Story';
      subtitleInput.value = 'Starting small, writing clearly, and hitting publish.';
      bodyInput.value = '1. Start with one clear question your reader cares about.\n\n2. Share a concrete example from your own experience.\n\n3. End with one actionable takeaway.';
    }

    function updateWordCount() {
      const words = bodyInput.value.trim() ? bodyInput.value.trim().split(/\s+/).length : 0;
      wordCountEl.textContent = `${words} words`;
      return words;
    }
    updateWordCount();
    bodyInput.addEventListener('input', updateWordCount);

    document.querySelectorAll('[data-insert]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const snippet = btn.dataset.insert.replace(/\\n/g, '\n');
        const start = bodyInput.selectionStart || bodyInput.value.length;
        const val = bodyInput.value;
        bodyInput.value = val.slice(0, start) + snippet + val.slice(start);
        bodyInput.focus();
        updateWordCount();
      });
    });

    function parseTags() {
      return tagsInput.value
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 5);
    }

    document.getElementById('save-draft-btn').addEventListener('click', () => {
      const s = MediumStore.loadState();
      const title = titleInput.value.trim() || 'Untitled story';
      const subtitle = subtitleInput.value.trim();
      const body = bodyInput.value.trim();
      const tags = parseTags();
      const words = updateWordCount();

      if (draftId) {
        const idx = s.stories.drafts.findIndex((d) => d.id === draftId);
        if (idx !== -1) {
          s.stories.drafts[idx] = { ...s.stories.drafts[idx], title, subtitle, body, tags, updatedAt: 'Saved just now', wordCount: words };
        }
      } else {
        s.stories.drafts.unshift({
          id: 'st-draft-' + Date.now(),
          title,
          subtitle,
          body,
          tags,
          updatedAt: 'Saved just now',
          wordCount: words
        });
      }
      MediumStore.saveState(s);
      MediumShell.showToast('Draft saved to Stories');
    });

    document.getElementById('schedule-story-btn').addEventListener('click', () => {
      const title = titleInput.value.trim();
      if (!title) return MediumShell.showToast('Add a title before scheduling');

      MediumShell.openModal(`
        <h2 style="font-family:var(--font-serif);margin:0 0 12px;">Schedule story</h2>
        <p style="font-size:14px;color:var(--text-secondary);margin:0 0 16px;">Choose when "${title}" should go live.</p>
        <input type="datetime-local" id="schedule-datetime-input" value="2026-12-20T09:00" style="width:100%;padding:10px 12px;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-input);margin-bottom:18px;" />
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button type="button" class="pill-btn" id="cancel-sched-btn">Cancel</button>
          <button type="button" class="pill-btn green" id="confirm-sched-btn">Confirm schedule</button>
        </div>
      `);
      document.getElementById('cancel-sched-btn').addEventListener('click', MediumShell.closeModal);
      document.getElementById('confirm-sched-btn').addEventListener('click', () => {
        const when = document.getElementById('schedule-datetime-input').value || 'Dec 20, 2026 · 9:00 AM';
        const s = MediumStore.loadState();
        if (draftId) {
          s.stories.drafts = s.stories.drafts.filter((d) => d.id !== draftId);
        }
        s.stories.scheduled.unshift({
          id: 'st-sched-' + Date.now(),
          title,
          subtitle: subtitleInput.value.trim(),
          body: bodyInput.value.trim(),
          tags: parseTags(),
          scheduledFor: when.replace('T', ' · '),
          wordCount: updateWordCount()
        });
        MediumStore.saveState(s);
        MediumShell.closeModal();
        MediumShell.showToast('Story scheduled!');
        setTimeout(() => { window.location.href = 'stories.html'; }, 700);
      });
    });

    document.getElementById('publish-story-btn').addEventListener('click', () => {
      const title = titleInput.value.trim();
      const body = bodyInput.value.trim();
      if (!title || !body) {
        return MediumShell.showToast('Please enter both a title and story body');
      }

      const s = MediumStore.loadState();
      const tags = parseTags();
      const isUnlisted = visibilitySelect.value === 'unlisted';
      const articleId = 'custom-' + Date.now();
      const words = updateWordCount();
      const readMins = Math.max(1, Math.ceil(words / 180));

      if (draftId) {
        s.stories.drafts = s.stories.drafts.filter((d) => d.id !== draftId);
      }

      if (isUnlisted) {
        s.stories.unlisted.unshift({
          id: 'st-unl-' + Date.now(),
          articleId,
          title,
          subtitle: subtitleInput.value.trim(),
          body,
          tags,
          publishedAt: 'Dec 11, 2026'
        });
      } else {
        s.stories.published.unshift({
          id: 'st-pub-' + Date.now(),
          articleId,
          title,
          subtitle: subtitleInput.value.trim(),
          body,
          tags,
          publishedAt: 'Dec 11, 2026',
          views: 1,
          reads: 1,
          claps: 0,
          readTime: `${readMins} min read`
        });

        s.customArticles.unshift({
          id: articleId,
          topicContext: null,
          publication: null,
          author: s.user.name,
          authorAvatarBg: '#0b57a4',
          authorVerified: true,
          date: 'Dec 11',
          readTime: `${readMins} min read`,
          title,
          subtitle: subtitleInput.value.trim() || body.slice(0, 120) + '...',
          claps: 0,
          clapsLabel: '0',
          comments: 0,
          reposts: 0,
          memberOnly: false,
          featured: true,
          topics: tags.length ? tags : ['Writing'],
          thumbnail: thumbSelect.value,
          body: body.split(/\n\s*\n/).filter(Boolean),
          responses: []
        });
      }

      MediumStore.saveState(s);
      MediumShell.showToast(isUnlisted ? 'Published as Unlisted!' : 'Published to Medium Home feed!');
      setTimeout(() => {
        window.location.href = isUnlisted ? 'stories.html' : `article.html?id=${encodeURIComponent(articleId)}`;
      }, 700);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (isStoriesPage) initStoriesPage();
    if (isEditorPage) initEditorPage();
  });
})();
