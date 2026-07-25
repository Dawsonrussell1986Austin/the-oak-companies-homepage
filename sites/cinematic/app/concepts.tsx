import Image from "next/image";

function Wordmark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span
      className={`oak-lockup${inverse ? " oak-lockup--inverse" : ""}`}
      role="img"
      aria-label="The Oak Companies"
    >
      <span className="oak-mark" aria-hidden="true">
        <Image
          className={`oak-wordmark${inverse ? " oak-wordmark--inverse" : ""}`}
          src="/assets/oak-wordmark.png"
          alt=""
          width={1920}
          height={932}
          unoptimized
        />
        <span className="oak-word-the">The</span>
      </span>
      <span className="oak-word-companies" aria-hidden="true">
        Companies
      </span>
    </span>
  );
}

function Arrow() {
  return <span className="arrow-glyph" aria-hidden="true">↗︎</span>;
}

const oakWebsite = "https://www.oakrepartners.com";

function NavDropdown({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="nav-dropdown-shell">
      <button className="nav-dropdown-trigger" type="button" aria-haspopup="true">
        {label}
        <span className="nav-chevron" aria-hidden="true">
          ↓
        </span>
      </button>
      <div className="nav-dropdown-panel">{children}</div>
    </div>
  );
}

function MobileNavGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <details className="mobile-navigation-group">
      <summary>
        {label}
        <span aria-hidden="true">+</span>
      </summary>
      <div className="mobile-navigation-submenu">{children}</div>
    </details>
  );
}

function Header({ inverse = false }: { inverse?: boolean }) {
  return (
    <header className={`oak-header${inverse ? " oak-header--inverse" : ""}`}>
      <a className="brand-link" href="#top" aria-label="The Oak Companies home">
        <Wordmark inverse={inverse} />
      </a>
      <span aria-hidden="true" />
      <nav className="oak-nav" aria-label="Primary navigation">
        <NavDropdown label="Company">
          <a href={`${oakWebsite}/about`} target="_blank" rel="noreferrer">
            About Oak <Arrow />
          </a>
          <a href={`${oakWebsite}/leadership`} target="_blank" rel="noreferrer">
            Leadership <Arrow />
          </a>
          <a href="#oak-purpose">Community purpose</a>
        </NavDropdown>
        <NavDropdown label="Lending">
          <a href={`${oakWebsite}/lending`} target="_blank" rel="noreferrer">
            Lending platform <Arrow />
          </a>
          <a
            href={`${oakWebsite}/lending/bridge`}
            target="_blank"
            rel="noreferrer"
          >
            Bridge lending <Arrow />
          </a>
          <a
            href={`${oakWebsite}/lending/fha-hud`}
            target="_blank"
            rel="noreferrer"
          >
            FHA / HUD lending <Arrow />
          </a>
        </NavDropdown>
        <a
          className="nav-link"
          href={`${oakWebsite}/transactions`}
          target="_blank"
          rel="noreferrer"
        >
          Transactions
        </a>
        <a
          className="nav-link"
          href={`${oakWebsite}/news`}
          target="_blank"
          rel="noreferrer"
        >
          News
        </a>
        <a className="nav-link" href="#oak-contact">
          Contact
        </a>
        <a
          className="investor-login"
          href={`${oakWebsite}/investor-access`}
          target="_blank"
          rel="noreferrer"
        >
          Investor Login <Arrow />
        </a>
      </nav>
      <details className="mobile-navigation">
        <summary>
          Menu <span aria-hidden="true">+</span>
        </summary>
        <div className="mobile-navigation-panel">
          <MobileNavGroup label="Company">
            <a href={`${oakWebsite}/about`} target="_blank" rel="noreferrer">
              About Oak <Arrow />
            </a>
            <a
              href={`${oakWebsite}/leadership`}
              target="_blank"
              rel="noreferrer"
            >
              Leadership <Arrow />
            </a>
            <a href="#oak-purpose">Community purpose</a>
          </MobileNavGroup>
          <MobileNavGroup label="Lending">
            <a href={`${oakWebsite}/lending`} target="_blank" rel="noreferrer">
              Lending platform <Arrow />
            </a>
            <a
              href={`${oakWebsite}/lending/bridge`}
              target="_blank"
              rel="noreferrer"
            >
              Bridge lending <Arrow />
            </a>
            <a
              href={`${oakWebsite}/lending/fha-hud`}
              target="_blank"
              rel="noreferrer"
            >
              FHA / HUD lending <Arrow />
            </a>
          </MobileNavGroup>
          <a
            href={`${oakWebsite}/transactions`}
            target="_blank"
            rel="noreferrer"
          >
            Transactions <Arrow />
          </a>
          <a href={`${oakWebsite}/news`} target="_blank" rel="noreferrer">
            News <Arrow />
          </a>
          <a href="#oak-contact">Contact</a>
          <a
            className="mobile-investor-login"
            href={`${oakWebsite}/investor-access`}
            target="_blank"
            rel="noreferrer"
          >
            Investor Login <Arrow />
          </a>
        </div>
      </details>
    </header>
  );
}

export function ConceptOne() {
  return (
    <div className="concept concept-one" id="top">
      <Header />

      <main>
        <section className="one-hero" aria-labelledby="one-title">
          <div className="hero-kicker">
            <span>Commercial Real Estate Lending</span>
          </div>
          <h1 id="one-title">
            Lending that
            <br />
            moves America
            <br />
            forward.
          </h1>
          <div className="one-hero-footer">
            <p>
              Oak originates, underwrites, and services senior-secured
              commercial real estate loans with institutional discipline.
            </p>
            <a className="text-link" href="#oak-approach">
              Our approach <Arrow />
            </a>
          </div>
        </section>

        <section className="one-manifesto" id="oak-approach">
          <p className="section-label">Our point of view</p>
          <div className="manifesto-copy">
            <h2>Real estate is where communities take shape.</h2>
            <p>
              Oak provides commercial real estate lending for the places where
              people live, work, gather, and grow.
            </p>
          </div>
        </section>

        <section className="one-principles" id="oak-purpose">
          <article>
            <span>01</span>
            <h3>Clarity</h3>
            <p>Direct thinking. Straight answers. A&nbsp;clear path forward.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Agility</h3>
            <p>Responsive lending shaped around real opportunities.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Alignment</h3>
            <p>Relationships built around shared, long-term progress.</p>
          </article>
        </section>

        <section className="one-contact" id="oak-contact">
          <p>Commercial real estate lending</p>
          <h2>Let&apos;s build what comes next.</h2>
          <a
            className="light-button"
            href="mailto:ir@oakrepartners.com?subject=Commercial%20Real%20Estate%20Lending%20Inquiry"
          >
            Connect with Oak <Arrow />
          </a>
        </section>
      </main>

      <Footer inverse />
    </div>
  );
}

export function ConceptTwo() {
  return (
    <div className="concept concept-two" id="top">
      <section className="two-hero" aria-labelledby="two-title">
        <div className="two-backdrop" aria-hidden="true" />
        <Header inverse />
        <div className="two-hero-content">
          <p className="two-eyebrow">Commercial Real Estate Lending</p>
          <h1 id="two-title">
            Built for
            <br />
            what&apos;s next.
          </h1>
          <div className="two-intro">
            <p>
              Responsive, senior-secured real estate financing for the people
              and places moving American communities forward.
            </p>
            <a className="round-link" href="#oak-approach" aria-label="Explore">
              ↓
            </a>
          </div>
        </div>
        <div className="two-rail" aria-label="Oak lending principles">
          <span>Decisive</span>
          <span>Flexible</span>
          <span>Relationship-led</span>
        </div>
      </section>

      <main>
        <section className="two-statement" id="oak-approach">
          <p className="section-label">A lender built for momentum</p>
          <h2>
            Real estate opportunity moves quickly. Oak is built to move with
            it.
          </h2>
          <a className="dark-button" href="#oak-purpose">
            How we lend <Arrow />
          </a>
        </section>

        <section className="two-film" aria-labelledby="two-film-title">
          <div className="two-film-heading">
            <p className="section-label">Inside Oak</p>
            <div>
              <h2 id="two-film-title">
                What is commercial real estate lending?
              </h2>
              <p>
                A concise conversation about how thoughtful lending helps real
                estate—and the communities around it—move forward.
              </p>
            </div>
          </div>
          <div className="two-film-frame">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/assets/oak-cre-lending-poster.jpg"
              aria-label="What is commercial real estate lending?"
            >
              <source
                src="/assets/oak-cre-lending.mp4"
                type="video/mp4"
              />
              Your browser does not support embedded video.
            </video>
          </div>
        </section>

        <section className="two-process" id="oak-purpose">
          <article>
            <span className="process-number">01</span>
            <div>
              <h3>Understand the opportunity.</h3>
              <p>We start with the asset, the people, and the full picture.</p>
            </div>
          </article>
          <article>
            <span className="process-number">02</span>
            <div>
              <h3>Shape the right financing.</h3>
              <p>A thoughtful structure built around what the project needs.</p>
            </div>
          </article>
          <article>
            <span className="process-number">03</span>
            <div>
              <h3>Stay close through execution.</h3>
              <p>Clear communication and an experienced team at every step.</p>
            </div>
          </article>
        </section>

        <section className="two-contact" id="oak-contact">
          <div className="two-contact-image" aria-hidden="true" />
          <div className="two-contact-copy">
            <p className="section-label">Start a conversation</p>
            <h2>Good projects deserve a lender who sees the whole opportunity.</h2>
            <a
              className="dark-button dark-button--outline"
              href="mailto:ir@oakrepartners.com?subject=Commercial%20Real%20Estate%20Lending%20Inquiry"
            >
              Connect with Oak <Arrow />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export function ConceptThree() {
  return (
    <div className="concept concept-three" id="top">
      <Header />

      <main>
        <section className="three-hero" aria-labelledby="three-title">
          <div className="three-copy">
            <p className="three-eyebrow">Commercial real estate, thoughtfully financed.</p>
            <h1 id="three-title">
              A stronger
              <br />
              future,
              <br />
              grounded here.
            </h1>
            <p className="three-deck">
              Oak provides senior-secured financing for real estate that
              strengthens the fabric of American communities.
            </p>
            <a className="underline-link" href="#oak-approach">
              Discover Oak <Arrow />
            </a>
          </div>
          <div className="three-image-wrap">
            <div className="three-image" aria-hidden="true" />
            <div className="oak-ring" aria-hidden="true" />
            <p className="image-caption">
              Built environments.
              <br />
              Enduring impact.
            </p>
          </div>
        </section>

        <section className="three-marquee" aria-label="Commercial real estate lending">
          <span>Commercial Real Estate Lending</span>
          <i aria-hidden="true" />
          <span>Built Around Opportunity</span>
        </section>

        <section className="three-belief" id="oak-approach">
          <p className="section-label">What we believe</p>
          <h2>
            The right financing can help a property become more than an
            address. It can become part of a community&apos;s next chapter.
          </h2>
        </section>

        <section className="three-grid" id="oak-purpose">
          <div className="three-grid-image" aria-hidden="true" />
          <article>
            <p className="section-label">Our approach</p>
            <h3>See the whole picture.</h3>
            <p>
              Every property is different. We bring disciplined thinking,
              responsive execution, and a long view to every lending
              relationship.
            </p>
            <a className="underline-link" href="#oak-contact">
              Work with Oak <Arrow />
            </a>
          </article>
        </section>

        <section className="three-contact" id="oak-contact">
          <p>Have an opportunity in mind?</p>
          <h2>Let&apos;s move it forward.</h2>
          <a
            className="cream-button"
            href="mailto:ir@oakrepartners.com?subject=Commercial%20Real%20Estate%20Lending%20Inquiry"
          >
            Connect with Oak <Arrow />
          </a>
        </section>
      </main>

      <Footer inverse />
    </div>
  );
}

function Footer({ inverse = false }: { inverse?: boolean }) {
  return (
    <footer className={`oak-footer${inverse ? " oak-footer--inverse" : ""}`}>
      <Wordmark inverse={inverse} />
      <p>Commercial Real Estate Lending</p>
      <div>
        <a href="#oak-approach">Approach</a>
        <a href="#oak-purpose">Purpose</a>
        <a href="mailto:ir@oakrepartners.com">Contact</a>
      </div>
      <span>© {new Date().getFullYear()} The Oak Companies</span>
      <p className="footer-disclosure">
        Our website is for informational purposes only and intended for our
        non-advisory loan origination and servicing clients only. As such,
        nothing herein is an offer or solicitation for the purchase or sale of
        any security. Investors may log into their private investor account
        using the Login link above. Deal terms subject to change at our
        discretion. Investments in real estate loans involves substantial risk.
        Total figures include follow-on funding for loans originated.
      </p>
    </footer>
  );
}
