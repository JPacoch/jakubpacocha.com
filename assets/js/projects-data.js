(() => {
  'use strict';

  /**
   * Single source of truth for all portfolio projects.
   *
   * - `featured: true`  -> shown in the curated Projects section on `/` AND on `/projects`.
   * - `featured: false` -> shown on `/projects` only (archive, experiments, GitHub-only repos).
   * - `url`             -> primary destination (live site URL or GitHub repository URL).
   * - `repoUrl`         -> optional secondary GitHub source URL when `url` is a live deployment.
   * - `details`         -> optional extended description displayed on `/projects`.
   * - `icon`            -> one of: "cabinet", "wideawake", "happyEdge", "owewho", "quotes",
   *                        "gallery", "ostrzolka", "repo", "code" (defaults to "repo" for GitHub URLs).
   *
   * Example GitHub-only entry:
   * {
   *   id: "08",
   *   icon: "repo",
   *   title: "Project Name",
   *   desc: "Short one-line description",
   *   type: "Python",
   *   url: "https://github.com/JPacoch/repo-name",
   *   category: "Engineering",
   *   featured: false
   * }
   */
  const PROJECTS_DATA = [
    {
      id: "01",
      icon: "cabinet",
      title: "From the Cabinet",
      desc: "Philosophical & theological essay archive",
      type: "Publication",
      url: "https://fromthecabinet.com/",
      category: "Publishing",
      featured: true
    },
    {
      id: "02",
      icon: "wideawake",
      title: "WideAwake",
      desc: "Zero-dependency Windows keep-awake utility",
      type: "C# / .NET",
      url: "https://wideawake.jakubpacocha.com/",
      category: "Engineering",
      featured: true
    },
    {
      id: "03",
      icon: "happyEdge",
      title: "Happy-Edge Disproof",
      desc: "Lean 4 disproof of parallel-flip edge conjecture",
      details:
        "Disproof of Conjecture 3 of da Fonseca, Feschet and Gerard (SoCG 2026) in general position with a Lean 4 kernel-certified 14-point witness and an infinite Ω(n)-gap Half-Zipper family.",
      type: "Lean 4",
      url: "https://happy-edge.jakubpacocha.com/",
      repoUrl: "https://github.com/JPacoch/parallel-flip-happy-edge",
      category: "Engineering",
      featured: true
    },
    {
      id: "04",
      icon: "owewho",
      title: "OweWho",
      desc: "Group expense & travel debt settlement",
      type: "Web app",
      url: "https://owewho.jakubpacocha.com/",
      category: "Engineering",
      featured: true
    },
    {
      id: "05",
      icon: "quotes",
      title: "Cabinet Quotes",
      desc: "Curated quotes storage",
      type: "Reader",
      url: "https://quotes.fromthecabinet.com/",
      category: "Publishing",
      featured: true
    },
    {
      id: "06",
      icon: "gallery",
      title: "Gallery",
      desc: "Gallery of private photographs",
      type: "Photography",
      url: "https://gallery.jakubpacocha.com/",
      category: "Civic",
      featured: true
    },
    {
      id: "07",
      icon: "ostrzolka",
      title: "Ostrzółka",
      desc: "Municipal heritage database for NGOs",
      details:
        "Collaborative municipal heritage database and civic documentation built with local NGOs in Bydgoszcz.",
      type: "Civic data",
      url: "https://ostrzolka.vercel.app/",
      category: "Civic",
      featured: false
    }
  ];

  const FEATURED_PROJECTS = PROJECTS_DATA.filter((project) => project.featured);

  const PROJECT_CATEGORIES = ["All", "Engineering", "Publishing", "Civic"];

  function isGitHubUrl(url) {
    return typeof url === 'string' && /^https?:\/\/(?:www\.)?github\.com\//i.test(url);
  }

  function formatProjectHost(url) {
    if (typeof url !== 'string') return '';
    try {
      const parsed = new URL(url);
      const host = parsed.hostname.replace(/^www\./i, '');
      if (host.toLowerCase() === 'github.com') {
        const cleanPath = parsed.pathname.replace(/\/+$/, '');
        return `${host}${cleanPath}`;
      }
      return host;
    } catch (_) {
      return url.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
    }
  }

  window.PortfolioProjects = {
    PROJECTS_DATA,
    FEATURED_PROJECTS,
    PROJECT_CATEGORIES,
    isGitHubUrl,
    formatProjectHost
  };
})();
