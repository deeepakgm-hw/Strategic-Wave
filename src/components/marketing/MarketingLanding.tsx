import Link from "next/link";
import { MarketingFooter } from "./MarketingFooter";
import { MarketingNav } from "./MarketingNav";
import { MarketingRevealObserver } from "./MarketingRevealObserver";

export function MarketingLanding() {
  return (
    <div className="sw-marketing">
      <a className="skip" href="#top">
        Skip to content
      </a>
      <div className="noise" />
      <MarketingNav />
      <MarketingRevealObserver />

      <main id="top">
        <header className="hero wrap">
          <div className="hero-content">
            <div className="kicker mono">
              <span className="pulse" /> Customer loyalty, reimagined
            </div>
            <h1>
              MAKE
              <br />
              <span className="stroke">EVERY</span>
              <br />
              <span className="soft">VISIT.</span>
              <br />
              MATTER
              <span className="soft" aria-hidden="true">
                ↗
              </span>
            </h1>
            <p className="hero-copy">
              The growth platform for local businesses. Give customers a digital
              card they love keeping — and give them a reason to come back.
            </p>
            <div className="hero-actions">
              <a className="btn" href="#platform">
                Explore the platform <span>↘</span>
              </a>
              <a className="underlink" href="#how">
                See how it works
              </a>
            </div>
          </div>

          <div
            className="hero-art"
            aria-label="StrategicWave digital loyalty pass illustration"
          >
            <div className="halo">
              <span className="halo-dot" />
              <span className="halo-dot orange" />
            </div>
            <div className="pass-card">
              <div className="pass-top">
                <span className="pass-brand">strategicwave.</span>
                <span className="pass-chip">✳</span>
              </div>
              <div className="pass-title">
                THE
                <br />
                LOCAL CLUB.
              </div>
              <div className="pass-bottom">
                <div className="pass-points">
                  <span>MEMBER REWARDS</span>
                  <strong>420 PTS</strong>
                </div>
                <div className="pass-code" />
              </div>
            </div>
            <div className="float-note one">
              <small>Customer reward</small>
              <strong>+50 points ↗</strong>
            </div>
            <div className="float-note two">
              <small>Next reward unlocked</small>
              <strong>₹100 OFF</strong>
            </div>
          </div>

          <div className="hero-foot">
            <span>01 / Built for independent business</span>
            <span>One card. More reasons to return.</span>
            <span>India · Everywhere</span>
          </div>
          <div className="scroll-cue">SCROLL TO DISCOVER</div>
        </header>

        <div className="marquee">
          <div className="marquee-track">
            <span>LOYALTY THAT LIVES IN THEIR WALLET</span>
            <b>✳</b>
            <span>REWARDS THAT BRING THEM BACK</span>
            <b>✳</b>
            <span>GROWTH FOR THE LOCAL ECONOMY</span>
            <b>✳</b>
            <span>LOYALTY THAT LIVES IN THEIR WALLET</span>
            <b>✳</b>
            <span>REWARDS THAT BRING THEM BACK</span>
            <b>✳</b>
            <span>GROWTH FOR THE LOCAL ECONOMY</span>
            <b>✳</b>
          </div>
        </div>

        <section className="paper" id="why">
          <div className="wrap">
            <div className="section-top reveal">
              <div>
                <div className="section-index mono">01 / The opportunity</div>
                <h2>
                  Big-brand loyalty.
                  <br />
                  Local-business heart.
                </h2>
              </div>
              <p className="section-intro">
                Your favourite local places deserve the tools to build lasting
                customer relationships — without enterprise complexity.
              </p>
            </div>
            <div className="story-grid reveal">
              <div className="story-label">A better way to grow ↘</div>
              <p className="story-copy">
                A great business isn&apos;t built on one visit. It&apos;s built
                on the <em>next visit</em>, and the one after that.
                StrategicWave helps make those moments happen.
              </p>
            </div>
            <div className="problem-cards reveal">
              <article className="problem">
                <span className="n">01 / THE GAP</span>
                <div>
                  <h3>Customers forget.</h3>
                  <p>
                    Paper cards get lost. Offers disappear in crowded inboxes.
                    Loyalty should be easier to keep.
                  </p>
                </div>
              </article>
              <article className="problem">
                <span className="n">02 / THE GAP</span>
                <div>
                  <h3>Marketing feels hard.</h3>
                  <p>
                    Small businesses need simple tools to reach customers
                    without managing complicated campaigns.
                  </p>
                </div>
              </article>
              <article className="problem">
                <span className="n">03 / THE GAP</span>
                <div>
                  <h3>Growth is hard to see.</h3>
                  <p>
                    Owners need a clearer picture of repeat visits, rewards and
                    what brings customers back.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="solution" id="platform">
          <div className="wrap">
            <div className="section-top reveal">
              <div>
                <div className="section-index mono">
                  02 / One connected platform
                </div>
                <h2>
                  Every part of
                  <br />
                  loyalty. In sync.
                </h2>
              </div>
              <p className="section-intro">
                A simple experience for customers. A powerful growth toolkit for
                the businesses behind their favourite places.
              </p>
            </div>
            <div className="solution-grid reveal">
              <article className="feature">
                <div className="symbol">▣</div>
                <span className="num mono">WAVE / 01</span>
                <h3>WavePass</h3>
                <p>
                  Your brand, in their wallet. Create digital membership cards
                  for Apple Wallet and Google Wallet with live loyalty details.
                </p>
              </article>
              <article className="feature">
                <div className="symbol">✳</div>
                <span className="num mono">WAVE / 02</span>
                <h3>WaveRewards</h3>
                <p>
                  Points, stamps, tiers and special offers. Build a reward
                  programme that fits the way your business works.
                </p>
              </article>
              <article className="feature">
                <div className="symbol">↔</div>
                <span className="num mono">WAVE / 03</span>
                <h3>WaveConnect</h3>
                <p>
                  Connect supported billing and POS systems to record eligible
                  purchases and award rewards with less manual effort.
                </p>
              </article>
              <article className="feature">
                <div className="symbol">◉</div>
                <span className="num mono">WAVE / 04</span>
                <h3>WaveNotify</h3>
                <p>
                  Send timely, relevant updates — from reward reminders to
                  thoughtful offers — with customer preferences at the centre.
                </p>
              </article>
              <article className="feature">
                <div className="symbol">⌁</div>
                <span className="num mono">WAVE / 05</span>
                <h3>WaveInsights</h3>
                <p>
                  Understand enrolments, repeat visits, redemptions and campaign
                  performance through a clear business dashboard.
                </p>
              </article>
              <article className="feature">
                <div className="symbol">↗</div>
                <span className="num mono">WAVE / 06</span>
                <h3>WaveGrowth</h3>
                <p>
                  Turn customer understanding into action with practical
                  segments, campaign tools and smarter retention workflows.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="how" id="how">
          <div className="wrap">
            <div className="section-top reveal">
              <div>
                <div className="section-index mono">03 / The experience</div>
                <h2>
                  From first hello
                  <br />
                  to next visit.
                </h2>
              </div>
              <p className="section-intro">
                A connected journey that makes joining, earning and returning
                feel natural.
              </p>
            </div>
            <div className="steps reveal">
              <article className="step">
                <span className="n">STEP 01</span>
                <h3>Set up your club.</h3>
                <p>
                  The business creates its profile, chooses a reward programme
                  and designs its branded pass.
                </p>
              </article>
              <article className="step">
                <span className="n">STEP 02</span>
                <h3>Invite customers in.</h3>
                <p>
                  Customers scan a QR code, join the programme and add their
                  pass to a supported mobile wallet.
                </p>
              </article>
              <article className="step">
                <span className="n">STEP 03</span>
                <h3>Reward real visits.</h3>
                <p>
                  Eligible purchases arrive from supported, connected billing
                  systems and the loyalty engine calculates rewards.
                </p>
              </article>
              <article className="step">
                <span className="n">STEP 04</span>
                <h3>Give them a reason.</h3>
                <p>
                  Relevant offers and reward updates help customers stay
                  connected and choose to return.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="film" id="film">
          <div className="wrap">
            <div className="section-top reveal">
              <div>
                <div className="section-index mono">The film</div>
                <h2>
                  See it in
                  <br />
                  45 seconds.
                </h2>
              </div>
              <p className="section-intro">
                From the first visit to the next one: how StrategicWave turns
                occasional customers into regulars.
              </p>
            </div>
            <div className="film-frame reveal">
              <video
                controls
                preload="metadata"
                playsInline
                poster="/StrategicWave_thumbnail_lockup.jpg"
              >
                <source
                  src="/StrategicWave_45s_1920x1080.mp4"
                  type="video/mp4"
                />
                Your browser can’t play this video.
              </video>
            </div>
            <div className="film-caption">
              Concept film. Interface and figures are illustrative.
            </div>
          </div>
        </section>

        <section className="demo">
          <div className="wrap">
            <div className="section-top reveal">
              <div>
                <div className="section-index mono">04 / Business console</div>
                <h2>
                  Know your regulars.
                  <br />
                  Grow with intention.
                </h2>
              </div>
              <p className="section-intro">
                A preview of the business experience: the signals that help
                owners understand their loyalty programme.
              </p>
            </div>
            <div className="demo-shell reveal">
              <div className="demo-top">
                <span>◈ STRATEGICWAVE / BUSINESS CONSOLE</span>
                <span>● DEMO ENVIRONMENT</span>
              </div>
              <div className="demo-body">
                <aside className="demo-side">
                  <div className="demo-logo">
                    strategic<span>wave.</span>
                  </div>
                  <div className="side-link active">◫ &nbsp; Overview</div>
                  <div className="side-link">◎ &nbsp; Customers</div>
                  <div className="side-link">✳ &nbsp; Rewards</div>
                  <div className="side-link">↗ &nbsp; Campaigns</div>
                  <div className="side-link">⌁ &nbsp; Insights</div>
                </aside>
                <div className="demo-main">
                  <div className="demo-welcome">
                    <div>
                      <h3>Good morning, The Daily Grind.</h3>
                      <p>HERE&apos;S YOUR LOYALTY PULSE.</p>
                    </div>
                    <span className="demo-pill">SAMPLE BUSINESS DATA</span>
                  </div>
                  <div className="metrics">
                    <div className="metric">
                      <small>Members</small>
                      <strong>1,248</strong>
                      <em>↑ 12.4% this month</em>
                    </div>
                    <div className="metric">
                      <small>Returning customers</small>
                      <strong>64%</strong>
                      <em>↑ 8.0% this month</em>
                    </div>
                    <div className="metric">
                      <small>Rewards redeemed</small>
                      <strong>386</strong>
                      <em>Across active members</em>
                    </div>
                  </div>
                  <div className="demo-lower">
                    <div className="panel">
                      <h4>Customer visits / This week</h4>
                      <div className="chart">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="chart-labels">
                        <span>MON</span>
                        <span>TUE</span>
                        <span>WED</span>
                        <span>THU</span>
                        <span>FRI</span>
                        <span>SAT</span>
                        <span>SUN</span>
                      </div>
                    </div>
                    <div className="panel">
                      <h4>Popular rewards</h4>
                      <div className="reward-row">
                        <span className="reward-icon">✳</span>
                        <div>
                          <strong>Free coffee</strong>
                          <small>142 redemptions</small>
                        </div>
                      </div>
                      <div className="reward-row">
                        <span className="reward-icon">↗</span>
                        <div>
                          <strong>₹100 off</strong>
                          <small>96 redemptions</small>
                        </div>
                      </div>
                      <div className="reward-row">
                        <span className="reward-icon">◉</span>
                        <div>
                          <strong>Extra points</strong>
                          <small>71 redemptions</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="demo-caption">
              * Illustrative interface and sample figures. Not live business
              data.
            </div>
          </div>
        </section>

        <section className="wallet-section" id="wallet">
          <div className="wrap wallet-grid">
            <div className="wallet-visual reveal">
              <div className="wallet-orbit" />
              <div className="phone">
                <div className="phone-notch" />
                <div className="phone-time">9:41</div>
                <div className="mini-pass">
                  <strong>the daily grind.</strong>
                  <p>MEMBER REWARDS · EST. 2024</p>
                  <p>YOUR LOCAL CLUB ↗</p>
                </div>
                <div className="phone-info">YOUR MEMBERSHIP</div>
                <div className="phone-reward">
                  <span>Points balance</span>
                  <strong>420 PTS</strong>
                </div>
                <div className="phone-reward">
                  <span>Next reward</span>
                  <strong>₹100 OFF</strong>
                </div>
                <div className="phone-button">VIEW REWARDS ↗</div>
              </div>
            </div>
            <div className="wallet-copy reveal">
              <div className="kicker mono">
                <span className="pulse" /> A place in their pocket
              </div>
              <h2>
                Your loyalty card.
                <br />
                Always within reach.
              </h2>
              <p>
                No more paper punch cards. Give customers a branded digital pass
                they can keep on their phone, check when they need it and use
                when they visit.
              </p>
              <ul className="wallet-bullets">
                <li>Branded passes for Apple Wallet and Google Wallet</li>
                <li>Membership identity and loyalty details</li>
                <li>Pass updates when eligible rewards change</li>
                <li>QR-based customer identification at checkout</li>
              </ul>
              <span className="mono muted">
                ONE BUSINESS · ONE BRANDED EXPERIENCE
              </span>
            </div>
          </div>
        </section>

        <section className="final-cta" id="contact">
          <div className="wrap cta-inner">
            <div>
              <div className="mono">05 / Let&apos;s build local loyalty</div>
              <h2>
                Make your next
                <br />
                visit a little closer.
              </h2>
            </div>
            <Link className="btn" href="/contact">
              Join the early conversation <span>↗</span>
            </Link>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
