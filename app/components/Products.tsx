import SectionHeader from './SectionHeader';
import { AGENCY } from '@/data/agency';
import { whatsappLink } from '@/app/lib/whatsapp';

export default function Products() {
  return (
    <section id="products" className="relative border-y border-white/5 bg-[#0b0a14] py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative wrap">
        <SectionHeader eyebrow="Our Products" title="We don’t just build software." accent="We ship our own.">
          Two full SaaS platforms, designed, built and run by our team. The same engineering goes into every client project.
        </SectionHeader>

        {/* Product showcases */}
        <div className="space-y-8 lg:space-y-10">
          {AGENCY.products.map((p, i) => (
            <article
              key={p.id}
              id={`product-${p.id}`}
              className={`reveal card group grid lg:grid-cols-5 overflow-hidden rounded-[2rem]`}
            >
              {/* Visual panel */}
              <div
                className={`lg:col-span-2 relative bg-gradient-to-br ${p.color} p-8 lg:p-10 flex flex-col justify-between min-h-[260px] ${
                  i % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <div className="absolute inset-0 bg-black/25" />
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
                    backgroundSize: '22px 22px',
                  }}
                />
                <div className="relative">
                  <span className="inline-block px-3 py-1 rounded-full bg-black/30 text-white/90 text-xs font-semibold backdrop-blur-sm mb-6">
                    Flagship SaaS
                  </span>
                  <div className="text-7xl mb-4 group-hover:scale-110 transition-transform duration-300 origin-left">
                    {p.icon}
                  </div>
                  <h3 className="font-display text-5xl lg:text-6xl font-extrabold text-white tracking-tight">{p.name}</h3>
                </div>
                <p className="relative mt-6 text-white/85 text-sm font-medium">{p.audience}</p>
              </div>

              {/* Details panel */}
              <div className="lg:col-span-3 p-8 lg:p-10 flex flex-col">
                <p className={`text-xl lg:text-2xl font-display font-bold text-white mb-3`}>{p.tagline}</p>
                <p className="text-white/55 leading-relaxed mb-7">{p.description}</p>

                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/75">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className={`w-4 h-4 mt-0.5 shrink-0 ${p.accent}`}
                        aria-hidden="true"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 rounded-md bg-white/5 text-white/45 text-xs border border-white/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    id={`product-${p.id}-demo`}
                    href={whatsappLink(`Hi goHighTech, I'd like a demo of ${p.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn-primary shrink-0`}
                  >
                    Book a Free Demo
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Build-yours CTA */}
        <div className="mt-12 text-center">
          <p className="text-white/50 mb-4">Have a product idea of your own? We can build it the same way.</p>
          <a
            href="#contact"
            className="btn-ghost"
          >
            Build My SaaS <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
