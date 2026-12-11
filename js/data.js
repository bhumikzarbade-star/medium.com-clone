/* ==========================================================================
   Medium Clone - Centralized Frontend Data & LocalStorage State Manager
   Includes exact articles from workspace PDFs/screenshots + rich dummy data
   ========================================================================== */

(function (global) {
  const STORAGE_KEY = 'medium_clone_state_v1';

  const DEFAULT_ARTICLES = [
    {
      id: 'art-1',
      topicContext: null,
      publication: 'Bitchy',
      publicationColor: '#d97706',
      author: 'Dori Kasa',
      authorAvatarBg: '#c2410c',
      authorVerified: false,
      date: 'Oct 14',
      readTime: '5 min read',
      title: 'Can Men and Women Really Be Just Friends?',
      subtitle: 'Apparently, even coffee can get complicated when friendliness is so easily mistaken for something more.',
      claps: 6800,
      clapsLabel: '6.8K',
      comments: 392,
      reposts: 297,
      memberOnly: true,
      featured: true,
      topics: ['Relationships', 'Lifestyle', 'Psychology'],
      thumbnail: 'assets/thumb-coffee.svg',
      body: [
        'It starts innocently enough: two coworkers grabbing an afternoon iced latte between meetings, laughing over shared frustrations and surprisingly similar taste in playlists. For months, everything feels light, effortless, and completely platonic.',
        'Then one Friday evening, a stray glance lingers half a second too long, or a well-meaning friend asks, "So, what’s going on with you two?" Suddenly, the unspoken rules of friendship begin to blur.',
        'Psychologists have studied cross-gender friendships for decades, and their findings are surprisingly consistent: genuine platonic bonds are entirely possible—and deeply rewarding—but they often require clearer boundaries than same-sex friendships because cultural scripts constantly push us toward romance.',
        'When we treat warmth as exclusive to romantic attraction, we shrink our capacity for meaningful human connection. Sometimes coffee really is just coffee—and acknowledging that openly is what keeps great friendships intact.'
      ],
      responses: [
        { author: 'Elena Vance', date: 'Oct 15', text: 'Completely agree. Cultural assumptions make simple warmth feel loaded when it does not need to be.' },
        { author: 'Marcus Reed', date: 'Oct 16', text: 'Communication early on solves 90% of the awkwardness.' }
      ]
    },
    {
      id: 'art-2',
      topicContext: 'You follow AI',
      publication: null,
      author: 'Scott Batson',
      authorAvatarBg: '#3b82f6',
      authorVerified: false,
      date: 'Sep 1',
      readTime: '6 min read',
      title: 'What Should Programmers Do While the AI Writes Code?',
      subtitle: 'Hint: not start another AI coding loop',
      claps: 11400,
      clapsLabel: '11.4K',
      comments: 455,
      reposts: 310,
      memberOnly: true,
      featured: true,
      topics: ['AI', 'Programming', 'Technology'],
      thumbnail: 'assets/thumb-code.svg',
      body: [
        'Every developer knows the hypnotic pull of watching a coding agent stream diffs across a terminal window. Within seconds, it is tempting to open a second tab, kick off another prompt, and feel wildly productive.',
        'Yet running three parallel AI loops rarely produces three times the software. More often, it produces three times the subtle architectural drift that you will have to untangle at 6 PM.',
        'Instead, treat generation time as review and design time. Sketch the data boundaries on paper, inspect the edge cases the model has not considered yet, or write the acceptance criteria you will use to verify the output.',
        'Great engineering in the AI era is less about typing speed and more about taste, systems thinking, and knowing precisely which constraints matter before a single line merges.'
      ],
      responses: [
        { author: 'Priya Nair', date: 'Sep 2', text: 'This hit hard. Reviewing generated code carefully takes more mental energy than writing it from scratch if you context-switch.' },
        { author: 'Liam Chen', date: 'Sep 3', text: 'Writing tests while the agent drafts implementation has been my favorite workflow.' }
      ]
    },
    {
      id: 'art-3',
      topicContext: 'You follow Entrepreneurship',
      publication: 'RISE & WRITE',
      publicationColor: '#78350f',
      author: 'Abhishek K.',
      authorAvatarBg: '#047857',
      authorVerified: false,
      date: 'Dec 1',
      readTime: '7 min read',
      title: '7 passive income ideas for 2027 — some could make you $1,000 a day',
      subtitle: 'From digital products to dividend-paying investments, these seven passive income ideas can help you earn more than your...',
      claps: 1000,
      clapsLabel: '1K',
      comments: 35,
      reposts: 12,
      memberOnly: true,
      featured: false,
      topics: ['Entrepreneurship', 'Finance', 'Writing'],
      thumbnail: 'assets/thumb-income.svg',
      body: [
        'Let’s clear up one myth immediately: almost no income stream is passive on day one. What makes an asset "passive" is that the upfront engineering, writing, or capital allocation keeps paying dividends long after the initial push.',
        '1. Niche Notion & Workflow Templates: Solve a painful, repeatable problem for a specific profession—like freelance architects or dental clinics.',
        '2. Micro-SaaS Tools: Tiny single-purpose utilities with clean UX and predictable monthly subscriptions.',
        '3. Dividend & Treasury Ladders: Boring, reliable compounding that pairs well with higher-risk creative bets.',
        'Pick one vehicle, commit 90 focused days to distribution, and let compounding do the heavy lifting.'
      ],
      responses: [
        { author: 'Rohan Mehta', date: 'Dec 2', text: 'Appreciate the honest disclaimer about upfront effort!' }
      ]
    },
    {
      id: 'art-4',
      topicContext: 'You follow Lifestyle',
      publication: null,
      author: 'Darius Foroux',
      authorAvatarBg: '#1f2937',
      authorVerified: true,
      date: 'Aug 4',
      readTime: '4 min read',
      title: 'The Quiet Life Is the Most Underrated Path to Success',
      subtitle: 'The world keeps telling us that a normal life is a wasted life.',
      claps: 20000,
      clapsLabel: '20K',
      comments: 752,
      reposts: 573,
      memberOnly: true,
      featured: true,
      topics: ['Lifestyle', 'Self Improvement', 'Productivity'],
      thumbnail: 'assets/thumb-quiet.svg',
      body: [
        'Scroll through social media for five minutes and you would think everyone is scaling a seven-figure startup before breakfast while cold-plunging in Bali.',
        'Meanwhile, some of the happiest, wealthiest, and sharpest people I know live remarkably quiet lives. They wake up without an alarm, do deep work they genuinely enjoy, spend evenings with family, and ignore almost every loud trend.',
        'Quiet + boring often equals a good life. When you stop optimizing for applause, you finally have room to optimize for peace and craft.'
      ],
      responses: [
        { author: 'Clara Jensen', date: 'Aug 5', text: 'Needed this reminder today. Peace of mind beats hustle culture every single time.' }
      ]
    },
    {
      id: 'art-5',
      topicContext: 'You follow Data Science and AI',
      publication: 'Data Science Collective',
      publicationColor: '#ea580c',
      author: 'Erdogan T',
      authorAvatarBg: '#dc2626',
      authorVerified: false,
      date: 'Jun 12',
      readTime: '9 min read',
      title: 'A Step-by-Step Guide for Developing Your Personal Agentic System.',
      subtitle: 'A complete guide to learn how to set up and create your own agentic LLM system with local databases and specialized for yo...',
      claps: 2300,
      clapsLabel: '2.3K',
      comments: 55,
      reposts: 63,
      memberOnly: true,
      featured: false,
      topics: ['Data Science', 'AI', 'Programming'],
      thumbnail: 'assets/thumb-agents.svg',
      body: [
        'Instead of relying on a single monolithic prompt, modern agentic architectures divide work across specialized roles: Retrieval, Reasoning, Scoring, Summary, Evaluation, and Orchestration.',
        'Start by pairing a local vector store with strict schema validation. When each agent has a clear contract and bounded tools, debugging becomes deterministic rather than guesswork.',
        'In this walkthrough, we connect a lightweight SQLite memory layer with an evaluation loop that catches hallucinations before they reach the user.'
      ],
      responses: []
    },
    {
      id: 'art-6',
      topicContext: null,
      publication: 'Zenite',
      publicationColor: '#c026d3',
      author: 'Jason McBride',
      authorAvatarBg: '#7c3aed',
      authorVerified: true,
      date: 'Oct 12',
      readTime: '5 min read',
      title: 'Do You Love Yourself Enough to Do Nothing?',
      subtitle: 'Nothing is often the most important thing you can do',
      claps: 6100,
      clapsLabel: '6.1K',
      comments: 173,
      reposts: 142,
      memberOnly: true,
      featured: true,
      topics: ['Lifestyle', 'Self Improvement'],
      thumbnail: 'assets/thumb-armchair.svg',
      body: [
        'We treat an empty calendar slot like an error state that must be patched immediately with errands, podcasts, or doomscrolling.',
        'Yet unstructured stillness is where memory consolidates and creative insights surface. Sitting in a quiet armchair for twenty minutes without reaching for a screen feels radical only because we forgot how natural it is.'
      ],
      responses: []
    },
    {
      id: 'art-7',
      topicContext: 'You follow AI',
      publication: null,
      author: 'HalfJourney Lab',
      authorAvatarBg: '#111827',
      authorVerified: true,
      date: 'Oct 23',
      readTime: '6 min read',
      title: 'AI Is Already Making images of Things That Never Happened. And You Barely Notice.',
      subtitle: 'I turned Midjourney images into realistic photos with Qwen-Image-2.1 and a custom LORA. What it can do and what its licens...',
      claps: 7900,
      clapsLabel: '7.9K',
      comments: 210,
      reposts: 50,
      memberOnly: true,
      featured: false,
      topics: ['AI', 'Technology'],
      thumbnail: 'assets/thumb-portrait.svg',
      body: [
        'Over the last twelve months, synthetic photography crossed the uncanny valley in everyday lighting, skin texture, and imperfect framing.',
        'Understanding provenance, watermarking standards, and model licensing is now essential for designers, journalists, and everyday readers alike.'
      ],
      responses: []
    },
    {
      id: 'art-8',
      topicContext: null,
      publication: null,
      author: 'Travis Nicholson',
      authorAvatarBg: '#65a30d',
      authorVerified: false,
      date: 'Nov 25',
      readTime: '4 min read',
      title: 'Stop asking AI how to make money, do this instead',
      subtitle: 'My journey to $45K with ChatGPT',
      claps: 161,
      clapsLabel: '161',
      comments: 2,
      reposts: 1,
      memberOnly: false,
      featured: false,
      topics: ['AI', 'Entrepreneurship'],
      thumbnail: 'assets/thumb-ai-money.svg',
      body: [
        'Generic prompts give generic business ideas. Instead of asking an LLM "how do I get rich?", use it to accelerate research, customer interviews, and rapid prototyping for real problems people already pay to solve.'
      ],
      responses: []
    },
    {
      id: 'art-9',
      topicContext: 'You follow Entrepreneurship',
      publication: 'ILLUMINATION',
      publicationColor: '#10b981',
      author: 'Gen. A Ishimwe',
      authorAvatarBg: '#0f766e',
      authorVerified: false,
      date: 'Nov 16',
      readTime: '5 min read',
      title: "Honestly, There's Only 4 Ways to Make Money(Everything Else Is a Fairytale Told on Top)",
      subtitle: 'You will forget most of this article within a week. That is fine. But you will not forget the framework.',
      claps: 2000,
      clapsLabel: '2K',
      comments: 56,
      reposts: 12,
      memberOnly: true,
      featured: false,
      topics: ['Entrepreneurship', 'Business'],
      thumbnail: 'assets/thumb-silhouette.svg',
      body: [
        'Strip away every buzzword and modern monetization boils down to four primitives: trading time, building products, aggregating attention, or deploying capital.',
        'Clarity on which primitive you are playing makes every tactical decision ten times simpler.'
      ],
      responses: []
    },
    {
      id: 'art-10',
      topicContext: 'You follow AI and Technology',
      publication: 'Generative AI',
      publicationColor: '#374151',
      author: 'Jim Clyde Monge',
      authorAvatarBg: '#4f46e5',
      authorVerified: true,
      date: 'Oct 2',
      readTime: '8 min read',
      title: '8 New AI Terms You Should Know to Be Ahead of 90% of People',
      subtitle: 'A few more AI terms to know beyond tokens, prompts, and hallucinations.',
      claps: 6400,
      clapsLabel: '6.4K',
      comments: 170,
      reposts: 70,
      memberOnly: true,
      featured: true,
      topics: ['AI', 'Technology', 'Data Science'],
      thumbnail: 'assets/thumb-ai-terms.svg',
      body: [
        'From context caching and test-time compute to Model Context Protocol (MCP) and speculative decoding, the vocabulary of applied AI evolves fast.',
        'Knowing the core concepts behind each term helps you evaluate new tools without falling for marketing hype.'
      ],
      responses: []
    },
    {
      id: 'art-11',
      topicContext: 'You follow Data Science and Technology',
      publication: 'AI Engineering Simplified',
      publicationColor: '#0f172a',
      author: 'Divy Yadav',
      authorAvatarBg: '#0284c7',
      authorVerified: false,
      date: 'Aug 7',
      readTime: '6 min read',
      title: '5 Claude Tricks That Give You an Unfair Advantage (Most People Still Use the Old Way)',
      subtitle: "Five habits pulled straight from Anthropic's own documentation, not the recycled prompting tips still circulating everywhere else.",
      claps: 5600,
      clapsLabel: '5.6K',
      comments: 165,
      reposts: 88,
      memberOnly: true,
      featured: false,
      topics: ['Data Science', 'Technology', 'AI'],
      thumbnail: 'assets/thumb-claude.svg',
      body: [
        'Using structured XML delimiters, explicit verification steps, and clean project context files turns casual prompting into repeatable engineering.'
      ],
      responses: []
    },
    {
      id: 'art-12',
      topicContext: 'You follow Entrepreneurship and Technology',
      publication: null,
      author: 'Yuma Ueno',
      authorAvatarBg: '#2563eb',
      authorVerified: false,
      date: 'Nov 16',
      readTime: '5 min read',
      title: 'The Screen-Time App That Grew From $25K to $400K a Month After Its Founder Stopped Posting',
      subtitle: 'On August 16, 2025, a software engineer at a big tech company posted an unusually honest confession on X:',
      claps: 101,
      clapsLabel: '101',
      comments: 4,
      reposts: 1,
      memberOnly: true,
      featured: false,
      topics: ['Entrepreneurship', 'Technology'],
      thumbnail: 'assets/thumb-founder.svg',
      body: [
        'Focusing on onboarding retention and organic App Store word-of-mouth outperformed daily social posting by an order of magnitude.'
      ],
      responses: []
    },
    {
      id: 'art-13',
      topicContext: 'You follow AI and Technology',
      publication: 'Artificial Intelligence in Plain English',
      publicationColor: '#059669',
      author: 'Vruddhi Shah',
      authorAvatarBg: '#0d9488',
      authorVerified: false,
      date: 'Sep 30',
      readTime: '7 min read',
      title: "10 AI Tools Everyone Will Be Using in Six Months, But Almost Nobody's Found Yet",
      subtitle: "You're going to see these in someone's toolkit next year and wonder why you didn't hear about them first. Here's your head...",
      claps: 7600,
      clapsLabel: '7.6K',
      comments: 226,
      reposts: 81,
      memberOnly: true,
      featured: true,
      topics: ['AI', 'Technology', 'Productivity'],
      thumbnail: 'assets/thumb-tools.svg',
      body: [
        'The biggest productivity gains come not from flashy demos, but from quiet workflow tools that eliminate friction in research, documentation, and local automation.'
      ],
      responses: []
    },
    {
      id: 'art-14',
      topicContext: 'You follow Entrepreneurship',
      publication: null,
      author: 'Travis Nicholson',
      authorAvatarBg: '#65a30d',
      authorVerified: false,
      date: 'Oct 22',
      readTime: '5 min read',
      title: 'I Sell Simple Digital Products Online. This Exact Strategy Made Me $40,000+',
      subtitle: 'A few years ago, I started experimenting with different ways to make money online. I tried everything from selling ebooks on...',
      claps: 511,
      clapsLabel: '511',
      comments: 12,
      reposts: 2,
      memberOnly: false,
      featured: false,
      topics: ['Entrepreneurship', 'Writing'],
      thumbnail: 'assets/thumb-digital.svg',
      body: [
        'Start with a free checklist that delivers an immediate win, listen to every customer question, and turn the top question into a concise paid toolkit.'
      ],
      responses: []
    },
    {
      id: 'art-15',
      topicContext: null,
      publication: null,
      author: 'Solo',
      authorAvatarBg: '#ca8a04',
      authorVerified: false,
      date: 'Jul 26',
      readTime: '6 min read',
      title: 'What Wealthy People Do Before 9 AM That Broke People Do Never',
      subtitle: "A five-year study tracked 233 millionaires and 128 people struggling financially. The differences weren't income. They...",
      claps: 6800,
      clapsLabel: '6.8K',
      comments: 148,
      reposts: 94,
      memberOnly: true,
      featured: false,
      topics: ['Self Improvement', 'Productivity', 'Lifestyle'],
      thumbnail: 'assets/thumb-morning.svg',
      body: [
        'Morning routines are not magic spells; they are a way of protecting your first hour of focus before other people’s priorities take over your day.'
      ],
      responses: []
    }
  ];

  const STAFF_PICKS = [
    {
      id: 'sp-1',
      publication: 'The Narrative Arc',
      author: 'Paul Yee',
      avatarBg: '#d97706',
      title: 'Taking My Seat at the Mahjong Table',
      date: 'Oct 25',
      memberOnly: true,
      articleId: 'art-4'
    },
    {
      id: 'sp-2',
      publication: null,
      author: 'Elisabeth Robson',
      avatarBg: '#475569',
      title: 'The Hunter-Gatherer Fantasy',
      date: 'Nov 23',
      memberOnly: false,
      articleId: 'art-6'
    },
    {
      id: 'sp-3',
      publication: 'Generative AI',
      author: 'Jim Clyde Monge',
      avatarBg: '#4f46e5',
      title: '8 New AI Terms You Should Know to Be Ahead of 90% of People',
      date: 'Oct 2',
      memberOnly: true,
      articleId: 'art-10'
    }
  ];

  const RECOMMENDED_TOPICS = [
    'All',
    'AI',
    'Programming',
    'Data Science',
    'Technology',
    'Entrepreneurship',
    'Lifestyle',
    'Self Improvement',
    'Writing',
    'Productivity'
  ];

  const SUGGESTED_WRITERS = [
    {
      id: 'w-1',
      name: 'Darius Foroux',
      handle: '@dariusforoux',
      bio: 'Author of Think Straight. Writing about productivity, habits, and wealth.',
      avatarBg: '#1f2937',
      verified: true
    },
    {
      id: 'w-2',
      name: 'Scott Batson',
      handle: '@scottbatson',
      bio: 'Staff Software Engineer writing about pragmatic AI tooling and system design.',
      avatarBg: '#3b82f6',
      verified: false
    },
    {
      id: 'w-3',
      name: 'Vruddhi Shah',
      handle: '@vruddhishah',
      bio: 'Exploring applied machine learning, developer workflows, and emerging AI tools.',
      avatarBg: '#0d9488',
      verified: false
    },
    {
      id: 'w-4',
      name: 'The Narrative Arc',
      handle: '@thenarrativearc',
      bio: 'Personal essays, memoirs, and vivid stories that stay with you.',
      avatarBg: '#d97706',
      verified: true
    }
  ];

  const DEFAULT_NOTIFICATIONS = [
    {
      id: 'n-1',
      text: 'Darius Foroux published "The Quiet Life Is the Most Underrated Path to Success"',
      time: '2h ago',
      unread: true,
      link: 'article.html?id=art-4'
    },
    {
      id: 'n-2',
      text: 'Welcome to Medium! Explore Staff Picks or customize your Reading List.',
      time: '1d ago',
      unread: true,
      link: 'library.html'
    },
    {
      id: 'n-3',
      text: 'Pro Writer Tools are now available in your Stats dashboard.',
      time: '3d ago',
      unread: false,
      link: 'stats.html'
    }
  ];

  const DEFAULT_STATE = {
    theme: 'dark', // Matches Screenshot 2026-12-11 233517.png by default; user can toggle to Light
    sidebarCollapsed: false,
    promoDismissed: false,
    writeCardDismissed: false,
    tkBannerDismissed: false,
    statsBannerDismissed: false,
    user: {
      name: 'Dhruvzarbade',
      handle: '@dhruvzarbade',
      initial: 'D',
      bio: 'Computer Science student, builder, and curious reader exploring AI, web architecture, and thoughtful writing.',
      aboutTitle: 'About Dhruvzarbade',
      aboutBody: 'Hi! I am Dhruvzarbade. You can style text and images on your about page—use this space to introduce your work, favorite topics, and writing goals.',
      followers: 42,
      followingCount: 6
    },
    followedTopics: ['AI', 'Entrepreneurship', 'Lifestyle', 'Data Science', 'Technology'],
    followedWriters: [],
    clappedIds: [],
    repostedIds: [],
    dislikedIds: [],
    lists: [
      {
        id: 'list-reading',
        name: 'Reading list',
        description: 'Your saved stories for later reading.',
        isPrivate: true,
        articleIds: [] // Starts empty as shown in profile page data.pdf ("No stories")
      }
    ],
    highlights: [
      {
        id: 'hl-1',
        articleId: 'art-4',
        articleTitle: 'The Quiet Life Is the Most Underrated Path to Success',
        author: 'Darius Foroux',
        quote: 'When you stop optimizing for applause, you finally have room to optimize for peace and craft.',
        date: 'Dec 9'
      }
    ],
    historyIds: ['art-1', 'art-2'],
    customArticles: [],
    stories: {
      drafts: [
        {
          id: 'st-draft-1',
          title: 'Designing Clean Frontend Architectures Without Heavy Frameworks',
          subtitle: 'Lessons from building modular multi-page apps with pure HTML, CSS, and JavaScript.',
          body: 'When we build web apps today, it is easy to reach for megabytes of dependencies before writing a single line of UI.\n\nBy separating shared design tokens, centralized state, and feature-focused scripts, vanilla web standards remain remarkably fast and maintainable.',
          tags: ['Programming', 'Technology', 'Web Development'],
          updatedAt: 'Edited 2 hours ago',
          wordCount: 54
        }
      ],
      scheduled: [
        {
          id: 'st-sched-1',
          title: 'Why Every Developer Should Build a Personal Knowledge System',
          subtitle: 'Turning scattered bookmarks and notes into publishable insights.',
          body: 'Notes only create value when they resurface while you are creating something new.',
          tags: ['Productivity', 'Writing'],
          scheduledFor: 'Dec 18, 2026 · 9:00 AM',
          wordCount: 16
        }
      ],
      published: [
        {
          id: 'st-pub-1',
          articleId: 'custom-demo-1',
          title: 'How I Organized My College Web Clone Project Into 4 Clean Modules',
          subtitle: 'Splitting Home, Profile, Stories, and Stats for seamless collaboration.',
          body: 'Dividing a large frontend project into four clear modules—Home Discovery, Profile & Library, Stories Editor, and Writer Analytics—lets every team member ship independently while sharing one cohesive design system.',
          tags: ['Programming', 'Web Development'],
          publishedAt: 'Dec 5, 2026',
          views: 1420,
          reads: 890,
          claps: 312,
          readTime: '4 min read'
        }
      ],
      unlisted: [],
      submissions: [
        {
          id: 'st-sub-1',
          title: 'The Future of Browser-Native AI Interfaces',
          publication: 'Artificial Intelligence in Plain English',
          status: 'Under review',
          submittedAt: 'Dec 8, 2026'
        }
      ]
    },
    statsMonthly: {
      'December 2026': {
        range: 'December 1, 2026 – Today (UTC) · Updated hourly',
        views: 1840,
        reads: 1120,
        claps: 418,
        followersGained: 14,
        daily: [
          { day: 'Dec 1', views: 95, reads: 58 },
          { day: 'Dec 2', views: 120, reads: 74 },
          { day: 'Dec 3', views: 110, reads: 66 },
          { day: 'Dec 4', views: 145, reads: 92 },
          { day: 'Dec 5', views: 310, reads: 205 },
          { day: 'Dec 6', views: 260, reads: 168 },
          { day: 'Dec 7', views: 195, reads: 120 },
          { day: 'Dec 8', views: 175, reads: 102 },
          { day: 'Dec 9', views: 160, reads: 94 },
          { day: 'Dec 10', views: 142, reads: 80 },
          { day: 'Dec 11', views: 128, reads: 61 }
        ]
      },
      'November 2026': {
        range: 'November 1, 2026 – November 30, 2026',
        views: 3190,
        reads: 1940,
        claps: 685,
        followersGained: 19,
        daily: [
          { day: 'Nov 1', views: 180, reads: 110 },
          { day: 'Nov 5', views: 260, reads: 158 },
          { day: 'Nov 10', views: 340, reads: 210 },
          { day: 'Nov 15', views: 410, reads: 260 },
          { day: 'Nov 20', views: 320, reads: 195 },
          { day: 'Nov 25', views: 290, reads: 175 },
          { day: 'Nov 30', views: 245, reads: 150 }
        ]
      },
      'October 2026': {
        range: 'October 1, 2026 – October 31, 2026',
        views: 2410,
        reads: 1420,
        claps: 502,
        followersGained: 9,
        daily: [
          { day: 'Oct 1', views: 140, reads: 82 },
          { day: 'Oct 6', views: 210, reads: 125 },
          { day: 'Oct 12', views: 280, reads: 168 },
          { day: 'Oct 18', views: 315, reads: 190 },
          { day: 'Oct 24', views: 230, reads: 138 },
          { day: 'Oct 31', views: 190, reads: 112 }
        ]
      }
    }
  };

  function cloneDeep(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDeep(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...cloneDeep(DEFAULT_STATE),
        ...parsed,
        user: { ...cloneDeep(DEFAULT_STATE.user), ...(parsed.user || {}) },
        stories: { ...cloneDeep(DEFAULT_STATE.stories), ...(parsed.stories || {}) }
      };
    } catch (e) {
      return cloneDeep(DEFAULT_STATE);
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors in private browsing
    }
  }

  function getAllArticles(state) {
    const custom = (state.customArticles || []).map((a) => ({ ...a }));
    const base = cloneDeep(DEFAULT_ARTICLES);
    return [...custom, ...base];
  }

  function formatCompactNumber(num) {
    if (num >= 1000) {
      const k = num / 1000;
      return (Number.isInteger(k) ? k.toFixed(0) : k.toFixed(1).replace(/\.0$/, '')) + 'K';
    }
    return String(num);
  }

  global.MediumStore = {
    STORAGE_KEY,
    DEFAULT_ARTICLES,
    STAFF_PICKS,
    RECOMMENDED_TOPICS,
    SUGGESTED_WRITERS,
    DEFAULT_NOTIFICATIONS,
    loadState,
    saveState,
    getAllArticles,
    formatCompactNumber,
    resetState: function () {
      const fresh = cloneDeep(DEFAULT_STATE);
      saveState(fresh);
      return fresh;
    }
  };
})(window);
