import { notFound } from "next/navigation";
import { essay } from "@content/essay";
import { essayAwards } from "@content/essay-pages";
import { EssayPageView } from "@/components/essay-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: essayAwards.meta.title,
  description: essayAwards.meta.description,
  path: "/essay-competition/awards",
});

export default function EssayAwardsPage() {
  if (!essay.show) notFound();

  return <EssayPageView page={essayAwards} other={{ label: "Guidelines", href: "/essay-competition/guidelines" }} />;
}
