import { Fragment } from "react";
import { essay } from "@content/essay";
import type { EssayPage, EssaySection } from "@content/essay-pages";
import { cn } from "@/lib/utils";
import { CtaBand } from "./cta-band";
import { PageHero } from "./page-hero";
import { ButtonLink } from "./ui/button";
import { Container, Section } from "./ui/section";

/** Turns [words](/address) inside a sentence into a link. */
function Linked({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!match) return <Fragment key={i}>{part}</Fragment>;
    return (
      <a key={i} href={match[2]} className="font-semibold underline decoration-signal-deep decoration-2 underline-offset-4">
        {match[1]}
      </a>
    );
  });
}

function Items({ style, items }: Pick<EssaySection, "style" | "items">) {
  if (style === "cards") {
    return (
      <ul className="mt-6 grid gap-5 md:grid-cols-3">
        {items.map((item, i) => (
          <li key={i} className={cn("border-[3px] border-ink p-5 shadow-comic", i === 0 ? "bg-spark" : "bg-white")}>
            <h3 className="text-[1.9rem] leading-none">{item.lead}</h3>
            <p className="mt-3 leading-relaxed first-letter:uppercase">
              <Linked text={item.text} />
            </p>
          </li>
        ))}
      </ul>
    );
  }

  const numbered = style === "numbered";
  const List = numbered ? "ol" : "ul";
  return (
    <List className="mt-6 space-y-4">
      {items.map((item, i) => (
        <li key={i} className="flex gap-4 text-[1.05rem] leading-relaxed">
          {numbered ? (
            <span
              aria-hidden
              className="flex size-9 shrink-0 items-center justify-center border-[3px] border-ink bg-spark pt-0.5 font-display text-[1.3rem] leading-none shadow-comic-sm"
            >
              {i + 1}
            </span>
          ) : (
            <span aria-hidden className="mt-2.5 size-2.5 shrink-0 bg-signal-deep" />
          )}
          <p className={cn(numbered && "pt-1")}>
            {item.lead && <strong className="font-bold">{item.lead} </strong>}
            <Linked text={item.text} />
          </p>
        </li>
      ))}
    </List>
  );
}

/** The Guidelines and Awards pages of the essay competition. Wording lives in content/essay-pages.ts. */
export function EssayPageView({ page, other }: { page: EssayPage; other: { label: string; href: string } }) {
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title}>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/essay-competition" variant="white">
            The prompts
          </ButtonLink>
          <ButtonLink href={other.href} variant="spark">
            {other.label}
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="deep" labelledBy="page-title">
        <Container className="max-w-4xl space-y-10">
          {page.sections.map((s) => (
            <section
              key={s.heading}
              data-reveal
              className="on-paper border-4 border-ink bg-paper p-6 text-ink shadow-comic-red sm:p-10"
            >
              <h2 className="text-[clamp(2rem,4.4vw,2.75rem)] leading-none">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-5 text-[1.05rem] leading-relaxed">
                  <Linked text={p} />
                </p>
              ))}
              {s.items.length > 0 && <Items style={s.style} items={s.items} />}
              {s.after.map((p) => (
                <p key={p} className="mt-6 border-[3px] border-ink bg-tape px-4 py-3 font-semibold">
                  <Linked text={p} />
                </p>
              ))}
            </section>
          ))}

          <div data-reveal className="flex flex-wrap items-center gap-5 pt-6">
            <p className="w-full font-marker text-lg text-spark sm:w-auto sm:pr-2">Ready to write?</p>
            {essay.signups.map((s) => (
              <ButtonLink key={s.href} href={s.href}>
                {s.label}
              </ButtonLink>
            ))}
          </div>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
