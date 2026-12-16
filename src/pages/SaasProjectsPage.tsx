import { useState } from 'react';
import { ArrowIcon } from '../components/common/ArrowIcon';
import { ArtworkImage } from '../components/common/ArtworkImage';
import { SectionMarker } from '../components/common/SectionMarker';
import { SubpageLayout } from '../components/layout/SubpageLayout';
import { SAAS_PROJECTS } from '../data/projectsData';
import type { SaasProject } from '../types/content';

const PROJECT_CATEGORIES: Array<'All' | SaasProject['category']> = [
  'All',
  'B2B SaaS',
  'AI SaaS',
  'Workflow Platform',
];

export function SaasProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SaasProject['category']>('All');

  const visibleProjects =
    selectedCategory === 'All'
      ? SAAS_PROJECTS
      : SAAS_PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <SubpageLayout activeRoute="/#services" backHref="/#services" backLabel="Back to Services">
      <section className="subpage-content" aria-labelledby="saas-projects-heading">
        <SectionMarker number="04 / WORK" label="SaaS & Product Engineering" />
        <div className="subpage-hero">
          <div>
            <h1 id="saas-projects-heading">
              SaaS products
              <br />
              <span>built to scale.</span>
            </h1>
            <div className="orange-stroke" aria-hidden="true" />
            <p className="subpage-lead">
              Selected SaaS and product engineering work—from multi-tenant foundations and billing
              boundaries to workflow automation and resilient UI systems.
            </p>
          </div>
          <ArtworkImage
            src="/assets/services/service-saas.webp"
            alt="SaaS & Product Engineering geometric illustration"
            className="subpage-hero-art"
          />
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter SaaS projects">
          {PROJECT_CATEGORIES.map((category) => (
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

        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <article key={project.id} className="project-card">
              <div className="project-card-top">
                <div>
                  <p className="mono">
                    0{index + 1} · {project.category} · {project.status}
                  </p>
                  <h2>{project.name}</h2>
                  <p className="project-tagline">{project.tagline}</p>
                </div>
                <ArtworkImage
                  src={project.imageSrc}
                  alt={`${project.name} illustration`}
                  className="project-art"
                />
              </div>

              <div className="project-details">
                <div>
                  <h3 className="mono">Challenge</h3>
                  <p>{project.problem}</p>
                </div>
                <div>
                  <h3 className="mono">What we built</h3>
                  <p>{project.solution}</p>
                </div>
              </div>

              <div className="metrics-strip">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="metric-cell">
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>

              <ul className="tag-list" aria-label="Technology stack">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="subpage-cta-band">
          <div>
            <h2>Planning a SaaS product or platform rebuild?</h2>
            <p>Share your scope and timeline—we take products from prototype to production.</p>
          </div>
          <a href="/#contact" className="button">
            Discuss your SaaS build <ArrowIcon />
          </a>
        </div>
      </section>
    </SubpageLayout>
  );
}
