const OPPORTUNITIES = [
  {
    num: "01",
    title: "Customers forget.",
    description:
      "Paper cards get lost and offers disappear. Loyalty should be easier to keep.",
    tag: "Why paper fails",
  },
  {
    num: "02",
    title: "Marketing feels hard.",
    description:
      "Independent businesses need practical ways to engage customers without enterprise complexity.",
    tag: "The complexity gap",
  },
  {
    num: "03",
    title: "Growth is hard to see.",
    description:
      "Owners need a clearer view of memberships, repeat visits, rewards and engagement.",
    tag: "Visibility gap",
  },
];

export function OpportunitySection() {
  return (
    <section
      id="why"
      className="sw-section sw-section-paper"
      aria-labelledby="opportunity-heading"
    >
      <div className="sw-container">
        <div className="sw-section-header reveal">
          <div>
            <div className="sw-eyebrow text-[#47705a]">
              01 / The opportunity
            </div>
            <h2 id="opportunity-heading" className="sw-section-heading">
              Great businesses deserve customers who come back.
            </h2>
          </div>
          <p className="sw-section-lead text-[#4b5e53]">
            A great experience earns the first visit. A thoughtful loyalty
            experience gives customers a reason to return.
          </p>
        </div>

        <div className="sw-opp-rows reveal">
          {OPPORTUNITIES.map((item) => (
            <article key={item.num} className="sw-opp-row">
              <span className="sw-opp-num">{item.num}</span>
              <h3 className="sw-opp-title">{item.title}</h3>
              <p className="sw-opp-desc">{item.description}</p>
              <span className="sw-opp-tag">{item.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
