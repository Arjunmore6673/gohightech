'use client';

import SectionHeader from './SectionHeader';
import { useState } from 'react';
import { AGENCY } from '@/data/agency';

// Tabs come from the data, so every project's category always has a filter.
const CATEGORIES = ['All', ...Array.from(new Set(AGENCY.work.map((w) => w.category)))];

export default function Work() {
  const [filter, setFilter] = useState('All');

  const filtered = AGENCY.work.filter(
    (w) => filter === 'All' || w.category === filter,
  );

  return (
    <section id="work" className="py-24 lg:py-32">
      <div className="wrap">
        <SectionHeader eyebrow="Our Portfolio" title="Real apps." accent="Real impact.">
          Shipped products with real users, from local storefronts to global fintech.
        </SectionHeader>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              id={`work-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === cat
                  ? 'bg-lime text-ink font-bold'
                  : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Work grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.title}
              data-category={project.category}
              id={`work-card-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
              className="reveal card group overflow-hidden"
            >
              {/* Card header gradient */}
              <div className={`h-40 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                <span className="relative z-10 text-6xl transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6">{project.icon}</span>
                <div className="absolute inset-0 bg-black/20" />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/30 text-white/80 text-xs font-medium backdrop-blur-sm">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.metrics.map((m) => (
                    <span
                      key={m}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-md bg-white/5 text-white/40 text-xs border border-white/8"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {'url' in project && project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 hover:text-violet-200 transition-colors"
                  >
                    Visit live site <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <p className="text-white/60">Want results like these for your business?</p>
          <a
            href="#contact"
            className="btn-primary"
          >
            Get a Free Quote →
          </a>
        </div>
      </div>
    </section>
  );
}
