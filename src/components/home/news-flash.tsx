import { newsFlash } from "@content/bulletin";
import { essay } from "@content/essay";
import { ButtonLink } from "../ui/button";
import { Marquee } from "./marquee";

/** A temporary flash between the pinned note and the posters. Switched off in /keystatic (Bulletin board). */
export function NewsFlash() {
  if (!newsFlash) return null;

  const ticker = ["News flash!", newsFlash.line];

  return (
    <section aria-labelledby="news-flash-title" className="relative">
      <div aria-hidden>
        <Marquee items={ticker} tone="red" />
      </div>

      <div className="relative isolate overflow-hidden bg-signal px-4 pb-20 pt-10 sm:px-6">
        <div aria-hidden className="sunburst absolute left-1/2 top-1/2 -z-10 aspect-square w-[max(220vw,90rem)]" />

        <p className="news-burst relative z-10 mx-auto grid aspect-[5/3] w-64 place-items-center sm:w-80">
          <span aria-hidden className="starburst absolute inset-0 bg-ink" />
          <span aria-hidden className="starburst absolute inset-2 bg-spark" />
          <span className="relative -rotate-6 text-center font-display text-5xl leading-[0.85] tracking-[0.04em] text-ink sm:text-6xl">
            News
            <br />
            flash!
          </span>
        </p>

        <div className="on-paper relative mx-auto -mt-4 max-w-4xl -rotate-1 border-4 border-ink bg-paper px-5 pb-10 pt-10 text-center text-ink shadow-comic-lg sm:px-10">
          <h2 id="news-flash-title" className="text-[clamp(3rem,9vw,5.75rem)] uppercase leading-[0.92] tracking-[0.02em] [text-shadow:4px_4px_0_#ffd100]">
            {newsFlash.title}
          </h2>

          <p className="mt-6 inline-block rotate-2 text-balance border-4 border-ink bg-signal-deep px-5 py-3 text-2xl font-extrabold leading-tight text-white shadow-comic-md sm:px-8 sm:text-4xl">
            {newsFlash.line}
          </p>

          {essay.show && (
            <div className="mt-8">
              <ButtonLink href="/essay-competition" variant="navy">
                Essay competition
              </ButtonLink>
            </div>
          )}
        </div>
      </div>

      <div aria-hidden>
        <Marquee items={ticker} />
      </div>
    </section>
  );
}
