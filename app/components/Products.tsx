import { AGENCY } from '@/data/agency';
import { whatsappLink } from '@/app/lib/whatsapp';

export default function Products() {
  return (
    <section id="products" className="relative bg-[#0b0b16] py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 lg:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-300 text-sm font-medium mb-4">
            Our Products
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            We Don&apos;t Just Build Software.{' '}
            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-300 bg-clip-text text-transparent">
              We Ship Our Own.
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/50 text-lg">
            Two full SaaS platforms, designed, built and run by our team. The same engineering goes into
            every client project.
          </p>
        </div>

        {/* Product showcases */}
        <div className="space-y-8 lg:space-y-10">
          {AGENCY.products.map((p, i) => (
            <article
              key={p.id}
              id={`product-${p.id}`}
              className={`group grid lg:grid-cols-5 gap-0 bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-300 hover:shadow-2xl ${p.glow}`}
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
                  <h3 className="text-4xl lg:text-5xl font-black text-white tracking-tight">{p.name}</h3>
                </div>
                <p className="relative mt-6 text-white/85 text-sm font-medium">{p.audience}</p>
              </div>

              {/* Details panel */}
              <div className="lg:col-span-3 p-8 lg:p-10 flex flex-col">
                <p className={`text-xl lg:text-2xl font-bold text-white mb-3`}>{p.tagline}</p>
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
                    className={`shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${p.color} text-white font-semibold text-sm hover:opacity-90 hover:scale-105 transition-all duration-200 shadow-lg ${p.glow}`}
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
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-white/85 font-semibold text-sm hover:bg-white/5 hover:border-white/30 transition-all duration-200"
          >
            Build My SaaS <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
