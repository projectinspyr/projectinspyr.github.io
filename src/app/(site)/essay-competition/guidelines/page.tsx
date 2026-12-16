import { notFound } from "next/navigation";
import { essay } from "@content/essay";
import { essayGuidelines } from "@content/essay-pages";
import { EssayPageView } from "@/components/essay-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: essayGuidelines.meta.title,
  description: essayGuidelines.meta.description,
  path: "/essay-competition/guidelines",
});

export default function EssayGuidelinesPage() {
  if (!essay.show) notFound();

  return <EssayPageView page={essayGuidelines} other={{ label: "Awards", href: "/essay-competition/awards" }} />;
}
