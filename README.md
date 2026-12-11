# Medium.com Frontend Clone (College Project — 4-Part Architecture)

A responsive, interactive frontend-only clone of **Medium.com** built with pure **HTML, CSS, and Vanilla JavaScript** (no frameworks or backend required). All interactive actions (claps, bookmarks, highlights, drafts, published stories, follows, and theme preference) persist in `localStorage`.

---

## Division Into 4 Parts

### Part 1: Home Feed, Navigation Shell & Article Reader
- **Files:** `index.html`, `article.html`, `css/shared.css`, `css/part1-home.css`, `js/data.js`, `js/shared.js`, `js/part1-home.js`
- **Features:**
  - Top navbar with collapsible sidebar toggle, live search, `Play Games` trivia modal, `Write` button, notifications dropdown, Dark/Light theme toggle, and user menu.
  - Yellow `Welcome Offer` promo banner with membership upgrade modal.
  - `For you` & `Featured` tabs, topic filter chips (`AI`, `Programming`, `Data Science`, `Entrepreneurship`, `Lifestyle`, etc.), and all articles from the home dataset.
  - Interactive Clap, Comment/Responses, Repost, Dislike, and Bookmark buttons on every story card.
  - Right sidebar with dismissible `"Just start writing"` card, `Staff Picks`, `Recommended topics`, and `Who to follow`.
  - Full `article.html` reader view with paragraph click-to-highlight and live responses.

### Part 2: User Profile, Reading Lists & Library
- **Files:** `profile.html`, `library.html`, `css/part2-profile.css`, `js/part2-profile.js`
- **Features:**
  - Profile page for `Dhruvzarbade` (`@dhruvzarbade`) with profile-scoped search bar (`From Dhruvzarba...`).
  - `Home`, `Reposts`, `Activity`, and editable `About` tabs.
  - Library page (`library.html`) with `Your lists` (create custom reading lists), `Saved stories`, `Highlights`, `Reading history`, and `Suggestions` (find writers & publications to follow).

### Part 3: Stories Dashboard & Medium Story Editor
- **Files:** `stories.html`, `write.html`, `css/part3-stories.css`, `js/part3-stories.js`
- **Features:**
  - Dismissible `"Write more, more often. Learn more about TK"` banner with TK explainer modal.
  - `Import a story` modal and 5 story tabs: `Drafts`, `Scheduled`, `Published`, `Unlisted`, `Submissions`.
  - Distraction-free Medium story editor (`write.html`) with live word count, formatting toolbar, topic tags, cover thumbnail picker, Save Draft, Schedule date/time, and Publish directly to the Home feed.

### Part 4: Writer Stats & Audience Analytics
- **Files:** `stats.html`, `css/part4-stats.css`, `js/part4-stats.js`
- **Features:**
  - Dismissible `"Pro Writer Tools are here"` banner.
  - `Stories` tab with Monthly selector (`December 2026`, `November 2026`, `October 2026`), KPI summary cards (`Views`, `Reads`, `Read ratio`, `Claps`), and an interactive HTML5 Canvas daily bar chart.
  - `Lifetime` performance table sortable by `Latest`, `Most viewed`, `Most read`, and `Most claps` (automatically reflects newly published stories).
  - `Audience` tab with follower/subscriber metrics and top traffic sources breakdown.

---

## How to Run
Open `index.html` directly in any browser (or serve the folder with VS Code Live Server / `python -m http.server`).
