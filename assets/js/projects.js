(() => {
  'use strict';

  const { useState, useEffect, useRef, useMemo, useCallback } = React;

  const MotionLib = window.Motion || {};
  const motion = MotionLib.motion;
  const AnimatePresence = MotionLib.AnimatePresence;

  const { useReducedMotionSafe, useMachine } = window.PortfolioCore;

  const {
    ArrowUpRightIcon,
    ArrowLeftIcon,
    SunIcon,
    MoonIcon,
    SpeakerIcon,
    SpeakerMutedIcon,
    GithubIcon,
    ProjectIcon,
    IconSwap,
    PortfolioShell
  } = window.PortfolioUI;

  const {
    PROJECTS_DATA,
    PROJECT_CATEGORIES,
    isGitHubUrl,
    formatProjectHost
  } = window.PortfolioProjects;

  const PROJECTS_ARCHIVE_MACHINE = {
    id: "projectsArchive",
    initial: "idle",
    context: () => ({ category: "All", hoveredProjectId: null }),
    on: {
      SELECT_CATEGORY: (ctx, event) => {
        const nextCat = PROJECT_CATEGORIES.includes(event.category) ? event.category : "All";
        if (nextCat === ctx.category) return null;
        return { target: "transitioning", context: { ...ctx, category: nextCat } };
      },
      INSPECT_PROJECT: (ctx, event) => ({ context: { ...ctx, hoveredProjectId: event.id || null } }),
      LEAVE_PROJECT: (ctx) => ({ context: { ...ctx, hoveredProjectId: null } })
    },
    states: {
      idle: {},
      transitioning: { on: { TRANSITION_COMPLETE: "idle" } }
    }
  };

  const ProjectsArchive = ({ theme, onToggleTheme, hapticsMuted, onToggleHaptics, enterItem }) => {
    const [archiveState, send] = useMachine(PROJECTS_ARCHIVE_MACHINE);
    const reduce = useReducedMotionSafe();
    const { category: activeCategory, hoveredProjectId } = archiveState.context;
    const tabRefs = useRef([]);

    const categoryCounts = useMemo(() => {
      const counts = { All: PROJECTS_DATA.length };
      for (const cat of PROJECT_CATEGORIES) {
        if (cat === "All") continue;
        counts[cat] = PROJECTS_DATA.filter((p) => p.category === cat).length;
      }
      return counts;
    }, []);

    const filteredProjects = useMemo(() => {
      if (activeCategory === "All") return PROJECTS_DATA;
      return PROJECTS_DATA.filter((p) => p.category === activeCategory);
    }, [activeCategory]);

    const completeTransition = useCallback(() => {
      send("TRANSITION_COMPLETE");
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }, [send]);

    useEffect(() => {
      if (archiveState.value !== "transitioning") return;
      const timer = setTimeout(completeTransition, 240);
      return () => clearTimeout(timer);
    }, [archiveState.value, activeCategory, completeTransition]);

    const handleTabKeyDown = (e, idx) => {
      let nextIdx = null;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % PROJECT_CATEGORIES.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + PROJECT_CATEGORIES.length) % PROJECT_CATEGORIES.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = PROJECT_CATEGORIES.length - 1;
      if (nextIdx === null) return;
      e.preventDefault();
      send({ type: "SELECT_CATEGORY", category: PROJECT_CATEGORIES[nextIdx] });
      if (tabRefs.current[nextIdx]) tabRefs.current[nextIdx].focus();
    };

    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: reduce ? 0 : 0.08 } } }}
        data-machine="projectsArchive"
        data-state={archiveState.value}
        data-category={activeCategory}
        data-visible-count={filteredProjects.length}
        data-hovered-project={hoveredProjectId || undefined}
        className="max-w-[768px] mx-auto px-5 sm:px-8 safe-top pb-24 sm:pb-28 space-y-12 sm:space-y-16"
      >
        {/* Top Utility Navigation & Page Header */}
        <motion.div variants={enterItem}>
          <nav
            aria-label="Projects Navigation"
            className="flex items-center justify-between gap-3 pb-3.5 sm:pb-0 border-b border-hairline sm:border-0 mb-7 sm:mb-12"
          >
            <a
              href="/"
              className="back-link tap-press hover-surface -ms-2.5 px-2.5 min-h-[40px] rounded-lg inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-ink-muted"
            >
              <ArrowLeftIcon className="back-arrow w-3.5 h-3.5 transition-transform duration-150 ease-out" />
              <span>Portfolio</span>
            </a>

            <div className="flex items-center gap-1 -me-1.5">
              <a
                href="/cv"
                className="tap-press hover-surface px-2.5 min-h-[40px] rounded-lg inline-flex items-center gap-1 text-[0.9375rem] font-medium text-ink-muted"
              >
                <span>CV</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>

              <span aria-hidden="true" className="hidden sm:inline-block w-px h-4 bg-hairline mx-0.5" />

              <button
                type="button"
                onClick={onToggleHaptics}
                aria-label={hapticsMuted ? "Unmute click feedback" : "Mute click feedback"}
                aria-pressed={hapticsMuted}
                title={hapticsMuted ? "Unmute feedback" : "Mute feedback"}
                className={`tap-press hover-surface w-[40px] h-[40px] rounded-lg inline-flex items-center justify-center ${
                  hapticsMuted ? "text-ink-muted opacity-55" : "text-ink-muted"
                }`}
              >
                <IconSwap activeKey={hapticsMuted ? "muted" : "on"}>
                  {hapticsMuted ? <SpeakerMutedIcon /> : <SpeakerIcon />}
                </IconSwap>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                aria-pressed={theme === "dark"}
                title={theme === "dark" ? "Light mode" : "Dark mode"}
                className="tap-press hover-surface w-[40px] h-[40px] rounded-lg inline-flex items-center justify-center text-ink-muted"
              >
                <IconSwap activeKey={theme}>
                  {theme === "dark" ? <SunIcon /> : <MoonIcon />}
                </IconSwap>
              </button>
            </div>
          </nav>

          <header className="space-y-4">
            <div>
              <h1 className="text-[1.625rem] sm:text-[1.5rem] font-semibold text-ink tracking-[-0.025em] sm:tracking-[-0.02em] leading-[1.2] sm:leading-[1.3]">
                Projects
              </h1>
              <p className="mt-1 sm:mt-0.5 text-[1.0625rem] sm:text-[1.125rem] font-medium text-ink-subtitle leading-[1.45] tabular-nums">
                Full Index / {PROJECTS_DATA.length} {PROJECTS_DATA.length === 1 ? "project" : "projects"}
              </p>
            </div>

            <p className="text-[1.0625rem] sm:text-[1.125rem] text-ink-secondary leading-[1.7] text-pretty max-w-[60ch]">
              The complete catalog of web applications, research artifacts, civic data tools, agent skills and open-source repositories, including work outside the homepage highlights.
            </p>
          </header>
        </motion.div>

        {/* Filterable Project Catalog */}
        <motion.section variants={enterItem} aria-labelledby="all-projects-heading" className="tracking-normal">
          <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 mb-4 border-b border-hairline">
            <h2
              id="all-projects-heading"
              className="text-base sm:text-[1.0625rem] font-semibold text-ink tracking-normal"
            >
              Index
            </h2>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-5"
            >
              {PROJECT_CATEGORIES.map((cat, idx) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    ref={(el) => { tabRefs.current[idx] = el; }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="projects-archive-tabpanel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => send({ type: "SELECT_CATEGORY", category: cat })}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`relative pt-1 pb-1.5 text-[0.9375rem] font-medium tracking-[0.005em] transition-colors duration-150 ease-out inline-flex items-baseline gap-1.5 ${
                      isSelected ? "text-ink" : "text-ink-muted hover-ink"
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="text-[0.8125rem] text-ink-muted/75 tabular-nums font-normal">
                      {categoryCounts[cat] || 0}
                    </span>
                    {isSelected && (
                      <motion.span
                        layoutId="projectsArchiveFilterLine"
                        transition={reduce ? { duration: 0.1 } : { type: "spring", duration: 0.3, bounce: 0 }}
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-ink rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="projects-archive-tabpanel"
            role="tabpanel"
            aria-label={`${activeCategory} projects`}
            className="-mx-3.5 sm:-mx-4"
          >
            <AnimatePresence initial={false} mode="wait" onExitComplete={completeTransition}>
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.12, ease: "easeOut" } }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                className="focus-list flex flex-col gap-1.5 sm:gap-2"
              >
                {filteredProjects.map((proj, idx) => {
                  const isRepoOnly = isGitHubUrl(proj.url);
                  const iconType = proj.icon || (isRepoOnly ? "repo" : "code");
                  const hostLabel = formatProjectHost(proj.url);

                  return (
                    <motion.article
                      key={proj.id}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: reduce ? 0 : idx * 0.03,
                        ease: [0.2, 0, 0, 1]
                      }}
                      onMouseEnter={() => send({ type: "INSPECT_PROJECT", id: proj.id })}
                      onMouseLeave={() => send("LEAVE_PROJECT")}
                      className="focus-list-item rounded-xl transition-[opacity,background-color] duration-150 ease-out"
                    >
                      <div className="flex items-start justify-between gap-3 sm:gap-5 px-3.5 sm:px-4 py-4 sm:py-5">
                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onFocus={() => send({ type: "INSPECT_PROJECT", id: proj.id })}
                          onBlur={() => send("LEAVE_PROJECT")}
                          className="tap-press flex items-start gap-4 sm:gap-5 min-w-0 flex-1 group"
                        >
                          <span className="icon-tile shrink-0 w-11 h-11 rounded-[11px] inline-flex items-center justify-center mt-0.5">
                            <ProjectIcon type={iconType} />
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                              <h3 className="text-[1.0625rem] sm:text-[1.125rem] font-semibold text-ink leading-[1.35] tracking-normal">
                                {proj.title}
                              </h3>
                              {isRepoOnly && (
                                <span className="inline-flex items-center gap-1 h-[22px] px-2 rounded-full bg-surface border border-hairline text-[0.75rem] font-medium text-ink-muted">
                                  <GithubIcon className="w-3 h-3" />
                                  <span>Repo</span>
                                </span>
                              )}
                            </div>

                            <p className="mt-1 text-base text-ink-secondary leading-[1.5] text-pretty">
                              {proj.desc}
                            </p>

                            {proj.details && (
                              <p className="mt-1.5 text-[0.9375rem] text-ink-muted leading-[1.55] text-pretty max-w-[54ch]">
                                {proj.details}
                              </p>
                            )}

                            <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] text-ink-muted">
                              <span className="truncate max-w-full">{hostLabel}</span>
                              <span aria-hidden="true" className="opacity-45">/</span>
                              <span>{proj.type}</span>
                              <span aria-hidden="true" className="opacity-45 sm:hidden">/</span>
                              <span className="sm:hidden">{proj.category}</span>
                            </div>
                          </div>
                        </a>

                        <div className="flex items-center gap-1.5 shrink-0 pt-1">
                          {proj.repoUrl && !isRepoOnly && (
                            <a
                              href={proj.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${proj.title} source code on GitHub`}
                              title="Source on GitHub"
                              onFocus={() => send({ type: "INSPECT_PROJECT", id: proj.id })}
                              onBlur={() => send("LEAVE_PROJECT")}
                              className="tap-press hover-surface h-9 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-ink-muted border border-hairline"
                            >
                              <GithubIcon className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">Source</span>
                            </a>
                          )}

                          <a
                            href={proj.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${proj.title}`}
                            tabIndex={-1}
                            className="tap-press w-9 h-9 rounded-lg inline-flex items-center justify-center text-ink-muted"
                          >
                            <ArrowUpRightIcon className="row-arrow w-4 h-4 text-ink-muted opacity-65 sm:opacity-45 transition-[opacity,transform] duration-150 ease-out" />
                          </a>
                        </div>
                      </div>

                      {Array.isArray(proj.extraLinks) && proj.extraLinks.length > 0 && (
                        <div className="px-3.5 sm:px-4 pb-4 -mt-1.5 ps-[74px] sm:ps-[80px] flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[0.8125rem] text-ink-muted">
                          {proj.extraLinksLabel && (
                            <span className="text-ink-muted/80">{proj.extraLinksLabel}:</span>
                          )}
                          {proj.extraLinks.map((extra, extraIdx) => (
                            <React.Fragment key={extra.url}>
                              {extraIdx > 0 && <span aria-hidden="true" className="opacity-40">/</span>}
                              <a
                                href={extra.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onFocus={() => send({ type: "INSPECT_PROJECT", id: proj.id })}
                                onBlur={() => send("LEAVE_PROJECT")}
                                className="muted-link inline-flex items-center gap-0.5 text-[0.8125rem]"
                              >
                                <span>{extra.label}</span>
                              </a>
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                    </motion.article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.section>

        {/* Quiet GitHub Note */}
        <motion.section variants={enterItem} className="pt-4 border-t border-hairline">
          <p className="text-[0.9375rem] text-ink-muted leading-[1.65]">
            More experiments, utilities and open-source work live on{" "}
            <a
              href="https://github.com/JPacoch"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal-link"
            >
              <span className="inline-link">GitHub</span>
              <span className="reveal-slot" aria-hidden="true">
                <ArrowUpRightIcon tight className="reveal-glyph w-[0.5em] h-[0.5em]" strokeWidth={1.9} />
              </span>
            </a>
            .
          </p>
        </motion.section>
      </motion.div>
    );
  };

  const App = () => (
    <PortfolioShell
      footerHeadingLead="Let's build"
      footerHeadingAccent="together."
      footerSubtitle="Open to engineering collaborations, AI infrastructure challenges and thoughtful dialogue."
      renderContent={({ theme, onToggleTheme, hapticsMuted, onToggleHaptics, enterItem }) => (
        <ProjectsArchive
          theme={theme}
          onToggleTheme={onToggleTheme}
          hapticsMuted={hapticsMuted}
          onToggleHaptics={onToggleHaptics}
          enterItem={enterItem}
        />
      )}
    />
  );

  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(<App />);
})();
