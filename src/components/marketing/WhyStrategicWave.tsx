const OUTCOMES = [
  {
    num: "01",
    title: "Stay memorable.",
    description: "Give customers a membership experience worth keeping.",
  },
  {
    num: "02",
    title: "Reward the relationship.",
    description: "Make loyalty clear, useful and easy to understand.",
  },
  {
    num: "03",
    title: "See what brings them back.",
    description:
      "Use practical insights to make better retention decisions.",
  },
];

export function WhyStrategicWave() {
  return (
    <section
      className="sw-section sw-section-paper"
      aria-labelledby="outcomes-heading"
    >
      <div className="sw-container">
        <div className="sw-section-header reveal">
          <div>
            <div className="sw-eyebrow text-[#47705a]">
              06 / Business outcomes
            </div>
            <h2 id="outcomes-heading" className="sw-section-heading">
              Big-brand loyalty. Local-business simplicity.
            </h2>
          </div>
          <p className="sw-section-lead text-[#4b5e53]">
            Designed for independent cafés, bakeries, restaurants and local
            businesses that want lasting relationships without enterprise bloat.
          </p>
        </div>

        <div className="grid gap-6 border-t border-[#12231c]/15 pt-10 md:grid-cols-3 reveal">
          {OUTCOMES.map((outcome) => (
            <article
              key={outcome.num}
              className="border-b border-[#12231c]/15 pb-6 md:border-b-0 md:border-r md:pr-6 md:last:border-r-0 md:last:pr-0"
            >
              <span className="font-mono text-xs font-medium tracking-[0.1em] text-[#47705a]">
                OUTCOME / {outcome.num}
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-[#12231c]">
                {outcome.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4b5e53]">
                {outcome.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
