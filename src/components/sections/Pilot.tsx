"use client";

import { useState } from "react";
import { ArrowRightIcon, CheckIcon, MailIcon } from "../Icons";
import { Reveal } from "../Reveal";

type FormState = {
  name: string;
  company: string;
  email: string;
  stores: string;
  message: string;
};

const EMPTY: FormState = {
  name: "",
  company: "",
  email: "",
  stores: "",
  message: "",
};

export function Pilot() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [submitted, setSubmitted] = useState(false);

  const onChange = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="pilot" className="relative py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-10 h-[280px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(34,197,94,0.12)_0%,transparent_60%)]" />
      </div>

      <div className="container-page">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <div className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Pilot program
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 text-balance font-display text-display-lg font-semibold text-white">
                Tražimo prve pilot partnere.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
                KorpaGo je u ranoj fazi razvoja. Otvoreni smo za razgovore sa
                marketima, trgovinama i retail partnerima koji žele testirati
                novu generaciju kupovine.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 space-y-3">
                <PointRow text="Diskretan pilot u jednom marketu" />
                <PointRow text="Tehnička podrška tokom cijelog testa" />
                <PointRow text="Zajednička analiza rezultata i sljedećih koraka" />
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex items-center gap-3 rounded-xl border border-line bg-white/[0.02] p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-accent">
                  <MailIcon />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-muted">
                    Direktan kontakt
                  </div>
                  <a
                    href="mailto:hello@korpago.ba"
                    className="text-[14px] font-medium text-white hover:text-accent"
                  >
                    hello@korpago.ba
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="relative rounded-2xl border border-line bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 shadow-card sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-muted">
                    Kontakt forma
                  </div>
                  <h3 className="mt-1 text-[18px] font-semibold tracking-tight text-white">
                    Kontaktiraj nas za pilot
                  </h3>
                </div>
                <div className="hidden items-center gap-2 rounded-full border border-line bg-white/[0.02] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-muted sm:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Odgovaramo u 48h
                </div>
              </div>

              {submitted ? (
                <SuccessState onReset={() => { setForm(EMPTY); setSubmitted(false); }} />
              ) : (
                <form onSubmit={onSubmit} className="space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      id="name"
                      label="Ime i prezime"
                      value={form.name}
                      onChange={onChange("name")}
                      required
                      autoComplete="name"
                    />
                    <Field
                      id="company"
                      label="Kompanija"
                      value={form.company}
                      onChange={onChange("company")}
                      required
                      autoComplete="organization"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      id="email"
                      label="Email"
                      type="email"
                      value={form.email}
                      onChange={onChange("email")}
                      required
                      autoComplete="email"
                    />
                    <Field
                      id="stores"
                      label="Broj poslovnica"
                      value={form.stores}
                      onChange={onChange("stores")}
                      inputMode="numeric"
                      placeholder="npr. 4"
                    />
                  </div>
                  <Field
                    id="message"
                    label="Poruka"
                    value={form.message}
                    onChange={onChange("message")}
                    textarea
                    placeholder="Recite nam ukratko o vašoj trgovini i očekivanjima od pilota."
                  />

                  <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[12px] text-muted">
                      Slanjem prihvatate da vas kontaktiramo isključivo u vezi pilota.
                    </p>
                    <button type="submit" className="btn-primary">
                      Pošalji upit
                      <ArrowRightIcon />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PointRow({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
        <CheckIcon className="h-3 w-3" />
      </span>
      <span className="text-[14px] text-white/80">{text}</span>
    </div>
  );
}

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  placeholder?: string;
  inputMode?: "numeric" | "text" | "email" | "decimal" | "tel" | "url" | "none" | "search";
  autoComplete?: string;
};

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  required,
  textarea,
  placeholder,
  inputMode,
  autoComplete,
}: FieldProps) {
  const baseClasses =
    "peer w-full rounded-xl border border-line bg-ink-900/60 px-4 pb-3 pt-6 text-[14px] text-white placeholder:text-white/30 transition focus:border-accent/40 focus:bg-ink-900 focus:outline-none";

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-[10px] uppercase tracking-[0.14em] text-muted"
      >
        {label}
        {required && <span className="ml-0.5 text-accent">*</span>}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          rows={4}
          className={`${baseClasses} resize-none`}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          inputMode={inputMode}
          autoComplete={autoComplete}
          className={baseClasses}
        />
      )}
    </div>
  );
}

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 py-8 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
        <CheckIcon className="h-5 w-5" />
      </div>
      <div>
        <h4 className="text-[16px] font-semibold text-white">Hvala — upit je zaprimljen.</h4>
        <p className="mt-1 text-[13px] text-white/60">
          Javljamo se u narednih 48 sati sa konkretnim prijedlogom za pilot.
        </p>
      </div>
      <button
        type="button"
        onClick={onReset}
        className="mt-2 text-[12px] font-medium uppercase tracking-[0.14em] text-muted underline-offset-4 hover:text-white hover:underline"
      >
        Pošalji novi upit
      </button>
    </div>
  );
}
