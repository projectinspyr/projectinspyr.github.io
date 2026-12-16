import { notFound } from "next/navigation";
import { essay } from "@content/essay";
import { CtaBand } from "@/components/cta-band";
import { EssayDetails } from "@/components/essay-details";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: essay.meta.title,
  description: essay.meta.description,
  path: "/essay-competition",
});

export default function EssayCompetitionPage() {
  if (!essay.show) notFound();

  return (
    <>
      <PageHero eyebrow={essay.eyebrow} title={essay.title} intro={essay.intro}>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/essay-competition/guidelines">Guidelines</ButtonLink>
          <ButtonLink href="/essay-competition/awards" variant="spark">
            Awards
          </ButtonLink>
        </div>
      </PageHero>
      <EssayDetails />
      <CtaBand />
    </>
  );
}
