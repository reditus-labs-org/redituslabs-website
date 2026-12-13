import { useState } from 'react';
import { ArrowIcon } from '../components/common/ArrowIcon';
import { SectionMarker } from '../components/common/SectionMarker';
import { SubpageLayout } from '../components/layout/SubpageLayout';
import { BLOG_ARTICLES } from '../data/blogData';
import type { BlogArticle } from '../types/content';

interface BlogPageProps {
  articleSlug?: string;
}

const CATEGORIES: Array<'All' | BlogArticle['category']> = [
  'All',
  'Intelligent Systems',
  'Product & SaaS',
  'Engineering',
  'Design Systems',
];

export function BlogPage({ articleSlug }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogArticle['category']>('All');
  const activeArticle = articleSlug
    ? BLOG_ARTICLES.find((article) => article.slug === articleSlug)
    : undefined;

  if (activeArticle) {
    return (
      <SubpageLayout activeRoute="#/blog" backHref="#/blog" backLabel="Back to all articles">
        <article className="subpage-content article-reader">
          <SectionMarker number="07 / JOURNAL" label={activeArticle.category} />
          <p className="mono article-meta">
            {activeArticle.date} · {activeArticle.readTime} · {activeArticle.author} ({activeArticle.role})
          </p>
          <h1 className="article-title">{activeArticle.title}</h1>
          <div className="orange-stroke" aria-hidden="true" />
          <p className="subpage-lead">{activeArticle.excerpt}</p>

          <div className="article-body">
            {activeArticle.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <aside className="takeaways-box">
            <p className="mono">Key Engineering Takeaways</p>
            <ul>
              {activeArticle.takeaways.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </aside>

          <div className="subpage-cta-band">
            <div>
              <h2>Exploring a similar architecture?</h2>
              <p>Talk with our team about how these patterns fit your product.</p>
            </div>
            <a href="#contact" className="button">
              Let’s talk <ArrowIcon />
            </a>
          </div>
        </article>
      </SubpageLayout>
    );
  }

  const filteredArticles =
    selectedCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === selectedCategory);

  const [featured, ...rest] = filteredArticles;

  return (
    <SubpageLayout activeRoute="#/blog" backHref="#home" backLabel="Back to home">
      <section className="subpage-content" aria-labelledby="blog-heading">
        <SectionMarker number="07" label="Lab Journal" />
        <div className="subpage-hero subpage-hero-compact">
          <div>
            <h1 id="blog-heading">
              Notes from
              <br />
              <span>the lab.</span>
            </h1>
            <div className="orange-stroke" aria-hidden="true" />
            <p className="subpage-lead">
              Field notes on intelligent systems, SaaS architecture, maintainable software, and
              calm digital interfaces.
            </p>
          </div>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter articles by topic">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-pill${selectedCategory === category ? ' is-active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {featured && (
          <a href={`#/blog/${featured.slug}`} className="featured-post">
            <p className="mono">
              Featured · {featured.category} · {featured.date} · {featured.readTime}
            </p>
            <h2>{featured.title}</h2>
            <p>{featured.excerpt}</p>
            <span className="text-link">
              Read article <ArrowIcon />
            </span>
          </a>
        )}

        {rest.length > 0 && (
          <div className="blog-grid">
            {rest.map((article) => (
              <a key={article.slug} href={`#/blog/${article.slug}`} className="blog-card">
                <p className="mono">
                  {article.category} · {article.readTime}
                </p>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <div className="blog-card-foot">
                  <span>{article.date}</span>
                  <span className="mono">
                    Read <ArrowIcon />
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </SubpageLayout>
  );
}
