import { useMemo, useState } from 'react';
import { ArrowIcon } from '../components/common/ArrowIcon';
import { SectionMarker } from '../components/common/SectionMarker';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { BLOG_ARTICLES } from '../data/blogData';
import type { BlogArticle } from '../types/content';

interface BlogPageProps {
  articleSlug?: string;
}

const categories = ['All topics', ...new Set(BLOG_ARTICLES.map((article) => article.category))];

export function BlogPage({ articleSlug }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All topics');
  const [searchQuery, setSearchQuery] = useState('');
  const article = articleSlug ? BLOG_ARTICLES.find((item) => item.slug === articleSlug) : undefined;
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const showFeatured = activeCategory === 'All topics' && !normalizedQuery;

  const filteredArticles = useMemo(
    () =>
      BLOG_ARTICLES.filter((item) => {
        const matchesCategory = activeCategory === 'All topics' || item.category === activeCategory;
        const matchesQuery =
          !normalizedQuery ||
          [item.title, item.excerpt, item.category, item.author].some((value) =>
            value.toLowerCase().includes(normalizedQuery),
          );
        return matchesCategory && matchesQuery;
      }),
    [activeCategory, normalizedQuery],
  );
  const visibleArticles = showFeatured ? filteredArticles.slice(1) : filteredArticles;

  return (
    <div className="blog-editorial-wrapper">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="blog-editorial-header">
        <Header activeRoute="/blog" />
      </div>

      <main id="main" className="blog-editorial-main">
        <div className="blog-editorial-inner">
          <SectionMarker number="08 / JOURNAL" label="Ideas for building better products" />

          {article ? (
            <article className="journal-article">
              <a href="/blog" className="journal-back-link">
                <span aria-hidden="true">←</span> All articles
              </a>
              <div className="journal-article-heading">
                <div className="journal-meta">
                  <span>{article.category}</span>
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
                <h1>{article.title}</h1>
                <p className="journal-article-deck">{article.excerpt}</p>
                <p className="journal-byline">
                  By <strong>{article.author}</strong> · {article.role}
                </p>
              </div>

              <div className="journal-article-layout">
                <aside className="journal-takeaways" aria-labelledby="journal-takeaways-heading">
                  <p className="journal-kicker">In brief</p>
                  <h2 id="journal-takeaways-heading">Key takeaways</h2>
                  <ul>
                    {article.takeaways.map((takeaway) => (
                      <li key={takeaway}>{takeaway}</li>
                    ))}
                  </ul>
                </aside>
                <div className="journal-prose">
                  {article.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <nav className="journal-article-nav" aria-label="More journal articles">
                {getAdjacentArticle(article, -1) ? (
                  <a href={`/blog/${getAdjacentArticle(article, -1)?.slug}`}>
                    <span>Previous article</span>
                    {getAdjacentArticle(article, -1)?.title}
                  </a>
                ) : (
                  <span />
                )}
                {getAdjacentArticle(article, 1) ? (
                  <a className="journal-next-link" href={`/blog/${getAdjacentArticle(article, 1)?.slug}`}>
                    <span>Next article</span>
                    {getAdjacentArticle(article, 1)?.title}
                  </a>
                ) : null}
              </nav>
            </article>
          ) : (
            <>
              <section className="journal-intro" aria-labelledby="journal-title">
                <div>
                  <p className="journal-kicker">The Reditus journal</p>
                  <h1 id="journal-title">
                    Notes on making
                    <br />
                    <span>technology work.</span>
                  </h1>
                </div>
                <p>
                  Practical thinking from our engineering and design practice: intelligent
                  systems, digital products, and the craft behind both.
                </p>
              </section>

              {showFeatured && BLOG_ARTICLES[0] && (
                <article className="journal-featured">
                  <div className="journal-featured-copy">
                    <div className="journal-meta">
                      <span>{BLOG_ARTICLES[0].category}</span>
                      <span>{BLOG_ARTICLES[0].date}</span>
                      <span>{BLOG_ARTICLES[0].readTime}</span>
                    </div>
                    <p className="journal-kicker">Featured article</p>
                    <h2>{BLOG_ARTICLES[0].title}</h2>
                    <p>{BLOG_ARTICLES[0].excerpt}</p>
                    <a className="journal-read-link" href={`/blog/${BLOG_ARTICLES[0].slug}`}>
                      Read the article <ArrowIcon />
                    </a>
                  </div>
                  <div className="journal-featured-index" aria-hidden="true">
                    <span>FIELD</span>
                    <strong>NOTES</strong>
                    <span>RESEARCH · PRACTICE · SYSTEMS</span>
                  </div>
                </article>
              )}

              <section className="journal-library" aria-labelledby="journal-library-heading">
                <div className="journal-library-top">
                  <div>
                    <p className="journal-kicker">Explore the journal</p>
                    <h2 id="journal-library-heading">Latest thinking</h2>
                  </div>
                  <label className="journal-search">
                    <span className="sr-only">Search articles</span>
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      placeholder="Search articles"
                    />
                  </label>
                </div>

                <div className="journal-filters" role="group" aria-label="Filter articles by topic">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={activeCategory === category}
                      onClick={() => setActiveCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {visibleArticles.length > 0 ? (
                  <div className="journal-grid">
                    {visibleArticles.map((item) => (
                      <ArticleCard key={item.slug} article={item} />
                    ))}
                  </div>
                ) : (
                  <p className="journal-empty" role="status">
                    No articles match those filters. Try another topic or search.
                  </p>
                )}
              </section>
            </>
          )}
        </div>
      </main>

      <div className="blog-editorial-footer">
        <Footer />
      </div>
    </div>
  );
}

function getAdjacentArticle(article: BlogArticle, offset: -1 | 1) {
  const index = BLOG_ARTICLES.findIndex((item) => item.slug === article.slug);
  return BLOG_ARTICLES[index + offset];
}

function ArticleCard({ article }: { article: BlogArticle }) {
  return (
    <article className="journal-card">
      <div className="journal-meta">
        <span>{article.category}</span>
        <span>{article.readTime}</span>
      </div>
      <h3>
        <a href={`/blog/${article.slug}`}>{article.title}</a>
      </h3>
      <p>{article.excerpt}</p>
      <div className="journal-card-footer">
        <span>{article.date}</span>
        <a href={`/blog/${article.slug}`} aria-label={`Read ${article.title}`}>
          Read article <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
