import { CameraIcon, CartIcon, GrowthIcon, PuzzleIcon, StoreIcon } from "../Icons";
import { Reveal } from "../Reveal";

const POINTS = [
  {
    title: "Pilot sa manjim brojem kolica",
    body: "Test kreće od nekoliko kolica u jednom marketu — bez velikih investicija.",
  },
  {
    title: "Integracija sa postojećim sistemima",
    body: "Predviđen rad sa POS-om i inventarom koji trgovina već koristi.",
  },
  {
    title: "Postepeno širenje ako rezultati budu dobri",
    body: "Skaliranje po hodniku, prodavnici ili regiji — vašim tempom.",
  },
];

const DIAGRAM = [
  { icon: CartIcon, label: "Cart modul", note: "Senzori + tablet" },
  { icon: CameraIcon, label: "Prepoznavanje", note: "Vision model" },
  { icon: CartIcon, label: "Cart UI", note: "Live korpa" },
  { icon: StoreIcon, label: "Store dashboard", note: "Operativni uvid" },
  { icon: PuzzleIcon, label: "POS integracija", note: "Plaćanje + inventar" },
];

export function ForRetailers() {
  return (
    <section id="za-trgovine" className="relative py-24 sm:py-32">
      <div className="container-page">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <div className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Za trgovine
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 text-balance font-display text-display-lg font-semibold text-white">
                Napravljen za postojeće trgovine.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
                KorpaGo je zamišljen kao dodatak koji se može testirati na
                ograničenom broju kolica bez potpune promjene infrastrukture
                trgovine.
              </p>
            </Reveal>

            <ul className="mt-8 space-y-3">
              {POINTS.map((point, i) => (
                <Reveal key={point.title} delay={0.05 + i * 0.05} as="li">
                  <div className="flex gap-4 rounded-xl border border-line bg-white/[0.02] p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/[0.06] text-accent">
                      <GrowthIcon />
                    </div>
                    <div>
                      <div className="text-[15px] font-medium text-white">{point.title}</div>
                      <div className="mt-1 text-[13px] leading-relaxed text-white/60">
                        {point.body}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={0.1}>
            <ArchitectureDiagram />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ArchitectureDiagram() {
  return (
    <div className="relative">
      <div className="rounded-2xl border border-line bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 shadow-card sm:p-8">
        <div className="flex items-center justify-between">
          <div className="text-[11px] uppercase tracking-[0.16em] text-muted">
            Arhitektura · pregled
          </div>
          <div className="flex items-center gap-2 text-[11px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Modularno
          </div>
        </div>

        {/* desktop: horizontal flow with connectors */}
        <div className="mt-6 hidden lg:block">
          <div className="grid grid-cols-5 items-center gap-2">
            {DIAGRAM.map((node, i) => (
              <div key={node.label} className="relative">
                <DiagramNode icon={node.icon} label={node.label} note={node.note} />
                {i < DIAGRAM.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-2 top-7 h-px w-4 bg-gradient-to-r from-white/30 to-transparent"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* mobile/tablet: vertical stack */}
        <div className="mt-6 space-y-3 lg:hidden">
          {DIAGRAM.map((node, i) => (
            <div key={node.label} className="flex items-center gap-4">
              <DiagramNode icon={node.icon} label={node.label} note={node.note} compact />
              {i < DIAGRAM.length - 1 && (
                <span aria-hidden="true" className="hidden h-px w-6 bg-white/20 sm:block" />
              )}
            </div>
          ))}
        </div>

        {/* Bottom strip — environment context */}
        <div className="mt-8 grid grid-cols-3 gap-3 border-t border-line pt-5">
          <Stat label="Hardver" value="Tablet + kamera modul" />
          <Stat label="Mreža" value="Lokalni Wi-Fi" />
          <Stat label="Plaćanje" value="Postojeća POS infra" />
        </div>
      </div>
    </div>
  );
}

function DiagramNode({
  icon: Icon,
  label,
  note,
  compact,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
  note: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border border-line bg-ink-900/60 p-3 ${
        compact ? "flex w-full items-center gap-3" : "text-center"
      }`}
    >
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-accent ${
          compact ? "" : "mx-auto"
        }`}
      >
        <Icon />
      </div>
      <div className={compact ? "" : "mt-2"}>
        <div className="text-[12px] font-semibold text-white">{label}</div>
        <div className="text-[10px] text-muted">{note}</div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.14em] text-muted">{label}</div>
      <div className="mt-1 text-[12px] font-medium text-white">{value}</div>
    </div>
  );
}
