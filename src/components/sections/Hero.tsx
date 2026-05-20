import { CartMockup } from "../CartMockup";
import { ArrowRightIcon, PlayIcon } from "../Icons";
import { Reveal } from "../Reveal";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* Backdrop layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-radial-fade" />
        <div className="absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(80%_60%_at_50%_0%,rgba(34,197,94,0.10)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-dotted opacity-60 [mask-image:radial-gradient(50%_55%_at_50%_20%,#000_30%,transparent_85%)]" />
        <div className="noise absolute inset-0" />
      </div>

      <div className="container-page grid items-center gap-14 pb-20 pt-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-28">
        {/* Left column — copy */}
        <div className="relative">
          <Reveal>
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Retail-tech za moderno iskustvo kupovine
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-2xl text-balance font-display text-display-xl font-semibold text-white">
              Pametna kupovina{" "}
              <span className="bg-gradient-to-r from-accent-400 to-accent bg-clip-text text-transparent">
                bez čekanja.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-white/70 sm:text-[17px]">
              KorpaGo pretvara obična shopping kolica u pametan sistem koji
              prepoznaje proizvode u realnom vremenu, automatski ažurira korpu
              i smanjuje čekanje na kasi.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#pilot" className="btn-primary">
                Zatraži demo
                <ArrowRightIcon />
              </a>
              <a href="#kako-radi" className="btn-secondary">
                <PlayIcon />
                Pogledaj kako radi
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 flex items-center gap-2 text-xs text-muted">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-accent/80" />
              Trenutno razvijamo MVP i tražimo prve pilot partnere u regiji.
            </p>
          </Reveal>

          {/* small inline brand row */}
          <Reveal delay={0.3}>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] uppercase tracking-[0.16em] text-muted">
              <span>Slogan</span>
              <span className="text-white/80">Uzmi. Ubaci. Idi.</span>
              <span className="hidden h-3 w-px bg-line sm:inline-block" />
              <span>Faza</span>
              <span className="text-white/80">MVP · Pilot 2026</span>
            </div>
          </Reveal>
        </div>

        {/* Right column — visual */}
        <Reveal delay={0.1} className="relative">
          <CartMockup />
        </Reveal>
      </div>
    </section>
  );
}
