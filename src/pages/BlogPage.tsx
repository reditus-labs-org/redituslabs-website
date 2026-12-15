import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { BLOG_ARTICLES } from '../data/blogData';
import {
  animateDrawerState,
  animateFilePullOut,
  animateFilePutBack,
  initBlogCabinetMotion,
  type BlogMotionHandles,
} from '../lib/blogMotion';
import type { BlogArticle } from '../types/content';

interface BlogPageProps {
  articleSlug?: string;
}

type TabColumn = 'left' | 'center' | 'right';

type CabinetRow =
  | {
      kind: 'divider';
      id: string;
      letter: string;
      count: string;
      category: BlogArticle['category'];
      column: TabColumn;
    }
  | {
      kind: 'article';
      id: string;
      article: BlogArticle;
      column: TabColumn;
    };

const CATEGORY_ORDER: Array<{
  category: BlogArticle['category'];
  letter: string;
  dividerColumn: TabColumn;
  itemColumns: TabColumn[];
}> = [
  {
    category: 'Intelligent Systems',
    letter: 'I',
    dividerColumn: 'left',
    itemColumns: ['center', 'right', 'left'],
  },
  {
    category: 'Product & SaaS',
    letter: 'P',
    dividerColumn: 'center',
    itemColumns: ['right', 'left', 'center'],
  },
  {
    category: 'Engineering',
    letter: 'E',
    dividerColumn: 'right',
    itemColumns: ['left', 'center', 'right', 'center'],
  },
  {
    category: 'Design Systems',
    letter: 'D',
    dividerColumn: 'left',
    itemColumns: ['right', 'center'],
  },
];

const TAB_SHAPES: Record<
  TabColumn,
  {
    fullPath: string;
    earPath: string;
  }
> = {
  left: {
    fullPath: 'M 16 26 L 62 26 L 86 2 L 338 2 L 362 26 L 984 26 L 998 98 L 2 98 Z',
    earPath: 'M 62 26 L 86 2 L 338 2 L 362 26 Z',
  },
  center: {
    fullPath: 'M 16 26 L 348 26 L 372 2 L 628 2 L 652 26 L 984 26 L 998 98 L 2 98 Z',
    earPath: 'M 348 26 L 372 2 L 628 2 L 652 26 Z',
  },
  right: {
    fullPath: 'M 16 26 L 638 26 L 662 2 L 914 2 L 938 26 L 984 26 L 998 98 L 2 98 Z',
    earPath: 'M 638 26 L 662 2 L 914 2 L 938 26 Z',
  },
};

export function BlogPage({ articleSlug }: BlogPageProps) {
  const pageRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const trayRef = useRef<HTMLButtonElement>(null);
  const readerRef = useRef<HTMLElement>(null);
  const sheetBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const motionRef = useRef<BlogMotionHandles | null>(null);
  const isAnimatingRef = useRef(false);

  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(Boolean(articleSlug));
  const [selectedSlug, setSelectedSlug] = useState<string | null>(articleSlug ?? null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<BlogArticle['category'] | 'All'>('All');

  // Build the ordered archival rows mirroring the reference filing drawer geometry
  const cabinetRows = useMemo<CabinetRow[]>(() => {
    const rows: CabinetRow[] = [];
    for (const group of CATEGORY_ORDER) {
      const items = BLOG_ARTICLES.filter((a) => a.category === group.category);
      if (items.length === 0) continue;

      rows.push({
        kind: 'divider',
        id: `divider-${group.letter}`,
        letter: group.letter,
        count: String(items.length).padStart(3, '0'),
        category: group.category,
        column: group.dividerColumn,
      });

      items.forEach((article, idx) => {
        const col = group.itemColumns[idx % group.itemColumns.length];
        rows.push({
          kind: 'article',
          id: `file-${article.slug}`,
          article,
          column: col,
        });
      });
    }
    return rows;
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingSlugs = useMemo(() => {
    return new Set(
      BLOG_ARTICLES.filter((article) => {
        const matchesCat = activeCategory === 'All' || article.category === activeCategory;
        if (!matchesCat) return false;
        if (!normalizedQuery) return true;
        return (
          article.title.toLowerCase().includes(normalizedQuery) ||
          (article.tabLabel ?? '').toLowerCase().includes(normalizedQuery) ||
          (article.fileNumber ?? '').toLowerCase().includes(normalizedQuery) ||
          article.category.toLowerCase().includes(normalizedQuery) ||
          article.excerpt.toLowerCase().includes(normalizedQuery)
        );
      }).map((a) => a.slug),
    );
  }, [activeCategory, normalizedQuery]);

  const selectedArticle = useMemo(
    () => (selectedSlug ? BLOG_ARTICLES.find((a) => a.slug === selectedSlug) ?? null : null),
    [selectedSlug],
  );

  // Determine which blog heading is featured in the top HUD bar
  const topPreviewArticle = useMemo<BlogArticle | null>(() => {
    if (normalizedQuery) {
      if (hoveredSlug && matchingSlugs.has(hoveredSlug)) {
        return BLOG_ARTICLES.find((a) => a.slug === hoveredSlug) ?? null;
      }
      return BLOG_ARTICLES.find((a) => matchingSlugs.has(a.slug)) ?? null;
    }
    if (hoveredSlug) {
      return BLOG_ARTICLES.find((a) => a.slug === hoveredSlug) ?? null;
    }
    if (selectedArticle) return selectedArticle;
    if (activeCategory !== 'All') {
      return BLOG_ARTICLES.find((a) => matchingSlugs.has(a.slug)) ?? null;
    }
    if (isDrawerOpen) {
      return BLOG_ARTICLES[0] ?? null;
    }
    return null;
  }, [hoveredSlug, selectedArticle, normalizedQuery, activeCategory, matchingSlugs, isDrawerOpen]);

  // Initialize Lenis + initial entrance animation
  useEffect(() => {
    const handles = initBlogCabinetMotion(pageRef.current);
    motionRef.current = handles;
    return () => {
      handles.destroy();
      motionRef.current = null;
    };
  }, []);

  // Sync URL deep-link changes (e.g., browser back/forward)
  useEffect(() => {
    if (articleSlug && articleSlug !== selectedSlug) {
      const exists = BLOG_ARTICLES.some((a) => a.slug === articleSlug);
      if (exists) {
        setIsDrawerOpen(true);
        setSelectedSlug(articleSlug);
      }
    } else if (!articleSlug && selectedSlug) {
      setSelectedSlug(null);
    }
  }, [articleSlug]);

  // Animate article sheet pull-out once selectedArticle mounts
  useEffect(() => {
    if (!selectedSlug) {
      motionRef.current?.lenis?.start();
      return;
    }
    motionRef.current?.lenis?.stop();

    const raf = window.requestAnimationFrame(() => {
      animateFilePullOut(
        sheetBtnRefs.current[selectedSlug] ?? null,
        readerRef.current,
        frameRef.current,
      );
    });

    return () => window.cancelAnimationFrame(raf);
  }, [selectedSlug]);

  const toggleDrawer = useCallback(() => {
    setIsDrawerOpen((prev) => {
      const next = !prev;
      window.requestAnimationFrame(() => {
        animateDrawerState(stackRef.current, trayRef.current, next);
      });
      return next;
    });
  }, []);

  const handleOpenArticle = useCallback(
    (slug: string) => {
      if (isAnimatingRef.current) return;
      if (!isDrawerOpen) {
        setIsDrawerOpen(true);
        window.requestAnimationFrame(() => {
          animateDrawerState(stackRef.current, trayRef.current, true);
        });
      }
      setSelectedSlug(slug);
      setHoveredSlug(slug);
      if (typeof window !== 'undefined') {
        window.history.replaceState(null, '', `#/blog/${slug}`);
      }
    },
    [isDrawerOpen],
  );

  const handlePutFileBack = useCallback(() => {
    if (!selectedSlug || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    const currentBtn = sheetBtnRefs.current[selectedSlug] ?? null;

    animateFilePutBack(currentBtn, readerRef.current, frameRef.current, () => {
      isAnimatingRef.current = false;
      setSelectedSlug(null);
      if (typeof window !== 'undefined') {
        window.history.replaceState(null, '', '#/blog');
      }
    });
  }, [selectedSlug]);

  const handleDividerClick = useCallback(
    (category: BlogArticle['category']) => {
      if (!isDrawerOpen) {
        setIsDrawerOpen(true);
        window.requestAnimationFrame(() => {
          animateDrawerState(stackRef.current, trayRef.current, true);
        });
      }
      setActiveCategory((prev) => (prev === category ? 'All' : category));
      const firstInCategory = BLOG_ARTICLES.find((a) => a.category === category);
      if (firstInCategory) setHoveredSlug(firstInCategory.slug);
    },
    [isDrawerOpen],
  );

  // Close extracted blog sheet on Escape
  useEffect(() => {
    if (!selectedSlug) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handlePutFileBack();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedSlug, handlePutFileBack]);

  const currentIdx = selectedArticle
    ? BLOG_ARTICLES.findIndex((a) => a.slug === selectedArticle.slug)
    : -1;
  const prevArticle = currentIdx > 0 ? BLOG_ARTICLES[currentIdx - 1] : null;
  const nextArticle =
    currentIdx >= 0 && currentIdx < BLOG_ARTICLES.length - 1 ? BLOG_ARTICLES[currentIdx + 1] : null;

  const isFiltering = Boolean(normalizedQuery || activeCategory !== 'All');

  return (
    <div className="blog-cabinet-wrapper">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="blog-cabinet-header">
        <Header activeRoute="#/blog" />
      </div>

      <main id="main" ref={pageRef} className="blog-cabinet-page">
        <section className="blog-cabinet-shell" aria-label="Reditus Labs blog filing drawer">
          {/* Top Heading Readout & Plain-Text Search HUD */}
          <div className="cabinet-hud">
            <div
              className="cabinet-heading-readout"
              data-active={topPreviewArticle ? 'true' : 'false'}
              aria-live="polite"
            >
              <span className="cabinet-heading-meta">
                {topPreviewArticle
                  ? `FILE #${topPreviewArticle.fileNumber ?? '01'} · ${topPreviewArticle.category}`
                  : `ARCHIVE · ${String(BLOG_ARTICLES.length).padStart(3, '0')} FILES`}
              </span>
              <span className="cabinet-heading-title">
                {topPreviewArticle
                  ? topPreviewArticle.title
                  : isDrawerOpen
                    ? 'Select a file tab or search by title'
                    : 'Touch folder drawer to open'}
              </span>
              <button
                type="button"
                className="cabinet-hud-action"
                onClick={toggleDrawer}
                aria-expanded={isDrawerOpen}
              >
                {isDrawerOpen ? 'Close folder' : 'Open folder'}
              </button>
            </div>

            <div className="cabinet-controls" data-open={isDrawerOpen ? 'true' : 'false'}>
              <div className="cabinet-controls-inner">
                <div className="cabinet-search-wrap">
                  <input
                    type="search"
                    className="cabinet-search-input"
                    aria-label="Search blog files"
                    placeholder="Search blog titles, topics, or file numbers..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (!isDrawerOpen) setIsDrawerOpen(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && topPreviewArticle) {
                        e.preventDefault();
                        handleOpenArticle(topPreviewArticle.slug);
                      }
                    }}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="cabinet-hud-action"
                      onClick={() => setSearchQuery('')}
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="cabinet-filter-pills" role="group" aria-label="Filter by folder divider">
                  <button
                    type="button"
                    className="cabinet-filter-btn"
                    aria-pressed={activeCategory === 'All'}
                    onClick={() => setActiveCategory('All')}
                  >
                    All
                  </button>
                  {CATEGORY_ORDER.map((group) => (
                    <button
                      key={group.letter}
                      type="button"
                      className="cabinet-filter-btn"
                      aria-pressed={activeCategory === group.category}
                      onClick={() => handleDividerClick(group.category)}
                    >
                      {group.letter} · {group.category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {isFiltering && matchingSlugs.size === 0 && (
            <p className="cabinet-empty-note" role="status">
              No matching blog file in this folder. Clear search to view all {BLOG_ARTICLES.length} files.
            </p>
          )}

          {/* Tapered Architectural Filing Cabinet Stack + Bottom Tray */}
          <div
            ref={frameRef}
            className="cabinet-frame"
            data-drawer-open={isDrawerOpen ? 'true' : 'false'}
          >
            <div
              ref={stackRef}
              className="cabinet-stack"
              style={{ '--row-count': cabinetRows.length } as React.CSSProperties}
              onMouseLeave={() => setHoveredSlug(null)}
            >
              {cabinetRows.map((row, index) => {
                const shape = TAB_SHAPES[row.column];
                const isMatched = !isFiltering || (
                  row.kind === 'divider'
                    ? activeCategory === row.category
                    : matchingSlugs.has(row.article.slug)
                );
                const isHighlighted =
                  row.kind === 'article' &&
                  (hoveredSlug === row.article.slug ||
                    (isFiltering &&
                      matchingSlugs.has(row.article.slug) &&
                      topPreviewArticle?.slug === row.article.slug));
                const isSelected = row.kind === 'article' && selectedSlug === row.article.slug;

                return (
                  <div
                    key={row.id}
                    className="cabinet-row"
                    data-kind={row.kind}
                    data-dimmed={isFiltering && !isMatched ? 'true' : 'false'}
                    data-highlighted={isHighlighted ? 'true' : 'false'}
                    data-selected={isSelected ? 'true' : 'false'}
                    style={{ '--row-index': index } as React.CSSProperties}
                  >
                    <button
                      type="button"
                      ref={(el) => {
                        if (row.kind === 'article') {
                          sheetBtnRefs.current[row.article.slug] = el;
                        }
                      }}
                      className="cabinet-sheet-btn"
                      aria-label={
                        row.kind === 'divider'
                          ? `Folder divider ${row.letter}, ${row.category}, ${row.count} files`
                          : `File ${row.article.fileNumber}: ${row.article.title}`
                      }
                      onMouseEnter={() => {
                        if (row.kind === 'article') setHoveredSlug(row.article.slug);
                      }}
                      onFocus={() => {
                        if (row.kind === 'article') setHoveredSlug(row.article.slug);
                      }}
                      onClick={() => {
                        if (row.kind === 'divider') {
                          handleDividerClick(row.category);
                        } else {
                          handleOpenArticle(row.article.slug);
                        }
                      }}
                    >
                      <svg
                        viewBox="0 0 1000 98"
                        preserveAspectRatio="none"
                        className="cabinet-tab-svg"
                        aria-hidden="true"
                      >
                        <path
                          className="tab-body"
                          d={shape.fullPath}
                          fill="var(--paper)"
                          stroke="var(--dark-teal)"
                          strokeWidth="1.35"
                          strokeLinejoin="round"
                          vectorEffect="non-scaling-stroke"
                        />
                        {row.kind === 'divider' && (
                          <path
                            d={shape.earPath}
                            fill="var(--dark-teal)"
                            stroke="var(--dark-teal)"
                            strokeWidth="1.35"
                            strokeLinejoin="round"
                            vectorEffect="non-scaling-stroke"
                          />
                        )}
                      </svg>

                      <span className="cabinet-tab-label" data-col={row.column}>
                        <span className="cabinet-tab-num">
                          {row.kind === 'divider' ? row.letter : row.article.fileNumber}
                        </span>
                        <span className="cabinet-tab-name">
                          {row.kind === 'divider' ? row.count : row.article.tabLabel}
                        </span>
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Bottom Hanging Drawer Tray with Pale Yellow Plate */}
            <button
              ref={trayRef}
              type="button"
              className="cabinet-tray"
              onClick={toggleDrawer}
              aria-expanded={isDrawerOpen}
              aria-label={
                isDrawerOpen
                  ? 'Close reditus labs files folder drawer'
                  : 'Open reditus labs files folder drawer'
              }
            >
              <svg
                viewBox="0 0 1000 185"
                preserveAspectRatio="none"
                className="cabinet-tray-svg"
                aria-hidden="true"
              >
                {/* Main tapered lower drawer panel */}
                <path
                  d="M 10 38 L 990 38 L 952 178 L 48 178 Z"
                  fill="var(--paper)"
                />
                {/* Drawer side diagonal walls */}
                <line
                  x1="10"
                  y1="38"
                  x2="48"
                  y2="178"
                  stroke="var(--dark-teal)"
                  strokeWidth="1.4"
                  vectorEffect="non-scaling-stroke"
                />
                <line
                  x1="990"
                  y1="38"
                  x2="952"
                  y2="178"
                  stroke="var(--dark-teal)"
                  strokeWidth="1.4"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Top horizontal front drawer rim */}
                <path
                  d="M 4 20 L 996 20 L 996 38 L 4 38 Z"
                  fill="var(--muted)"
                  stroke="var(--dark-teal)"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Iconic Reditus brand accent label plate */}
                <path
                  className="cabinet-tray-plate"
                  d="M 358 75 L 642 75 Q 649 75 646 83 L 634 116 Q 631 123 623 123 L 377 123 Q 369 123 366 116 L 354 83 Q 351 75 358 75 Z"
                  fill="var(--orange)"
                  stroke="var(--dark-teal)"
                  strokeWidth="1.4"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <span className="cabinet-tray-text">reditus labs files</span>
            </button>
          </div>
        </section>
      </main>

      {/* Extracted Blog File Sheet Reader */}
      {selectedArticle && (
        <div
          className="article-sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="extracted-article-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handlePutFileBack();
          }}
        >
          <article ref={readerRef} className="article-sheet">
            <div className="article-sheet-tabbar">
              <div className="article-sheet-filetag">
                <strong>FILE #{selectedArticle.fileNumber ?? '01'}</strong>
                <span>
                  {selectedArticle.category} · {selectedArticle.readTime}
                </span>
              </div>

              <button
                type="button"
                className="article-sheet-return-btn"
                onClick={handlePutFileBack}
              >
                Put file back in folder
              </button>
            </div>

            <div className="article-sheet-body">
              <div className="article-sheet-meta">
                <span>{selectedArticle.date}</span>
                <span>
                  {selectedArticle.author} — {selectedArticle.role}
                </span>
              </div>

              <h1 id="extracted-article-title" className="article-sheet-title">
                {selectedArticle.title}
              </h1>

              <p className="article-sheet-excerpt">{selectedArticle.excerpt}</p>

              <div className="article-sheet-takeaways">
                <h2 className="article-sheet-takeaways-head">Key Engineering Takeaways</h2>
                <ul>
                  {selectedArticle.takeaways.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="article-sheet-prose">
                {selectedArticle.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>

              <div className="article-sheet-footer">
                <div className="article-sheet-nav-group">
                  <button
                    type="button"
                    className="article-sheet-nav-btn"
                    disabled={!prevArticle}
                    onClick={() => prevArticle && handleOpenArticle(prevArticle.slug)}
                  >
                    Prev file{prevArticle ? ` (#${prevArticle.fileNumber})` : ''}
                  </button>
                  <button
                    type="button"
                    className="article-sheet-nav-btn"
                    disabled={!nextArticle}
                    onClick={() => nextArticle && handleOpenArticle(nextArticle.slug)}
                  >
                    Next file{nextArticle ? ` (#${nextArticle.fileNumber})` : ''}
                  </button>
                </div>

                <button
                  type="button"
                  className="article-sheet-return-btn"
                  onClick={handlePutFileBack}
                >
                  Put file back in folder
                </button>
              </div>
            </div>
          </article>
        </div>
      )}

      <div className="blog-cabinet-footer-wrap">
        <Footer />
      </div>
    </div>
  );
}
