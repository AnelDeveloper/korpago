"use client";

import { CheckIcon, CloseIcon, MinusIcon, PlusIcon } from "./Icons";

type Item = {
  id: string;
  name: string;
  meta: string;
  qty: number;
  unit: string;
  removed?: boolean;
};

const ITEMS: Item[] = [
  { id: "1", name: "Coca-Cola 2L", meta: "Pića · Bar code 5449000", qty: 1, unit: "2,50 KM" },
  { id: "2", name: "Čips Chio Original 150g", meta: "Grickalice", qty: 2, unit: "1,55 KM" },
  { id: "3", name: "Milka čokolada 100g", meta: "Slatkiši", qty: 1, unit: "2,20 KM" },
  { id: "4", name: "Argeta pašteta 95g", meta: "Konzervirano · uklonjeno", qty: 1, unit: "1,90 KM", removed: true },
];

export function TabletPreview() {
  const liveItems = ITEMS.filter((i) => !i.removed);
  const total = liveItems.reduce((sum, item) => sum + item.qty * parseFloat(item.unit.replace(",", ".").replace(" KM", "")), 0);

  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      {/* ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 blur-3xl">
        <div className="absolute left-1/4 top-12 h-72 w-72 rounded-full bg-accent/15" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-cyan-500/10" />
      </div>

      {/* tablet body */}
      <div className="relative rounded-[34px] border border-white/10 bg-gradient-to-b from-[#0F1B2C] to-[#0A1422] p-3 shadow-[0_60px_120px_-60px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.04)_inset]">
        {/* camera dot */}
        <div className="absolute left-1/2 top-2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/20" />

        <div className="overflow-hidden rounded-[24px] border border-white/[0.06] bg-[#0A1422]">
          {/* App top bar */}
          <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
            <div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-muted">KorpaGo · Live</div>
              <div className="mt-0.5 text-[15px] font-semibold tracking-tight text-white">Vaša korpa</div>
            </div>
            <div className="flex items-center gap-2 text-[10px]">
              <span className="inline-flex items-center gap-1 rounded-full border border-line bg-white/[0.03] px-2 py-1 text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Spojeno
              </span>
              <span className="rounded-full border border-line bg-white/[0.03] px-2 py-1 text-white/70">
                Kolica #014
              </span>
            </div>
          </div>

          {/* Column headers */}
          <div className="grid grid-cols-[1.6fr_auto_auto_auto] items-center gap-3 border-b border-white/[0.05] px-5 py-2 text-[10px] uppercase tracking-[0.14em] text-muted">
            <span>Proizvod</span>
            <span className="text-center">Količina</span>
            <span className="text-right">Cijena</span>
            <span className="text-right">Akcija</span>
          </div>

          {/* Items */}
          <ul className="divide-y divide-white/[0.05] px-2">
            {ITEMS.map((item) => (
              <li
                key={item.id}
                className={`grid grid-cols-[1.6fr_auto_auto_auto] items-center gap-3 px-3 py-3 ${
                  item.removed ? "opacity-50" : ""
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex h-1.5 w-1.5 rounded-full ${
                        item.removed ? "bg-white/30" : "bg-accent"
                      }`}
                    />
                    <span className={`truncate text-[13px] font-medium ${item.removed ? "text-white/70 line-through" : "text-white"}`}>
                      {item.name}
                    </span>
                  </div>
                  <div className="ml-3.5 mt-0.5 truncate text-[11px] text-muted">{item.meta}</div>
                </div>

                <div className="flex items-center gap-1.5 justify-self-center">
                  <button
                    type="button"
                    aria-label="Smanji količinu"
                    className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-line bg-white/[0.02] text-white/60 transition hover:bg-white/[0.06]"
                  >
                    <MinusIcon />
                  </button>
                  <span className="w-5 text-center text-[13px] tabular-nums text-white">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Povećaj količinu"
                    className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-line bg-white/[0.02] text-white/60 transition hover:bg-white/[0.06]"
                  >
                    <PlusIcon />
                  </button>
                </div>

                <div className="justify-self-end text-right text-[13px] font-semibold tabular-nums text-white">
                  {(item.qty * parseFloat(item.unit.replace(",", ".").replace(" KM", ""))).toFixed(2).replace(".", ",")} KM
                </div>

                <button
                  type="button"
                  aria-label="Ukloni stavku"
                  className="inline-flex h-7 w-7 items-center justify-center justify-self-end rounded-md border border-line bg-white/[0.02] text-white/50 transition hover:border-red-400/30 hover:text-red-300"
                >
                  <CloseIcon />
                </button>
              </li>
            ))}
          </ul>

          {/* Promo strip */}
          <div className="mx-5 my-3 flex items-center justify-between rounded-xl border border-accent/20 bg-accent/[0.06] px-3 py-2">
            <div className="flex items-center gap-2 text-[12px] text-white">
              <span className="rounded-md bg-accent/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                Akcija
              </span>
              Drugi Milka popust −20% — automatski primijenjeno
            </div>
            <CheckIcon className="text-accent" />
          </div>

          {/* Totals */}
          <div className="border-t border-white/[0.06] bg-white/[0.01] px-5 py-4">
            <div className="grid grid-cols-2 gap-3 text-[12px]">
              <div className="flex items-center justify-between text-muted">
                <span>Stavke</span>
                <span className="tabular-nums text-white">{liveItems.length}</span>
              </div>
              <div className="flex items-center justify-between text-muted">
                <span>Popusti</span>
                <span className="tabular-nums text-accent">−0,44 KM</span>
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-[11px] uppercase tracking-[0.14em] text-muted">Ukupno</span>
              <span className="text-[22px] font-semibold tabular-nums text-white">
                {(total - 0.44).toFixed(2).replace(".", ",")} KM
              </span>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                className="flex-1 rounded-xl border border-line bg-white/[0.03] py-3 text-[13px] font-medium text-white/80 transition hover:bg-white/[0.06]"
              >
                Spasi listu
              </button>
              <button
                type="button"
                className="flex-1 rounded-xl bg-accent py-3 text-[13px] font-semibold text-ink-950 transition hover:bg-accent-400"
              >
                Plati i izađi
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
