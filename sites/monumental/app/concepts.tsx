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

export function MonumentalConcept() {
  const year = new Date().getFullYear();

  return (
    <div className="monument" id="top">
      <header className="site-header">
        <a className="brand-link" href="#top" aria-label="The Oak Companies home">
          <Wordmark />
        </a>

        <span aria-hidden="true" />

        <nav className="site-nav" aria-label="Primary navigation">
          <NavDropdown label="Company">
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
            <a href="#purpose">Community purpose</a>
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
          <a className="nav-link" href="#contact">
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
              <a href="#purpose">Community purpose</a>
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
            <a href="#contact">Contact</a>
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

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-meta">
            <p>Commercial Real Estate Lending</p>
          </div>

          <h1 id="hero-title">
            Lending for the places
            <br />
            America <em>depends on.</em>
          </h1>

          <div className="hero-details">
            <p>
              Senior-secured real estate financing, delivered with clarity,
              discipline, and conviction.
            </p>
            <a className="outline-link" href="#profile">
              View lending profile <Arrow />
            </a>
          </div>
        </section>

        <figure className="hero-image">
          <Image
            src="/assets/oak-architecture-02.jpg"
            alt="Modern commercial building with a precise geometric façade"
            width={1367}
            height={2048}
            priority
            unoptimized
          />
          <figcaption>
            <span>Built environments</span>
            <span>Enduring value</span>
          </figcaption>
        </figure>

        <section className="statement" id="approach">
          <div className="section-index">
            <span>01</span>
            <p>Our approach</p>
          </div>
          <div className="statement-copy">
            <h2>
              Real estate is more than an asset. It is the structure behind
              everyday life.
            </h2>
            <p>
              We provide commercial real estate lending for experienced
              operators building the next chapter of American communities.
            </p>
          </div>
        </section>

        <section className="profile" id="profile">
          <div className="profile-heading">
            <div className="section-index section-index--light">
              <span>02</span>
              <p>Lending profile</p>
            </div>
            <h2>Focused by design.</h2>
          </div>

          <dl className="profile-list">
            <div>
              <dt>Borrowers</dt>
              <dd>Experienced real estate operators</dd>
            </div>
            <div>
              <dt>Financing</dt>
              <dd>Senior-secured commercial real estate loans</dd>
            </div>
            <div>
              <dt>Geography</dt>
              <dd>Opportunities across major markets</dd>
            </div>
            <div>
              <dt>Execution</dt>
              <dd>Direct, responsive, relationship-led</dd>
            </div>
          </dl>
        </section>

        <section className="purpose" id="purpose">
          <div className="purpose-image">
            <Image
              src="/assets/oak-community.jpg"
              alt="Contemporary mixed-use buildings in an American city"
              width={1367}
              height={2048}
              unoptimized
            />
          </div>
          <div className="purpose-copy">
            <div className="section-index">
              <span>03</span>
              <p>Our purpose</p>
            </div>
            <h2>
              Financing places that help communities <em>move forward.</em>
            </h2>
            <p>
              Every loan begins with a property. Its impact reaches the people
              who live, work, gather, and grow around it.
            </p>
          </div>
        </section>

        <section className="contact" id="contact">
          <p>Start a conversation</p>
          <h2>Bring us the opportunity.</h2>
          <a
            className="contact-link"
            href="mailto:ir@oakrepartners.com?subject=Commercial%20Real%20Estate%20Lending%20Inquiry"
          >
            Connect with The Oak Companies <Arrow />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <Wordmark inverse />
        <p>Commercial Real Estate Lending</p>
        <p>© {year} The Oak Companies</p>
        <p className="footer-disclosure">
          Our website is for informational purposes only and intended for our
          non-advisory loan origination and servicing clients only. As such,
          nothing herein is an offer or solicitation for the purchase or sale
          of any security. Investors may log into their private investor account
          using the Login link above. Deal terms subject to change at our
          discretion. Investments in real estate loans involves substantial
          risk. Total figures include follow-on funding for loans originated.
        </p>
      </footer>
    </div>
  );
}
