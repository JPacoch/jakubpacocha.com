(() => {
  'use strict';

  /**
   * Single source of truth for all portfolio projects.
   *
   * - `featured: true`  -> shown in the curated Projects section on `/` AND on `/projects`.
   * - `featured: false` -> shown on `/projects` only (archive, experiments, GitHub-only repos).
   * - `url`             -> primary destination (live site URL or GitHub repository URL).
   * - `repoUrl`         -> optional secondary GitHub source URL when `url` is a live deployment.
   * - `extraLinks`      -> optional array of `{ label, url }` secondary links (e.g. skills.sh).
   * - `details`         -> optional extended description displayed on `/projects`.
   * - `icon`            -> one of: "cabinet", "map", "snippet", "wideawake", "quotes", "gallery",
   *                        "happyEdge", "disk", "owewho", "palette", "sparkles", "document",
   *                        "manuscript", "ostrzolka", "repo", "code".
   */
  const PROJECTS_DATA = [
    {
      id: "01",
      icon: "cabinet",
      title: "From the Cabinet",
      desc: "Philosophical & theological essay archive",
      type: "Publication",
      url: "https://fromthecabinet.com/",
      repoUrl: "https://github.com/JPacoch/cabinet",
      category: "Publishing",
      featured: true
    },
    {
      id: "02",
      icon: "map",
      title: "wkwadrans",
      desc: "15-minute city accessibility toolkit",
      details:
        "Interactive web maps, a Rust routing core and a Python GIS library for 15-minute city accessibility analysis.",
      type: "Rust / Python",
      url: "https://wkwadrans.jakubpacocha.com/",
      repoUrl: "https://github.com/JPacoch/wkwadrans",
      category: "Civic",
      featured: true
    },
    {
      id: "03",
      icon: "snippet",
      title: "Snippetary",
      desc: "Fast, local-first code snippet & secrets manager",
      type: "Dev tool",
      url: "https://snippetary.jakubpacocha.com/",
      repoUrl: "https://github.com/JPacoch/snippetary",
      category: "Engineering",
      featured: true
    },
    {
      id: "04",
      icon: "wideawake",
      title: "WideAwake",
      desc: "Zero-dependency Windows keep-awake utility",
      details:
        "Lightweight Windows app that prevents your computer from sleeping, locking or turning off the screen. Inspired by Caffeine.",
      type: "C# / .NET",
      url: "https://wideawake.jakubpacocha.com/",
      repoUrl: "https://github.com/JPacoch/WideAwake",
      category: "Engineering",
      featured: true
    },
    {
      id: "05",
      icon: "quotes",
      title: "Cabinet Quotes",
      desc: "Curated quotes storage",
      details: "Quote for the week; companion subpage for From the Cabinet.",
      type: "Reader",
      url: "https://quotes.fromthecabinet.com/",
      category: "Publishing",
      featured: true
    },
    {
      id: "06",
      icon: "gallery",
      title: "Gallery",
      desc: "Photography portfolio with WebGL shaders & GSAP",
      details:
        "A photography portfolio with WebGL shader effects, GSAP animations and Cloudinary integration.",
      type: "Photography",
      url: "https://gallery.jakubpacocha.com/",
      category: "Civic",
      featured: true
    },
    {
      id: "07",
      icon: "happyEdge",
      title: "Happy-Edge Disproof",
      desc: "Lean 4 disproof of parallel-flip edge conjecture",
      details:
        "Disproof of the Parallel-Flip Happy Edge Conjecture for Planar Triangulations (SoCG 2026) with a Lean 4 kernel-certified 14-point witness and an infinite Ω(n)-gap Half-Zipper family.",
      type: "Lean 4",
      url: "https://happy-edge.jakubpacocha.com/",
      repoUrl: "https://github.com/JPacoch/parallel-flip-happy-edge",
      category: "Engineering",
      featured: false
    },
    {
      id: "08",
      icon: "disk",
      title: "djanitor",
      desc: "Fast, desktop-oriented disk space analyser",
      type: "Desktop",
      url: "https://djanitor.jakubpacocha.com/",
      repoUrl: "https://github.com/JPacoch/djanitor",
      category: "Engineering",
      featured: false
    },
    {
      id: "09",
      icon: "owewho",
      title: "OweWho",
      desc: "Never miss a bill when travelling with friends",
      details: "Group expense tracking and travel debt settlement web app.",
      type: "Web app",
      url: "https://owewho.jakubpacocha.com/",
      category: "Engineering",
      featured: false
    },
    {
      id: "10",
      icon: "palette",
      title: "design-skills",
      desc: "Portable Agent Skills for UI color systems & web typography",
      details:
        "Portable Agent Skills (SKILL.md) for UI and product design craft, covering color systems and web typography across Antigravity, Claude Code, Codex, Cursor, GitHub Copilot, Kiro and other compatible agents.",
      type: "Agent Skills",
      url: "https://github.com/JPacoch/design-skills",
      extraLinksLabel: "skills.sh",
      extraLinks: [
        {
          label: "typography-principles",
          url: "https://www.skills.sh/jpacoch/design-skills/typography-principles"
        },
        {
          label: "color-design",
          url: "https://www.skills.sh/jpacoch/design-skills/color-design"
        }
      ],
      category: "Engineering",
      featured: false
    },
    {
      id: "11",
      icon: "sparkles",
      title: "unbotify",
      desc: "Portable Agent Skills for removing AI tells & code slop",
      details:
        "Portable Agent Skills (SKILL.md) for removing AI writing tells, cleaning up code slop and auditing repositories for accumulated bloat across Antigravity, Claude Code, Codex, Cursor, GitHub Copilot, Kiro and other compatible agents.",
      type: "Agent Skills",
      url: "https://github.com/JPacoch/unbotify",
      extraLinksLabel: "skills.sh",
      extraLinks: [
        {
          label: "unbotify-code",
          url: "https://www.skills.sh/jpacoch/unbotify/unbotify-code"
        },
        {
          label: "unbotify-codebase",
          url: "https://www.skills.sh/jpacoch/unbotify/unbotify-codebase"
        },
        {
          label: "unbotify-writing",
          url: "https://www.skills.sh/jpacoch/unbotify/unbotify-writing"
        }
      ],
      category: "Engineering",
      featured: false
    },
    {
      id: "12",
      icon: "document",
      title: "pdf-to-md",
      desc: "Local PDF-to-Markdown pipeline for academic papers",
      details:
        "Built on Docling and PyMuPDF. Extracts structured Markdown, JSON blocks, LaTeX equations, tables, code blocks, images and validation reports locally without calling external APIs.",
      type: "Python / Docling",
      url: "https://github.com/JPacoch/pdf-to-md",
      category: "Engineering",
      featured: false
    },
    {
      id: "13",
      icon: "manuscript",
      title: "academic_papex",
      desc: "Modular Markdown-to-LaTeX academic paper template",
      details:
        "Built on Quarto, TinyTeX and LaTeX. Write prose, math and figure/citation tags in chapters/*.qmd and compile a publication PDF alongside a standalone .tex source and arXiv bundle.",
      type: "Quarto / LaTeX",
      url: "https://github.com/JPacoch/academic_papex",
      category: "Publishing",
      featured: false
    },
    {
      id: "14",
      icon: "ostrzolka",
      title: "Ostrzółka",
      desc: "Municipal heritage database for NGOs",
      details:
        "Collaborative municipal heritage database and civic documentation built with local NGOs in Bydgoszcz.",
      type: "Civic data",
      url: "https://ostrzolka.vercel.app/",
      repoUrl: "https://github.com/ostrzolka",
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
