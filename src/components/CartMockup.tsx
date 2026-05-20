"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CartIcon, CheckIcon, SparkleIcon } from "./Icons";

type LineItem = {
  name: string;
  meta: string;
  price: string;
  status?: "new" | "added";
};

const ITEMS: LineItem[] = [
  { name: "Coca-Cola 2L", meta: "Pića", price: "2,50 KM", status: "added" },
  { name: "Čips Chio Original", meta: "Grickalice", price: "3,10 KM", status: "added" },
  { name: "Čokolada Milka 100g", meta: "Slatkiši", price: "2,20 KM", status: "new" },
];

export function CartMockup() {
  const reduce = useReducedMotion();

  return (
    <div className="relative isolate mx-auto w-full max-w-[560px]">
      {/* soft ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 translate-y-10 blur-3xl"
      >
        <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20" />
        <div className="absolute left-1/2 top-44 h-80 w-[420px] -translate-x-1/2 rounded-full bg-cyan-500/10" />
      </div>

      {/* Stage card (the "device" frame around the mockup) */}
      <div className="relative rounded-[28px] border border-line bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 shadow-soft sm:p-7">
        {/* Top status pill */}
        <div className="mb-5 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-white/70">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-pulse-dot rounded-full bg-accent" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Live • KorpaGo MVP
          </div>
          <div className="hidden text-[11px] text-muted sm:block">Kolica #014</div>
        </div>

        {/* Cart illustration + tablet */}
        <div className="relative">
          <Tablet items={ITEMS} reduce={!!reduce} />
          <CartFrame />
          <ScanBeam reduce={!!reduce} />
        </div>

        {/* Bottom meta */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          <Meta label="Skenirano" value="3 art." />
          <Meta label="Točnost" value="98.6%" hint="primjer" />
          <Meta label="Status" value="Spojeno" accent />
        </div>
      </div>

      {/* Floating recognition card */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7, ease: "easeOut" }}
        className="absolute -left-3 top-10 hidden w-[220px] rounded-2xl border border-line bg-ink-900/90 p-4 shadow-card backdrop-blur md:block"
      >
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-muted">
          <SparkleIcon className="text-accent" /> Prepoznato
        </div>
        <div className="mt-2 text-sm font-medium text-white">Milka čokolada 100g</div>
        <div className="mt-1 flex items-center justify-between text-xs text-muted">
          <span>Slatkiši · 2,20 KM</span>
          <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
            Dodano
          </span>
        </div>
      </motion.div>

      {/* Floating saved-time card */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7, ease: "easeOut" }}
        className="absolute -right-3 bottom-10 hidden w-[220px] rounded-2xl border border-line bg-ink-900/90 p-4 shadow-card backdrop-blur md:block"
      >
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-muted">
          <CartIcon className="text-accent" /> Korpa
        </div>
        <div className="mt-2 text-sm font-medium text-white">UKUPNO: 7,80 KM</div>
        <div className="mt-1 text-xs text-muted">3 artikla · ažurirano u realnom vremenu</div>
      </motion.div>
    </div>
  );
}

function Meta({
  label,
  value,
  accent,
  hint,
}: {
  label: string;
  value: string;
  accent?: boolean;
  hint?: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-white/[0.02] px-3 py-2.5">
      <div className="text-[10px] uppercase tracking-[0.14em] text-muted">{label}</div>
      <div className={`mt-1 text-sm font-semibold ${accent ? "text-accent" : "text-white"}`}>
        {value}
        {hint && <span className="ml-1 text-[10px] font-medium text-muted">({hint})</span>}
      </div>
    </div>
  );
}

function Tablet({ items, reduce }: { items: LineItem[]; reduce: boolean }) {
  const total = items.reduce((sum, item) => {
    const num = Number(item.price.replace(",", ".").replace(" KM", ""));
    return sum + num;
  }, 0);

  return (
    <div className="relative z-20 mx-auto w-full max-w-[420px]">
      {/* Tablet bezel */}
      <div className="rounded-[26px] border border-white/10 bg-gradient-to-b from-[#0F1B2C] to-[#0A1422] p-2 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.04)_inset]">
        <div className="overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#0A1422]">
          {/* Status bar */}
          <div className="flex items-center justify-between px-4 pt-3 text-[10px] font-medium tracking-wider text-white/60">
            <span>09:42</span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              KorpaGo
            </span>
            <span>5G · 92%</span>
          </div>

          {/* Header */}
          <div className="px-4 pt-3 pb-2">
            <div className="text-[11px] uppercase tracking-[0.14em] text-muted">Vaša korpa</div>
            <div className="mt-0.5 flex items-baseline justify-between">
              <h3 className="text-[15px] font-semibold tracking-tight text-white">
                {items.length} artikla u korpi
              </h3>
              <div className="text-[11px] text-muted">Hodnik 4 · Slatkiši</div>
            </div>
          </div>

          {/* Items list */}
          <ul className="divide-y divide-white/[0.06] px-2 pb-2">
            {items.map((item, i) => (
              <motion.li
                key={item.name}
                initial={reduce ? false : { opacity: 0, x: 12 }}
                animate={reduce ? undefined : { opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.12, duration: 0.5, ease: "easeOut" }}
                className="flex items-center gap-3 px-2 py-2.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03]">
                  <ProductGlyph name={item.name} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-medium text-white">{item.name}</div>
                  <div className="text-[11px] text-muted">{item.meta}</div>
                </div>
                <div className="text-right">
                  <div className="text-[13px] font-semibold tabular-nums text-white">{item.price}</div>
                  <div
                    className={`mt-0.5 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${
                      item.status === "new"
                        ? "bg-accent/15 text-accent"
                        : "bg-white/[0.05] text-white/60"
                    }`}
                  >
                    {item.status === "new" ? (
                      <>
                        <span className="h-1 w-1 rounded-full bg-accent" /> Novo
                      </>
                    ) : (
                      <>
                        <CheckIcon className="h-2.5 w-2.5" /> Dodano
                      </>
                    )}
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>

          {/* Total bar */}
          <div className="border-t border-white/[0.06] px-4 py-3">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] uppercase tracking-[0.14em] text-muted">Ukupno</span>
              <span className="text-[18px] font-semibold tabular-nums text-white">
                {total.toFixed(2).replace(".", ",")} KM
              </span>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                className="flex-1 rounded-xl border border-white/[0.06] bg-white/[0.03] py-2 text-[12px] font-medium text-white/80 transition hover:bg-white/[0.06]"
              >
                Detalji
              </button>
              <button
                type="button"
                className="flex-1 rounded-xl bg-accent py-2 text-[12px] font-semibold text-ink-950 transition hover:bg-accent-400"
              >
                Plati i izađi
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Tablet stand mount */}
      <div className="mx-auto mt-1 h-2 w-24 rounded-b-md border-x border-b border-white/10 bg-white/[0.04]" />
    </div>
  );
}

function CartFrame() {
  // Layered metallic cart silhouette beneath the tablet
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center"
    >
      <div className="relative -mt-8 w-[460px] max-w-full">
        {/* Cart basket (top opening) */}
        <div className="mx-auto h-3 w-[300px] rounded-t-md border-x border-t border-white/[0.08] bg-white/[0.02]" />
        {/* Basket body */}
        <div className="relative mx-auto -mt-px h-24 w-[330px] overflow-hidden rounded-b-[10px] border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01]">
          {/* mesh lines */}
          <div className="absolute inset-0 [background-image:linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:18px_18px]" />
          <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-black/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
        {/* Handle */}
        <div className="absolute -top-2 left-1/2 h-1 w-[260px] -translate-x-1/2 rounded-full bg-white/[0.08]" />
        {/* Wheels */}
        <div className="mx-auto mt-3 flex w-[300px] justify-between px-3">
          <Wheel />
          <Wheel />
        </div>
      </div>
    </div>
  );
}

function Wheel() {
  return (
    <div className="relative h-5 w-5 rounded-full border border-white/15 bg-gradient-to-br from-white/[0.08] to-white/[0.02]">
      <div className="absolute inset-1 rounded-full border border-white/10 bg-black/40" />
      <div className="absolute inset-[7px] rounded-full bg-white/20" />
    </div>
  );
}

function ScanBeam({ reduce }: { reduce: boolean }) {
  if (reduce) return null;
  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      <div className="absolute left-1/2 top-0 h-full w-[420px] -translate-x-1/2">
        <div className="animate-scan absolute inset-x-6 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-80" />
      </div>
    </div>
  );
}

function ProductGlyph({ name }: { name: string }) {
  if (name.toLowerCase().includes("cola")) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8 4h8l-.6 14a2 2 0 0 1-2 1.9h-2.8a2 2 0 0 1-2-1.9L8 4z"
          stroke="#F87171"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M8 8h8" stroke="#F87171" strokeWidth="1.5" />
      </svg>
    );
  }
  if (name.toLowerCase().includes("čips")) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6 5l12 0v3l-2 11H8L6 8V5z"
          stroke="#FBBF24"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M9 12h6" stroke="#FBBF24" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="6" width="14" height="12" rx="1.5" stroke="#A78BFA" strokeWidth="1.5" />
      <path d="M9 6v12M14 6v12" stroke="#A78BFA" strokeWidth="1.5" />
    </svg>
  );
}
