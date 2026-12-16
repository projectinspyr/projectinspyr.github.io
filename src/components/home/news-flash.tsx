import { newsFlash } from "@content/bulletin";

/** A temporary flash under the bulletin board. Switched off in /keystatic (Bulletin board). */
export function NewsFlash() {
  if (!newsFlash) return null;

  return (
    <section aria-labelledby="news-flash-title" className="border-t-4 border-ink bg-signal px-4 pb-14 pt-16 sm:px-6">
      <div className="on-paper relative mx-auto max-w-3xl rotate-1 border-4 border-ink bg-paper px-6 pb-9 pt-14 text-center text-ink shadow-comic-lg sm:px-12">
        <p className="absolute -top-6 left-1/2 flex -translate-x-1/2 -rotate-3 items-center gap-3 whitespace-nowrap border-4 border-ink bg-spark px-5 pb-1 pt-2 font-display text-3xl tracking-[0.08em] shadow-comic">
          <span aria-hidden className="size-3 rounded-full border-2 border-ink bg-signal motion-safe:animate-pulse" />
          News flash!
        </p>

        <h2 id="news-flash-title" className="text-[clamp(2.25rem,6vw,3.5rem)] uppercase leading-none tracking-[0.03em]">
          {newsFlash.title}
        </h2>

        <p className="mt-3 text-balance text-xl font-extrabold leading-snug text-signal-ink sm:text-3xl">{newsFlash.line}</p>
      </div>
    </section>
  );
}
