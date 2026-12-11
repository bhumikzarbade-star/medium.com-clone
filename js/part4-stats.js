/* ==========================================================================
   PART 4: Stats & Audience Analytics Dashboard Logic
   ========================================================================== */

(function () {
  const { MediumStore, MediumShell } = window;

  let activeTab = 'stories';
  let selectedMonth = 'December 2026';
  let lifetimeSort = 'latest';
  let chartMetric = 'views'; // 'views' | 'reads' | 'both'

  function renderProToolsBanner() {
    const slot = document.getElementById('pro-tools-banner-slot');
    if (!slot) return;
    const state = MediumStore.loadState();
    if (state.statsBannerDismissed) {
      slot.innerHTML = '';
      return;
    }
    slot.innerHTML = `
      <div class="pro-tools-banner">
        <div class="pro-tools-left">
          <img src="assets/banner-pro-tools.svg" alt="Pro Writer Tools" class="pro-tools-img" />
          <div style="font-size:14px;">
            Take your writing to the next level. <button type="button" id="open-pro-tools-btn" style="text-decoration:underline;font-weight:500;">Pro Writer Tools are here</button>
          </div>
        </div>
        <button type="button" class="icon-btn" id="dismiss-stats-banner" aria-label="Dismiss banner">&times;</button>
      </div>
    `;
    document.getElementById('dismiss-stats-banner').addEventListener('click', () => {
      const s = MediumStore.loadState();
      s.statsBannerDismissed = true;
      MediumStore.saveState(s);
      slot.innerHTML = '';
    });
    document.getElementById('open-pro-tools-btn').addEventListener('click', () => {
      MediumShell.openModal(`
        <h2 style="font-family:var(--font-serif);margin:0 0 10px;">Pro Writer Tools</h2>
        <p style="color:var(--text-secondary);line-height:1.6;margin-bottom:16px;">
          Track daily read ratios, understand top external referrers, and schedule stories to match your audience's peak reading hours.
        </p>
        <ul style="padding-left:18px;color:var(--text-secondary);line-height:1.7;margin-bottom:20px;">
          <li>Hourly monthly views &amp; reads breakdown</li>
          <li>Audience growth &amp; email subscriber trends</li>
          <li>Lifetime story performance sorting</li>
        </ul>
        <button type="button" class="pill-btn green" id="close-pro-modal">Got it</button>
      `);
      document.getElementById('close-pro-modal').addEventListener('click', MediumShell.closeModal);
    });
  }

  function drawDailyChart(canvas, dailyData) {
    if (!canvas || !dailyData || dailyData.length === 0) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const width = Math.max(320, rect.width || 720);
    const height = 240;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const styles = getComputedStyle(document.documentElement);
    const textColor = styles.getPropertyValue('--text-muted').trim() || '#8a8a8a';
    const gridColor = styles.getPropertyValue('--border-subtle').trim() || '#2e2e2e';
    const green = '#1a8917';
    const greenLight = '#66c762';

    ctx.clearRect(0, 0, width, height);

    const padL = 44;
    const padR = 16;
    const padT = 16;
    const padB = 34;
    const chartW = width - padL - padR;
    const chartH = height - padT - padB;

    const maxVal = Math.max(
      ...dailyData.map((d) => Math.max(d.views, d.reads)),
      100
    );
    const niceMax = Math.ceil(maxVal / 50) * 50;

    // Horizontal grid lines
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = textColor;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {
      const y = padT + (chartH / 4) * i;
      const val = Math.round(niceMax - (niceMax / 4) * i);
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(width - padR, y);
      ctx.stroke();
      ctx.fillText(String(val), 4, y + 4);
    }

    // Bars
    const slotW = chartW / dailyData.length;
    const barW = Math.min(28, slotW * 0.42);

    dailyData.forEach((d, idx) => {
      const centerX = padL + slotW * idx + slotW / 2;

      if (chartMetric === 'views' || chartMetric === 'both') {
        const hViews = (d.views / niceMax) * chartH;
        const x = chartMetric === 'both' ? centerX - barW - 2 : centerX - barW / 2;
        ctx.fillStyle = green;
        roundRect(ctx, x, padT + chartH - hViews, barW, hViews, 3);
      }

      if (chartMetric === 'reads' || chartMetric === 'both') {
        const hReads = (d.reads / niceMax) * chartH;
        const x = chartMetric === 'both' ? centerX + 2 : centerX - barW / 2;
        ctx.fillStyle = chartMetric === 'both' ? greenLight : green;
        roundRect(ctx, x, padT + chartH - hReads, barW, hReads, 3);
      }

      ctx.fillStyle = textColor;
      ctx.textAlign = 'center';
      ctx.fillText(d.day, centerX, height - 10);
      ctx.textAlign = 'left';
    });
  }

  function roundRect(ctx, x, y, w, h, r) {
    if (h <= 0) return;
    const radius = Math.min(r, h / 2, w / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, 0);
    ctx.arcTo(x, y + h, x, y, 0);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
    ctx.fill();
  }

  function getLifetimeStories(state) {
    // Combine user's published stories + sample published benchmarks
    const userPub = (state.stories.published || []).map((p, idx) => ({
      id: p.articleId || p.id,
      title: p.title,
      publishedAt: p.publishedAt || 'Dec 2026',
      readTime: p.readTime || '4 min read',
      views: p.views || 0,
      reads: p.reads || 0,
      claps: p.claps || 0,
      order: idx
    }));

    const sampleHistorical = [
      {
        id: 'art-2',
        title: 'Why Clean CSS Design Systems Age Better Than Trends',
        publishedAt: 'Nov 18, 2026',
        readTime: '5 min read',
        views: 2150,
        reads: 1340,
        claps: 410,
        order: 10
      },
      {
        id: 'art-10',
        title: 'Building Offline-First Web Apps With LocalStorage',
        publishedAt: 'Oct 29, 2026',
        readTime: '6 min read',
        views: 1640,
        reads: 980,
        claps: 295,
        order: 20
      }
    ];

    const combined = [...userPub, ...sampleHistorical];
    if (lifetimeSort === 'views') combined.sort((a, b) => b.views - a.views);
    else if (lifetimeSort === 'reads') combined.sort((a, b) => b.reads - a.reads);
    else if (lifetimeSort === 'claps') combined.sort((a, b) => b.claps - a.claps);
    else combined.sort((a, b) => a.order - b.order);

    return combined;
  }

  function renderStoriesStatsTab() {
    const contentEl = document.getElementById('stats-tab-content');
    const state = MediumStore.loadState();
    const monthData = state.statsMonthly[selectedMonth] || state.statsMonthly['December 2026'];
    const readRatio = monthData.views ? Math.round((monthData.reads / monthData.views) * 100) : 0;
    const lifetimeRows = getLifetimeStories(state);

    contentEl.innerHTML = `
      <div class="stats-section-header">
        <div>
          <h2 class="stats-section-title">Monthly</h2>
          <div class="stats-section-sub">${monthData.range}</div>
        </div>
        <select class="stats-select" id="month-select" aria-label="Select month">
          ${Object.keys(state.statsMonthly).map((m) => `
            <option value="${m}" ${m === selectedMonth ? 'selected' : ''}>${m}</option>
          `).join('')}
        </select>
      </div>

      <div class="stats-kpi-grid">
        <div class="stats-kpi-card ${chartMetric === 'views' ? 'active' : ''}" data-metric="views">
          <div class="stats-kpi-value">${monthData.views.toLocaleString()}</div>
          <div class="stats-kpi-label">Views</div>
        </div>
        <div class="stats-kpi-card ${chartMetric === 'reads' ? 'active' : ''}" data-metric="reads">
          <div class="stats-kpi-value">${monthData.reads.toLocaleString()}</div>
          <div class="stats-kpi-label">Reads</div>
        </div>
        <div class="stats-kpi-card ${chartMetric === 'both' ? 'active' : ''}" data-metric="both">
          <div class="stats-kpi-value">${readRatio}%</div>
          <div class="stats-kpi-label">Read ratio (Compare)</div>
        </div>
        <div class="stats-kpi-card" data-metric="views">
          <div class="stats-kpi-value">${monthData.claps.toLocaleString()}</div>
          <div class="stats-kpi-label">Claps received</div>
        </div>
      </div>

      <div class="stats-chart-box">
        <div class="stats-chart-legend">
          <span>
            <span class="legend-dot" style="background:#1a8917;"></span>${chartMetric === 'reads' ? 'Daily Reads' : 'Daily Views'}
            ${chartMetric === 'both' ? '<span style="margin-left:14px;"><span class="legend-dot" style="background:#66c762;"></span>Daily Reads</span>' : ''}
          </span>
          <span>Click KPI cards above to switch chart view</span>
        </div>
        <div class="stats-canvas-wrap">
          <canvas id="monthly-stats-canvas"></canvas>
        </div>
      </div>

      <div class="stats-divider"></div>

      <div class="stats-section-header">
        <div>
          <h2 class="stats-section-title">Lifetime</h2>
          <div class="stats-section-sub">Cumulative performance across your published stories</div>
        </div>
        <select class="stats-select" id="lifetime-sort-select" aria-label="Sort lifetime stats">
          <option value="latest" ${lifetimeSort === 'latest' ? 'selected' : ''}>Latest</option>
          <option value="views" ${lifetimeSort === 'views' ? 'selected' : ''}>Most viewed</option>
          <option value="reads" ${lifetimeSort === 'reads' ? 'selected' : ''}>Most read</option>
          <option value="claps" ${lifetimeSort === 'claps' ? 'selected' : ''}>Most claps</option>
        </select>
      </div>

      <div class="lifetime-table-wrap">
        <table class="lifetime-table">
          <thead>
            <tr>
              <th>Story</th>
              <th class="num">Views</th>
              <th class="num">Reads</th>
              <th class="num">Read ratio</th>
              <th class="num">Claps</th>
            </tr>
          </thead>
          <tbody>
            ${lifetimeRows.map((r) => {
              const ratio = r.views ? Math.round((r.reads / r.views) * 100) : 0;
              return `
                <tr>
                  <td>
                    <a href="article.html?id=${encodeURIComponent(r.id)}" style="font-weight:600;display:block;margin-bottom:3px;">${r.title}</a>
                    <span style="font-size:12.5px;color:var(--text-muted);">${r.publishedAt} · ${r.readTime}</span>
                  </td>
                  <td class="num">${r.views.toLocaleString()}</td>
                  <td class="num">${r.reads.toLocaleString()}</td>
                  <td class="num">${ratio}%</td>
                  <td class="num">${r.claps.toLocaleString()}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;

    const canvas = document.getElementById('monthly-stats-canvas');
    drawDailyChart(canvas, monthData.daily);

    document.getElementById('month-select').addEventListener('change', (e) => {
      selectedMonth = e.target.value;
      renderStoriesStatsTab();
    });

    document.getElementById('lifetime-sort-select').addEventListener('change', (e) => {
      lifetimeSort = e.target.value;
      renderStoriesStatsTab();
    });

    contentEl.querySelectorAll('.stats-kpi-card[data-metric]').forEach((card) => {
      card.addEventListener('click', () => {
        chartMetric = card.dataset.metric;
        renderStoriesStatsTab();
      });
    });
  }

  function renderAudienceStatsTab() {
    const contentEl = document.getElementById('stats-tab-content');
    const state = MediumStore.loadState();
    const monthData = state.statsMonthly[selectedMonth] || state.statsMonthly['December 2026'];

    const referrers = [
      { label: 'Medium Home & Recommendations', pct: 54 },
      { label: 'Google Search', pct: 23 },
      { label: 'Direct & Bookmarks', pct: 14 },
      { label: 'Social Shares (X / LinkedIn)', pct: 9 }
    ];

    contentEl.innerHTML = `
      <div class="stats-section-header">
        <div>
          <h2 class="stats-section-title">Audience Overview</h2>
          <div class="stats-section-sub">Follower and subscriber growth for ${state.user.name}</div>
        </div>
      </div>

      <div class="audience-grid">
        <div class="stats-kpi-card">
          <div class="stats-kpi-value">${state.user.followers}</div>
          <div class="stats-kpi-label">Total Followers (+${monthData.followersGained} this month)</div>
        </div>
        <div class="stats-kpi-card">
          <div class="stats-kpi-value">18</div>
          <div class="stats-kpi-label">Email Subscribers</div>
        </div>
        <div class="stats-kpi-card">
          <div class="stats-kpi-value">61%</div>
          <div class="stats-kpi-label">Medium Member Readers</div>
        </div>
      </div>

      <div class="stats-chart-box">
        <h3 style="font-size:16px;margin:0 0 18px;">Top Traffic Sources</h3>
        ${referrers.map((r) => `
          <div class="referrer-bar-row">
            <div class="referrer-bar-label">
              <span>${r.label}</span>
              <strong>${r.pct}%</strong>
            </div>
            <div class="referrer-bar-track">
              <div class="referrer-bar-fill" style="width:${r.pct}%;"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderActiveTab() {
    if (activeTab === 'stories') renderStoriesStatsTab();
    else renderAudienceStatsTab();
  }

  document.addEventListener('DOMContentLoaded', () => {
    MediumShell.initShell({
      activeNav: 'stats',
      showPromoBanner: false,
      writeStyle: 'subtle'
    });

    renderProToolsBanner();

    document.querySelectorAll('[data-stats-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.statsTab;
        document.querySelectorAll('[data-stats-tab]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderActiveTab();
      });
    });

    window.addEventListener('medium:themechange', renderActiveTab);
    window.addEventListener('resize', () => {
      if (activeTab === 'stories') {
        const canvas = document.getElementById('monthly-stats-canvas');
        const state = MediumStore.loadState();
        const monthData = state.statsMonthly[selectedMonth] || state.statsMonthly['December 2026'];
        drawDailyChart(canvas, monthData.daily);
      }
    });

    renderActiveTab();
  });
})();
