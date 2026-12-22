import { AGENCY } from '@/data/agency';

export default function TechMarquee() {
  return (
    <div className="relative border-y border-white/10 bg-white/[0.02] py-6">
      <p className="sr-only">Technologies we ship with: {AGENCY.techStack.map((t) => t.name).join(', ')}</p>
      <div className="overflow-hidden mask-x-from-85% mask-x-to-100%" aria-hidden="true">
        {/* The list is rendered twice so the -50% loop is seamless. */}
        <div className="animate-marquee flex w-max">
          {[...AGENCY.techStack, ...AGENCY.techStack].map((tech, i) => (
            <div key={i} className="flex items-center gap-3 px-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={tech.icon} alt="" className="h-7 w-7 object-contain" />
              <span className="font-display text-xl font-bold whitespace-nowrap text-white/70">{tech.name}</span>
              <span className="ml-8 text-lime">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
