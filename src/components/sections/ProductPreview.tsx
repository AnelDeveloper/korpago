import { CheckIcon } from "../Icons";
import { Reveal } from "../Reveal";
import { TabletPreview } from "../TabletPreview";

const FEATURES = [
  {
    title: "Automatsko dodavanje proizvoda",
    body: "Vizuelno prepoznavanje dodaje artikle čim uđu u kolica.",
  },
  {
    title: "Uklanjanje artikla kada se izvadi iz kolica",
    body: "Sistem prati promjene i ažurira korpu i ukupan iznos.",
  },
  {
    title: "Prikaz ukupnog iznosa u realnom vremenu",
    body: "Kupac u svakom trenutku zna koliko troši.",
  },
  {
    title: "Podrška za akcije i preporuke",
    body: "Aktuelni popusti i relevantne preporuke direktno u korpi.",
  },
  {
    title: "Mogućnost integracije sa postojećim POS sistemima",
    body: "Predviđeno za priključak na infrastrukturu trgovine.",
  },
];

export function ProductPreview() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-page grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <Reveal>
          <TabletPreview />
        </Reveal>

        <div>
          <Reveal>
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Product UI
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="mt-5 text-balance font-display text-display-lg font-semibold text-white">
              Jednostavan ekran za kupca. Moćan sistem za trgovinu.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
              Tablet u kolicima radi kao osobni asistent kupca. Iza scene, isti
              sistem pruža trgovini live podatke o kupovini i operativne uvide.
            </p>
          </Reveal>

          <ul className="mt-8 space-y-3">
            {FEATURES.map((feature, i) => (
              <Reveal key={feature.title} delay={0.05 + i * 0.04} as="li">
                <div className="group flex items-start gap-3 rounded-xl border border-line bg-white/[0.02] p-4 transition hover:border-white/15 hover:bg-white/[0.04]">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
                    <CheckIcon />
                  </span>
                  <div>
                    <div className="text-[15px] font-medium text-white">{feature.title}</div>
                    <div className="mt-0.5 text-[13px] leading-relaxed text-white/60">
                      {feature.body}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
