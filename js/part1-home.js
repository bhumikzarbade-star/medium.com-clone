/* ==========================================================================
   PART 1: Home Feed, Right Rail & Article Reader Logic
   ========================================================================== */

(function () {
  const { MediumStore, MediumShell } = window;
  const { ICONS } = MediumShell;

  const isReaderPage = Boolean(document.getElementById('article-reader-root'));

  let activeTab = 'foryou';
  let activeTopic = 'All';
  let searchQuery = '';

  function isSavedInAnyList(state, articleId) {
    return (state.lists || []).some((l) => (l.articleIds || []).includes(articleId));
  }

  function toggleSaveArticle(articleId) {
    const state = MediumStore.loadState();
    let list = state.lists[0];
    if (!list) {
      list = { id: 'list-reading', name: 'Reading list', description: '', isPrivate: true, articleIds: [] };
      state.lists.push(list);
    }
    const idx = list.articleIds.indexOf(articleId);
    let saved = false;
    if (idx === -1) {
      list.articleIds.unshift(articleId);
      saved = true;
      MediumShell.showToast(`Saved to "${list.name}"`);
    } else {
      list.articleIds.splice(idx, 1);
      MediumShell.showToast(`Removed from "${list.name}"`);
    }
    MediumStore.saveState(state);
    return saved;
  }

  function toggleClap(articleId) {
    const state = MediumStore.loadState();
    const idx = state.clappedIds.indexOf(articleId);
    if (idx === -1) {
      state.clappedIds.push(articleId);
      MediumShell.showToast('Clapped!');
    } else {
      state.clappedIds.splice(idx, 1);
    }
    MediumStore.saveState(state);
    return idx === -1;
  }

  function toggleRepost(articleId) {
    const state = MediumStore.loadState();
    const idx = state.repostedIds.indexOf(articleId);
    if (idx === -1) {
      state.repostedIds.push(articleId);
      MediumShell.showToast('Reposted to your profile');
    } else {
      state.repostedIds.splice(idx, 1);
      MediumShell.showToast('Removed repost');
    }
    MediumStore.saveState(state);
    return idx === -1;
  }

  function toggleFollowWriter(writerName) {
    const state = MediumStore.loadState();
    const idx = state.followedWriters.indexOf(writerName);
    if (idx === -1) {
      state.followedWriters.push(writerName);
      MediumShell.showToast(`Following ${writerName}`);
    } else {
      state.followedWriters.splice(idx, 1);
      MediumShell.showToast(`Unfollowed ${writerName}`);
    }
    MediumStore.saveState(state);
    // Refresh sidebar following list
    MediumShell.initShell({
      activeNav: isReaderPage ? '' : 'home',
      showPromoBanner: !isReaderPage,
      onSearch: isReaderPage ? null : handleSearch
    });
  }

  function handleSearch(query) {
    searchQuery = query.trim().toLowerCase();
    renderFeed();
  }

  function getVerifiedBadgeHtml(verified, isBlue) {
    if (!verified) return '';
    return `<span class="verified-badge ${isBlue ? 'blue' : ''}" title="Verified Medium Author">
      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5"><polyline points="20 6 9 17 4 12"/></svg>
    </span>`;
  }

  function renderArticleCard(article, state) {
    const isClapped = state.clappedIds.includes(article.id);
    const isReposted = state.repostedIds.includes(article.id);
    const isSaved = isSavedInAnyList(state, article.id);
    const displayClaps = article.claps + (isClapped ? 1 : 0);
    const clapsText = isClapped && article.claps < 1000
      ? String(displayClaps)
      : (article.clapsLabel || MediumStore.formatCompactNumber(displayClaps));

    const topicContextHtml = article.topicContext
      ? `<div class="feed-topic-context">${ICONS.compass} <span>${article.topicContext.replace('You follow ', 'You follow <strong>')}</strong></span></div>`
      : '';

    const avatarInitial = (article.publication || article.author || 'M').charAt(0).toUpperCase();
    const avatarBg = article.publicationColor || article.authorAvatarBg || '#374151';

    const bylineHtml = article.publication
      ? `In <span class="pub-name">${article.publication}</span> by <span class="author-name">${article.author}</span> ${getVerifiedBadgeHtml(article.authorVerified, true)} · <span>${article.date}</span>`
      : `<span class="author-name">${article.author}</span> ${getVerifiedBadgeHtml(article.authorVerified, true)} · <span>${article.date}</span>`;

    return `
      <article class="feed-card" data-article-id="${article.id}">
        ${topicContextHtml}
        <div class="feed-author-row">
          <span class="avatar-circle" style="width:20px;height:20px;font-size:10px;background:${avatarBg};border-radius:${article.publication ? '4px' : '50%'};">${avatarInitial}</span>
          <div>${bylineHtml}</div>
        </div>

        <div class="feed-body-row">
          <div class="feed-text-col">
            <a href="article.html?id=${encodeURIComponent(article.id)}">
              <h2 class="feed-title">${article.title}</h2>
              <p class="feed-subtitle">${article.subtitle}</p>
            </a>

            <div class="feed-actions-row">
              <div class="feed-metrics-left">
                ${article.memberOnly ? `<span title="Member-only story" style="display:inline-flex;">${ICONS.star}</span>` : ''}
                <button type="button" class="metric-btn clap-btn ${isClapped ? 'active' : ''}" data-action="clap" title="Clap">
                  ${ICONS.clap}
                  <span>${clapsText}</span>
                </button>
                <a href="article.html?id=${encodeURIComponent(article.id)}#responses" class="metric-btn" title="Responses">
                  ${ICONS.comment}
                  <span>${article.comments}</span>
                </a>
                <button type="button" class="metric-btn repost-btn ${isReposted ? 'active' : ''}" data-action="repost" title="Repost">
                  ${ICONS.repost}
                  <span>${article.reposts + (isReposted ? 1 : 0)}</span>
                </button>
              </div>

              <div class="feed-actions-right">
                <button type="button" class="metric-btn" data-action="dislike" title="Show less like this">${ICONS.dislike}</button>
                <button type="button" class="metric-btn save-btn ${isSaved ? 'saved' : ''}" data-action="save" title="Save to Reading list">
                  ${isSaved ? ICONS.bookmarkSaved : ICONS.bookmark}
                </button>
                <button type="button" class="metric-btn" data-action="more" title="More options">${ICONS.more}</button>
              </div>
            </div>
          </div>

          <a href="article.html?id=${encodeURIComponent(article.id)}" class="feed-thumb-wrap" aria-label="${article.title}">
            <img src="${article.thumbnail}" alt="${article.title}" loading="lazy" />
          </a>
        </div>
      </article>
    `;
  }

  function renderFeed() {
    const feedList = document.getElementById('feed-list');
    if (!feedList) return;

    const state = MediumStore.loadState();
    let articles = MediumStore.getAllArticles(state).filter(
      (a) => !(state.dislikedIds || []).includes(a.id)
    );

    if (activeTab === 'featured') {
      articles = articles.filter((a) => a.featured);
    }

    if (activeTopic !== 'All') {
      articles = articles.filter((a) => (a.topics || []).includes(activeTopic));
    }

    if (searchQuery) {
      articles = articles.filter((a) =>
        (a.title + ' ' + a.subtitle + ' ' + a.author + ' ' + (a.publication || '') + ' ' + (a.topics || []).join(' '))
          .toLowerCase()
          .includes(searchQuery)
      );
    }

    const statusEl = document.getElementById('feed-status-bar');
    if (statusEl) {
      if (searchQuery || activeTopic !== 'All') {
        statusEl.style.display = 'block';
        statusEl.innerHTML = `Showing <strong>${articles.length}</strong> stories` +
          (activeTopic !== 'All' ? ` in <strong>${activeTopic}</strong>` : '') +
          (searchQuery ? ` matching "<strong>${searchQuery}</strong>"` : '');
      } else {
        statusEl.style.display = 'none';
      }
    }

    if (articles.length === 0) {
      feedList.innerHTML = `
        <div style="padding:48px 0;text-align:center;color:var(--text-secondary);">
          <p style="font-size:16px;margin-bottom:12px;">No matching stories found.</p>
          <button type="button" class="pill-btn" id="clear-filters-btn">Reset filters</button>
        </div>
      `;
      document.getElementById('clear-filters-btn').addEventListener('click', () => {
        activeTopic = 'All';
        searchQuery = '';
        const inp = document.getElementById('global-search-input');
        if (inp) inp.value = '';
        renderTopicStrip();
        renderFeed();
      });
      return;
    }

    feedList.innerHTML = articles.map((a) => renderArticleCard(a, state)).join('');

    feedList.querySelectorAll('.feed-card').forEach((card) => {
      const id = card.dataset.articleId;
      card.querySelectorAll('[data-action]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const action = btn.dataset.action;
          if (action === 'clap') {
            toggleClap(id);
            renderFeed();
          } else if (action === 'repost') {
            toggleRepost(id);
            renderFeed();
          } else if (action === 'save') {
            toggleSaveArticle(id);
            renderFeed();
          } else if (action === 'dislike') {
            const s = MediumStore.loadState();
            s.dislikedIds.push(id);
            MediumStore.saveState(s);
            MediumShell.showToast('Got it. We will show fewer stories like this.');
            renderFeed();
          } else if (action === 'more') {
            MediumShell.openModal(`
              <h3 style="margin:0 0 14px;font-size:18px;">Story Options</h3>
              <div style="display:flex;flex-direction:column;gap:8px;">
                <a href="article.html?id=${encodeURIComponent(id)}" class="pill-btn" style="justify-content:flex-start;">Open full story</a>
                <button type="button" class="pill-btn" id="copy-story-link-btn" style="justify-content:flex-start;">Copy story link</button>
              </div>
            `);
            document.getElementById('copy-story-link-btn').addEventListener('click', () => {
              MediumShell.closeModal();
              MediumShell.showToast('Story link copied to clipboard');
            });
          }
        });
      });
    });
  }

  function renderTopicStrip() {
    const strip = document.getElementById('topic-filter-strip');
    if (!strip) return;
    strip.innerHTML = MediumStore.RECOMMENDED_TOPICS.map((topic) => `
      <button type="button" class="topic-chip ${activeTopic === topic ? 'active' : ''}" data-topic="${topic}">
        ${topic}
      </button>
    `).join('');
    strip.querySelectorAll('.topic-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopic = btn.dataset.topic;
        renderTopicStrip();
        renderRightRailTopics();
        renderFeed();
      });
    });
  }

  function renderWritePromoCard() {
    const slot = document.getElementById('write-promo-slot');
    if (!slot) return;
    const state = MediumStore.loadState();
    if (state.writeCardDismissed) {
      slot.innerHTML = '';
      return;
    }
    slot.innerHTML = `
      <div class="write-promo-card">
        <div class="write-promo-art">
          <button type="button" class="write-promo-close" id="dismiss-write-card-btn" aria-label="Close">&times;</button>
          <a href="write.html" class="write-promo-art-sheet">
            <span class="write-promo-plus">+</span>
            <span>Just start writing</span>
          </a>
        </div>
        <div class="write-promo-body">
          <h3>Write, grow, and reach readers on Medium</h3>
          <div class="write-promo-links">
            <a href="write.html?template=starter">Get your ten-step writing starter kit ↗</a>
            <a href="stories.html">Join our Medium Writing 101 Webinar ↗</a>
            <a href="article.html?id=art-2">Read Medium tips &amp; tricks ↗</a>
            <a href="write.html">Or just start writing! ↗</a>
          </div>
        </div>
      </div>
    `;
    document.getElementById('dismiss-write-card-btn').addEventListener('click', () => {
      const s = MediumStore.loadState();
      s.writeCardDismissed = true;
      MediumStore.saveState(s);
      slot.innerHTML = '';
    });
  }

  function renderStaffPicks() {
    const el = document.getElementById('staff-picks-list');
    if (!el) return;
    el.innerHTML = MediumStore.STAFF_PICKS.map((sp) => `
      <div class="staff-pick-item">
        <div class="staff-pick-meta">
          <span class="avatar-circle" style="width:18px;height:18px;font-size:9px;background:${sp.avatarBg};">${(sp.publication || sp.author).charAt(0)}</span>
          <span>${sp.publication ? `In <strong>${sp.publication}</strong> by ${sp.author}` : sp.author}</span>
        </div>
        <a href="article.html?id=${encodeURIComponent(sp.articleId)}" class="staff-pick-title">${sp.title}</a>
        <div class="staff-pick-date">
          ${sp.memberOnly ? ICONS.star : ''}
          <span>${sp.date}</span>
        </div>
      </div>
    `).join('');
  }

  function renderRightRailTopics() {
    const el = document.getElementById('rail-topics-list');
    if (!el) return;
    el.innerHTML = MediumStore.RECOMMENDED_TOPICS.filter((t) => t !== 'All').map((topic) => `
      <button type="button" class="topic-chip ${activeTopic === topic ? 'active' : ''}" data-rail-topic="${topic}">
        ${topic}
      </button>
    `).join('');
    el.querySelectorAll('[data-rail-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopic = activeTopic === btn.dataset.railTopic ? 'All' : btn.dataset.railTopic;
        renderTopicStrip();
        renderRightRailTopics();
        renderFeed();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function renderWhoToFollow() {
    const el = document.getElementById('who-to-follow-list');
    if (!el) return;
    const state = MediumStore.loadState();
    el.innerHTML = MediumStore.SUGGESTED_WRITERS.slice(0, 3).map((w) => {
      const isFollowing = state.followedWriters.includes(w.name);
      return `
        <div class="writer-follow-row">
          <div class="writer-follow-info">
            <span class="avatar-circle" style="width:32px;height:32px;font-size:13px;background:${w.avatarBg};">${w.name.charAt(0)}</span>
            <div style="min-width:0;">
              <div class="writer-follow-name">${w.name} ${getVerifiedBadgeHtml(w.verified, true)}</div>
              <div class="writer-follow-bio">${w.bio}</div>
            </div>
          </div>
          <button type="button" class="follow-btn ${isFollowing ? 'following' : ''}" data-follow-writer="${w.name}">
            ${isFollowing ? 'Following' : 'Follow'}
          </button>
        </div>
      `;
    }).join('');

    el.querySelectorAll('[data-follow-writer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleFollowWriter(btn.dataset.followWriter);
        renderWhoToFollow();
      });
    });
  }

  /* ========================================================================
     Full Article Reader Page (article.html)
     ======================================================================== */
  function renderArticleReader() {
    const root = document.getElementById('article-reader-root');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'art-1';
    const state = MediumStore.loadState();
    const articles = MediumStore.getAllArticles(state);
    const article = articles.find((a) => a.id === id) || articles[0];

    // Record in reading history
    if (!state.historyIds.includes(article.id)) {
      state.historyIds.unshift(article.id);
      MediumStore.saveState(state);
    }

    document.title = `${article.title} — Medium`;

    const isClapped = state.clappedIds.includes(article.id);
    const isReposted = state.repostedIds.includes(article.id);
    const isSaved = isSavedInAnyList(state, article.id);
    const isFollowing = state.followedWriters.includes(article.author);

    const paragraphs = (article.body && article.body.length)
      ? article.body
      : [article.subtitle, 'Full story content goes here. Click any paragraph to save a highlight to your Library!'];

    const responses = article.responses || [];

    root.innerHTML = `
      ${article.memberOnly ? `<div style="display:flex;align-items:center;gap:6px;font-size:13px;color:var(--text-secondary);margin-bottom:14px;">${ICONS.star}<span>Member-only story</span></div>` : ''}
      <h1 class="article-reader-title">${article.title}</h1>
      <p class="article-reader-subtitle">${article.subtitle}</p>

      <div class="article-reader-author-bar">
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="avatar-circle" style="width:44px;height:44px;font-size:18px;background:${article.authorAvatarBg || '#374151'};">
            ${article.author.charAt(0).toUpperCase()}
          </span>
          <div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="font-weight:600;">${article.author}</span>
              ${getVerifiedBadgeHtml(article.authorVerified, true)}
              <button type="button" class="follow-btn ${isFollowing ? 'following' : ''}" id="reader-follow-btn" style="padding:4px 12px;font-size:12.5px;">
                ${isFollowing ? 'Following' : 'Follow'}
              </button>
            </div>
            <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
              ${article.publication ? `Published in <strong>${article.publication}</strong> · ` : ''}${article.readTime || '5 min read'} · ${article.date}
            </div>
          </div>
        </div>
      </div>

      <div class="article-reader-actions-bar">
        <div class="feed-metrics-left">
          <button type="button" class="metric-btn ${isClapped ? 'active' : ''}" id="reader-clap-btn">
            ${ICONS.clap}
            <span>${MediumStore.formatCompactNumber(article.claps + (isClapped ? 1 : 0))}</span>
          </button>
          <a href="#responses" class="metric-btn">
            ${ICONS.comment}
            <span>${article.comments + responses.length}</span>
          </a>
          <button type="button" class="metric-btn ${isReposted ? 'active' : ''}" id="reader-repost-btn">
            ${ICONS.repost}
            <span>${article.reposts + (isReposted ? 1 : 0)}</span>
          </button>
        </div>
        <div class="feed-actions-right">
          <button type="button" class="metric-btn ${isSaved ? 'saved' : ''}" id="reader-save-btn">
            ${isSaved ? ICONS.bookmarkSaved : ICONS.bookmark}
            <span>${isSaved ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      ${article.thumbnail ? `<img src="${article.thumbnail}" alt="${article.title}" class="article-hero-img" />` : ''}

      <div class="article-prose" id="article-prose-body" title="Tip: Click any paragraph to highlight it">
        ${paragraphs.map((p, idx) => `<p data-para-idx="${idx}">${p}</p>`).join('')}
      </div>

      <div class="article-tags-list">
        ${(article.topics || ['Technology']).map((t) => `<a href="index.html?topic=${encodeURIComponent(t)}" class="topic-chip">${t}</a>`).join('')}
      </div>

      <section class="responses-section" id="responses">
        <h2 style="font-size:20px;margin:0 0 18px;">Responses (${responses.length})</h2>
        <div class="response-box">
          <textarea class="response-textarea" id="new-response-input" placeholder="What are your thoughts?"></textarea>
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" class="pill-btn green" id="submit-response-btn">Respond</button>
          </div>
        </div>
        <div id="responses-list">
          ${responses.length === 0
            ? `<p style="color:var(--text-muted);font-size:14px;">No responses yet. Start the conversation!</p>`
            : responses.map((r) => `
              <div class="response-item">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                  <span class="avatar-circle" style="width:28px;height:28px;font-size:12px;background:#0b57a4;">${r.author.charAt(0)}</span>
                  <div>
                    <div style="font-size:13.5px;font-weight:600;">${r.author}</div>
                    <div style="font-size:12px;color:var(--text-muted);">${r.date}</div>
                  </div>
                </div>
                <p style="margin:0;font-size:14.5px;line-height:1.55;">${r.text}</p>
              </div>
            `).join('')}
        </div>
      </section>
    `;

    document.getElementById('reader-follow-btn').addEventListener('click', () => {
      toggleFollowWriter(article.author);
      renderArticleReader();
    });

    document.getElementById('reader-clap-btn').addEventListener('click', () => {
      toggleClap(article.id);
      renderArticleReader();
    });

    document.getElementById('reader-repost-btn').addEventListener('click', () => {
      toggleRepost(article.id);
      renderArticleReader();
    });

    document.getElementById('reader-save-btn').addEventListener('click', () => {
      toggleSaveArticle(article.id);
      renderArticleReader();
    });

    document.querySelectorAll('#article-prose-body p').forEach((pEl) => {
      pEl.addEventListener('click', () => {
        const s = MediumStore.loadState();
        const quote = pEl.textContent.trim();
        if (!s.highlights.some((h) => h.quote === quote)) {
          s.highlights.unshift({
            id: 'hl-' + Date.now(),
            articleId: article.id,
            articleTitle: article.title,
            author: article.author,
            quote,
            date: 'Today'
          });
          MediumStore.saveState(s);
          MediumShell.showToast('Paragraph highlighted & saved to Library!');
        } else {
          MediumShell.showToast('Already highlighted in your Library');
        }
      });
    });

    document.getElementById('submit-response-btn').addEventListener('click', () => {
      const textarea = document.getElementById('new-response-input');
      const val = textarea.value.trim();
      if (!val) return;
      const listEl = document.getElementById('responses-list');
      const s = MediumStore.loadState();
      const item = document.createElement('div');
      item.className = 'response-item';
      item.innerHTML = `
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
          <span class="avatar-circle" style="width:28px;height:28px;font-size:12px;background:#0b57a4;">${s.user.initial}</span>
          <div>
            <div style="font-size:13.5px;font-weight:600;">${s.user.name}</div>
            <div style="font-size:12px;color:var(--text-muted);">Just now</div>
          </div>
        </div>
        <p style="margin:0;font-size:14.5px;line-height:1.55;">${val.replace(/</g, '&lt;')}</p>
      `;
      if (listEl.querySelector('p')) listEl.innerHTML = '';
      listEl.prepend(item);
      textarea.value = '';
      MediumShell.showToast('Response published!');
    });
  }

  /* ========================================================================
     Bootstrap Part 1
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('featured') === '1') activeTab = 'featured';
    if (params.get('topic')) activeTopic = params.get('topic');
    if (params.get('q')) searchQuery = params.get('q').trim().toLowerCase();

    MediumShell.initShell({
      activeNav: isReaderPage ? '' : 'home',
      showPromoBanner: !isReaderPage,
      writeStyle: isReaderPage ? 'subtle' : 'pill',
      onSearch: isReaderPage ? null : handleSearch
    });

    if (isReaderPage) {
      renderArticleReader();
      return;
    }

    // Feed tabs
    document.querySelectorAll('[data-feed-tab]').forEach((btn) => {
      if (btn.dataset.feedTab === activeTab) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.feedTab;
        document.querySelectorAll('[data-feed-tab]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderFeed();
      });
    });

    renderTopicStrip();
    renderWritePromoCard();
    renderStaffPicks();
    renderRightRailTopics();
    renderWhoToFollow();
    renderFeed();
  });
})();
