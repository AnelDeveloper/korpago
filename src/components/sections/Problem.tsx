import { CashRegisterIcon, ClockIcon, InsightIcon } from "../Icons";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";

const ITEMS = [
  {
    icon: ClockIcon,
    title: "Dugi redovi",
    body: "Kupci gube vrijeme čekajući završetak kupovine, posebno u špicama.",
  },
  {
    icon: CashRegisterIcon,
    title: "Operativni pritisak",
    body: "Kase zahtijevaju osoblje, prostor i stalnu organizaciju kroz cijeli dan.",
  },
  {
    icon: InsightIcon,
    title: "Slabiji uvid u ponašanje kupaca",
    body: "Trgovine često nemaju dovoljno podataka o kupovini dok se ona dešava.",
  },
];

export function Problem() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeader
          eyebrow="Problem"
          title="Redovi na kasi nisu samo problem kupaca."
          description="Za trgovine, čekanje znači sporiji protok kupaca, veće operativne troškove i lošije iskustvo u prodavnici."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={0.05 + i * 0.05}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-white/[0.03] to-white/[0.005] p-7 shadow-card transition hover:border-white/15">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-accent">
                  <item.icon />
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tightish text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">{item.body}</p>

                {/* corner accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/0 blur-3xl transition group-hover:bg-accent/10"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
