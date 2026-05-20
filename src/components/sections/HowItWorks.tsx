import { BoltIcon, CameraIcon, CartIcon, WalkIcon } from "../Icons";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";

const STEPS = [
  {
    n: "01",
    icon: CartIcon,
    title: "Ubaci proizvod",
    body: "Kupac ubacuje proizvod u kolica kao i obično, bez dodatnih radnji.",
  },
  {
    n: "02",
    icon: CameraIcon,
    title: "AI prepoznaje artikal",
    body: "Sistem koristi kameru i vizuelno prepoznavanje za identifikaciju proizvoda.",
  },
  {
    n: "03",
    icon: BoltIcon,
    title: "Korpa se ažurira",
    body: "Tablet automatski prikazuje artikal, cijenu i ukupan iznos.",
  },
  {
    n: "04",
    icon: WalkIcon,
    title: "Uzmi. Ubaci. Idi.",
    body: "Kupac završava kupovinu brže, uz manje čekanja i jednostavnije iskustvo.",
  },
];

export function HowItWorks() {
  return (
    <section id="kako-radi" className="relative py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-1/4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="container-page">
        <SectionHeader
          eyebrow="Kako radi"
          title="Četiri jednostavna koraka — od kolica do izlaza."
          description="KorpaGo koristi vizuelno prepoznavanje, lokalni tablet i live sinhronizaciju kako bi kupovina bila skoro nevidljiva."
        />

        <div className="relative mt-16">
          {/* connecting line on desktop */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[44px] hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block"
          />

          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={0.05 + i * 0.05} as="li">
                <div className="relative h-full">
                  {/* node dot above */}
                  <div className="relative hidden h-[24px] items-center justify-center lg:flex">
                    <span className="absolute left-0 right-0 top-1/2 h-px bg-white/10" />
                    <span className="relative inline-flex h-3 w-3 items-center justify-center rounded-full bg-ink-950 ring-1 ring-white/20">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    </span>
                  </div>

                  <article className="mt-4 h-full rounded-2xl border border-line bg-gradient-to-b from-white/[0.03] to-white/[0.005] p-6 shadow-card lg:mt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-accent">
                        <step.icon />
                      </div>
                      <span className="font-mono text-[11px] tracking-widest text-muted">
                        {step.n}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-semibold tracking-tightish text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">{step.body}</p>
                  </article>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={0.2}>
          <div className="mx-auto mt-10 max-w-2xl rounded-xl border border-line bg-white/[0.02] px-5 py-4 text-center text-[13px] text-muted">
            U MVP fazi sistem se testira u kontrolisanom okruženju sa ograničenim
            brojem proizvoda.
          </div>
        </Reveal>
      </div>
    </section>
  );
}
