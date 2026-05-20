import { BoltIcon, HeartIcon, InsightIcon, StoreIcon } from "../Icons";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";

const BENEFITS = [
  {
    icon: BoltIcon,
    title: "Manje čekanja",
    body: "Kupci završavaju kupovinu brže i sa manje frustracije.",
  },
  {
    icon: HeartIcon,
    title: "Bolje iskustvo",
    body: "Kupovina izgleda modernije, jednostavnije i atraktivnije.",
  },
  {
    icon: StoreIcon,
    title: "Efikasniji rad",
    body: "Manji pritisak na klasične kase i osoblje.",
  },
  {
    icon: InsightIcon,
    title: "Retail analitika",
    body: "Bolji uvid u proizvode, tok kupovine i ponašanje kupaca.",
  },
];

export function Benefits() {
  return (
    <section id="prednosti" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeader
          eyebrow="Prednosti"
          title="Zašto trgovine biraju pametna kolica?"
          description="Manje operativnog stresa, modernije iskustvo i konkretni podaci o tome šta se dešava u prodavnici dok se dešava."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit, i) => (
            <Reveal key={benefit.title} delay={0.05 + i * 0.05}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-white/[0.04] to-white/[0.005] p-7 shadow-card transition hover:border-accent/20">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.06] text-accent">
                  <benefit.icon />
                </div>
                <h3 className="mt-6 text-base font-semibold tracking-tightish text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/65">{benefit.body}</p>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 transition group-hover:opacity-100"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
