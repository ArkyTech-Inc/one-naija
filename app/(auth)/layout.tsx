import type { ReactNode } from "react";
import { SkipLink } from "@/components/layout/skip-link";
import { Wordmark } from "@/components/layout/wordmark";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <header className="border-b border-border bg-canvas">
        <Container className="flex items-center justify-between gap-4 py-3">
          <Wordmark />
          <TextLink href={routes.home}>Back to home</TextLink>
        </Container>
      </header>
      <main id="main" className="flex-1">
        <Container className="py-12 sm:py-16 lg:py-24">{children}</Container>
      </main>
      <footer className="border-t border-border">
        <Container className="py-6 text-sm text-text-muted">
          One Naija is in development. Authentication has not been built yet.
        </Container>
      </footer>
    </>
  );
}
