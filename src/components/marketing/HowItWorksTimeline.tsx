const STAGES = [
  {
    step: "01",
    title: "Set up your club",
    description:
      "The business creates its profile, chooses a loyalty programme and prepares its branded pass.",
  },
  {
    step: "02",
    title: "Invite customers in",
    description:
      "Customers scan a QR code, join the programme and add their pass to a supported mobile wallet.",
  },
  {
    step: "03",
    title: "Reward eligible purchases",
    description:
      "Eligible transactions from supported connections are recorded and the loyalty engine calculates rewards.",
  },
  {
    step: "04",
    title: "Build the next visit",
    description:
      "Customers can view their membership and rewards while the business learns what encourages return visits.",
  },
];

export function HowItWorksTimeline() {
  return (
    <section
      id="how"
      className="sw-section sw-section-paper"
      aria-labelledby="how-heading"
    >
      <div className="sw-container">
        <div className="sw-section-header reveal">
          <div>
            <div className="sw-eyebrow text-[#47705a]">
              03 / The experience
            </div>
            <h2 id="how-heading" className="sw-section-heading">
              From first hello to next visit.
            </h2>
          </div>
          <p className="sw-section-lead text-[#4b5e53]">
            A structured four-stage journey designed to feel effortless for
            guests and straightforward for café teams.
          </p>
        </div>

        <div className="sw-timeline reveal">
          {STAGES.map((stage) => (
            <article key={stage.step} className="sw-timeline-step">
              <div className="flex items-center gap-3">
                <span className="sw-step-badge">
                  <span
                    className="h-2 w-2 rounded-full bg-[#d8ff63]"
                    aria-hidden="true"
                  />
                  STAGE {stage.step}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.03em] text-[#12231c]">
                {stage.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4b5e53]">
                {stage.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
