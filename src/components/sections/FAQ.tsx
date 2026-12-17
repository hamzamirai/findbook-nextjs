import { SectionHeader } from "./HowItWorks";

export default function FAQ({ dict }: { dict: any }) {
  const h = dict.faq;

  return (
    <section id="faq" className="relative py-28">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <SectionHeader kicker={h.kicker} title={h.title} />

        <div className="mt-12 flex flex-col gap-3">
          {h.items.map((item: { q: string; a: string }) => (
            <details key={item.q} className="glass-card group rounded-2xl p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <h3 className="text-display text-lg font-semibold">{item.q}</h3>
                <span
                  aria-hidden
                  className="text-2xl leading-none text-brand-glow transition-transform group-open:rotate-45 dark:text-brand-gold"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-foreground/75">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
