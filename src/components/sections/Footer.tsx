import { Logo } from "../Logo";
import { MailIcon } from "../Icons";

const LINKS = [
  { href: "#kako-radi", label: "Kako radi" },
  { href: "#pilot", label: "Pilot program" },
  { href: "mailto:hello@korpago.ba", label: "Kontakt" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="container-page py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/60">
              Pametna shopping kolica za bržu kupovinu bez čekanja.
            </p>
            <div className="mt-5 flex items-center gap-2 text-[12px] text-muted">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              MVP · Tražimo pilot partnere
            </div>
          </div>

          <div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-muted">Linkovi</div>
            <ul className="mt-4 space-y-2">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[14px] text-white/75 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-muted">Kontakt</div>
            <a
              href="mailto:hello@korpago.ba"
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-line bg-white/[0.02] px-3 py-2 text-[14px] text-white transition hover:border-white/15"
            >
              <MailIcon className="text-accent" />
              hello@korpago.ba
            </a>
            <p className="mt-4 text-[12px] leading-relaxed text-white/45">
              Sjedište: BiH · Region: Balkan
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-[12px] text-white/45">
            © 2026 KorpaGo. Sva prava zadržana.
          </p>
          <p className="text-[12px] text-white/40">
            Uzmi. Ubaci. Idi.
          </p>
        </div>
      </div>
    </footer>
  );
}
