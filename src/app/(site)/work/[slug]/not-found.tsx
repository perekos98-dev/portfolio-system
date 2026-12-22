import { PageTransition } from "@/components/motion/PageTransition";
import { TextLink } from "@/components/TextLink";

export default function CaseNotFound() {
  return (
    <PageTransition>
      <main className="col-start-1 row-start-1 min-h-screen min-w-0">
        <div className="mx-auto flex w-full max-w-page flex-col items-start gap-6 px-4 pt-8 md:px-8">
          <h1 className="text-heading font-light text-ink">Page not found</h1>
          <p className="text-body text-ink">There is no published case at this address.</p>
          <TextLink href="/work">← All works</TextLink>
        </div>
      </main>
    </PageTransition>
  );
}
