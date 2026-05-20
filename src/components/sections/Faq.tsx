"use client";

import { useState } from "react";
import { ChevronDownIcon } from "../Icons";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";

const QUESTIONS: { q: string; a: string }[] = [
  {
    q: "Da li KorpaGo zamjenjuje postojeće kase?",
    a: "Ne nužno. Prva verzija je zamišljena kao dodatni sistem koji može smanjiti opterećenje na kase i poboljšati iskustvo kupaca.",
  },
  {
    q: "Da li sistem radi sa svim proizvodima?",
    a: "U MVP fazi sistem se trenira i testira na ograničenom katalogu proizvoda. Cilj je postepeno proširenje baze artikala.",
  },
  {
    q: "Da li je potreban novi tip kolica?",
    a: "Ne mora. Početni koncept može raditi kao modul koji se montira na postojeća kolica.",
  },
  {
    q: "Da li se KorpaGo može povezati sa POS sistemom?",
    a: "Dugoročni cilj je integracija sa postojećim POS i inventory sistemima trgovine.",
  },
  {
    q: "Da li je proizvod već dostupan?",
    a: "KorpaGo je trenutno u MVP/prototype fazi i traži prve pilot partnere.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeader
          eyebrow="FAQ"
          title="Najčešća pitanja."
          description="Sažeti odgovori na pitanja koja najčešće dolaze od trgovina i operativnih timova."
          align="center"
        />

        <div className="mx-auto mt-14 max-w-3xl">
          <ul className="space-y-3">
            {QUESTIONS.map((item, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={item.q} delay={0.04 * i} as="li">
                  <div
                    className={`overflow-hidden rounded-2xl border bg-gradient-to-b from-white/[0.03] to-white/[0.005] transition ${
                      isOpen ? "border-accent/25" : "border-line"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left sm:px-7"
                    >
                      <span className="text-[15px] font-medium text-white sm:text-base">
                        {item.q}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-white/[0.02] text-white/70 transition ${
                          isOpen ? "rotate-180 border-accent/30 text-accent" : ""
                        }`}
                      >
                        <ChevronDownIcon />
                      </span>
                    </button>
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-6 pt-0 text-[14px] leading-relaxed text-white/70 sm:px-7">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
