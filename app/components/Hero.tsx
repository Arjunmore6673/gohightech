import { AGENCY } from '@/data/agency';

const BARS = [42, 68, 51, 80, 63, 92, 74];

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div className="animate-drift absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full bg-violet-600/30 blur-[130px]" />
      <div className="animate-drift absolute top-40 -right-40 h-[460px] w-[460px] rounded-full bg-teal-400/15 blur-[120px]" />

      <div className="wrap relative pt-32 pb-16 lg:pt-44 lg:pb-24">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
          {/* Copy */}
          <div className="animate-rise">
            <p className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-lime/30 bg-lime/10 px-4 py-2 text-sm font-medium text-lime">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-lime" />
                <span className="relative h-2 w-2 rounded-full bg-lime" />
              </span>
              Available for new projects
            </p>

            <h1 className="font-display text-[3.4rem] sm:text-7xl xl:text-[5.75rem] font-extrabold leading-[0.95] tracking-tighter text-white">
              We build apps <span className="text-gradient">that scale.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg sm:text-xl leading-relaxed text-white/60">
              {AGENCY.brand.subTagline}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a id="hero-cta-primary" href="#contact" className="btn-primary">
                Start Your Project <span aria-hidden="true">→</span>
              </a>
              <a id="hero-cta-secondary" href="#products" className="btn-ghost">
                See Our Products
              </a>
            </div>
          </div>

          {/* Illustrative device mockups, drawn in CSS */}
          <div className="animate-rise relative mx-auto w-full max-w-lg pb-10 [animation-delay:150ms]" aria-hidden="true">
            <div className="rounded-3xl border border-white/15 bg-[#100e1c]/90 p-4 shadow-2xl shadow-violet-900/50 backdrop-blur lg:rotate-2">
              <div className="mb-4 flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-lime" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {['Web', 'Android', 'iOS'].map((label) => (
                  <div key={label} className="rounded-2xl bg-white/5 p-3">
                    <p className="text-xs text-white/40">{label}</p>
                    <div className="mt-3 h-2 w-3/4 rounded-full bg-linear-to-r from-violet-400 to-teal-300" />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex h-40 sm:h-48 items-end gap-2.5 rounded-2xl bg-white/5 p-4">
                {BARS.map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className="flex-1 rounded-t-lg bg-linear-to-t from-violet-600/40 to-violet-400"
                  />
                ))}
              </div>
            </div>

            <div className="animate-float absolute -bottom-2 -left-1 sm:-left-8 w-36 sm:w-44 rounded-[2rem] border-4 border-[#26223a] bg-[#0c0a16] p-3 shadow-2xl shadow-black/60">
              <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/15" />
              <div className="rounded-2xl bg-lime p-3 text-ink">
                <p className="text-[10px] font-bold uppercase tracking-wider">Build status</p>
                <p className="font-display text-xl font-extrabold">Shipped ✓</p>
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="mt-2.5 flex items-center gap-2 rounded-xl bg-white/5 p-2">
                  <span className="h-6 w-6 rounded-lg bg-violet-500/60" />
                  <span className="h-1.5 flex-1 rounded-full bg-white/15" />
                </div>
              ))}
            </div>

            <div className="animate-float absolute -top-5 right-0 sm:-right-4 rounded-2xl border border-white/15 bg-[#17142a] px-4 py-3 shadow-xl [animation-delay:-3s]">
              <p className="font-mono text-sm text-teal-300">&lt;build /&gt; 🚀</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-4">
          {AGENCY.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse bg-[#0b0a14] px-6 py-7">
              <dt className="mt-1 text-xs font-medium uppercase tracking-widest text-white/45">{stat.label}</dt>
              <dd className="font-display text-4xl sm:text-5xl font-extrabold text-white">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
