import { Link } from "@tanstack/react-router";
import { ArrowLeft, FileClock } from "lucide-react";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

/** Draft legal page shell. Content must be reviewed before publishing. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="bg-background">
        <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-secondary hover:underline focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
          >
            <ArrowLeft aria-hidden className="size-4" /> Voltar para a página inicial
          </Link>
          <h1 className="mt-6 text-4xl text-primary sm:text-5xl">{title}</h1>
          <div
            role="note"
            className="mt-6 flex gap-3 rounded-2xl border border-secondary/25 bg-accent/25 p-4 text-sm text-foreground"
          >
            <FileClock aria-hidden className="mt-0.5 size-5 shrink-0 text-secondary" />
            <p>
              Documento em preparação. Este texto é provisório e será revisado antes da publicação
              do site.
            </p>
          </div>
          <div className="mt-8 space-y-4 text-base leading-relaxed text-foreground/85 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:text-primary">
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
