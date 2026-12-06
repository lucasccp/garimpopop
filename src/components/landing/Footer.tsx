import { Link } from "@tanstack/react-router";
import { Instagram, Mail } from "lucide-react";
import { landingConfig } from "@/config/landing";

const linkClass =
  "rounded-sm text-primary-foreground/80 underline-offset-4 transition-colors hover:text-primary-foreground hover:underline focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-accent";

export function Footer() {
  const { instagram, contactEmail } = landingConfig.links;
  return (
    <footer className="bg-primary pb-[calc(6rem+env(safe-area-inset-bottom))] pt-14 text-primary-foreground md:pb-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_1fr_1fr]">
          <div>
            <img
              src="/assets/brand/logo-white.png"
              alt="Garimpo Pop"
              width={1240}
              height={520}
              loading="lazy"
              decoding="async"
              className="h-14 w-auto"
            />
            <p className="mt-4 max-w-xs text-sm text-primary-foreground/75">
              Achados incríveis. Preços melhores.
            </p>
          </div>
          <nav aria-label="Informações legais">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-accent">
              Transparência
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link to="/privacidade" className={linkClass}>
                  Política de privacidade
                </Link>
              </li>
              <li>
                <Link to="/termos" className={linkClass}>
                  Termos de uso
                </Link>
              </li>
              <li>
                <Link to="/afiliados" className={linkClass}>
                  Transparência sobre links de afiliados
                </Link>
              </li>
            </ul>
          </nav>
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-accent">
              Fale com a gente
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail aria-hidden className="size-4 text-accent" />
                {contactEmail ? (
                  <a href={`mailto:${contactEmail}`} className={linkClass}>
                    {contactEmail}
                  </a>
                ) : (
                  <span className="text-primary-foreground/70">Contato em breve</span>
                )}
              </li>
              <li className="flex items-center gap-2">
                <Instagram aria-hidden className="size-4 text-accent" />
                {instagram ? (
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Instagram<span className="sr-only"> (abre em nova aba)</span>
                  </a>
                ) : (
                  <span className="text-primary-foreground/70">Instagram em breve</span>
                )}
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-primary-foreground/10 pt-6 text-xs leading-relaxed text-primary-foreground/70">
          <p>
            Preços, cupons e disponibilidade são definidos pelas lojas e podem mudar a qualquer
            momento. Confira sempre as condições na página da loja antes de comprar. O Garimpo Pop
            poderá receber comissões por compras realizadas através de links de afiliados.
          </p>
          <p className="mt-3">© {new Date().getFullYear()} Garimpo Pop.</p>
        </div>
      </div>
    </footer>
  );
}
