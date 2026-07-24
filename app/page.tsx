"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Concept = 1 | 2 | 3;

const conceptNames: Record<Concept, string> = {
  1: "Institutional",
  2: "Cinematic",
  3: "Editorial",
};

function Wordmark({ inverse = false }: { inverse?: boolean }) {
  return (
    <Image
      className={`oak-wordmark${inverse ? " oak-wordmark--inverse" : ""}`}
      src="/assets/oak-wordmark.png"
      alt="Oak"
      width={1920}
      height={932}
      unoptimized
    />
  );
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function Header({
  inverse = false,
  number,
}: {
  inverse?: boolean;
  number: string;
}) {
  return (
    <header className={`oak-header${inverse ? " oak-header--inverse" : ""}`}>
      <a className="brand-link" href="#top" aria-label="Oak home">
        <Wordmark inverse={inverse} />
      </a>
      <span className="edition-mark" aria-hidden="true">
        {number}
      </span>
      <nav className="oak-nav" aria-label="Primary navigation">
        <a href="#oak-approach">Approach</a>
        <a href="#oak-purpose">Purpose</a>
        <a className="nav-contact" href="#oak-contact">
          Contact <Arrow />
        </a>
      </nav>
    </header>
  );
}

function ConceptOne() {
  return (
    <div className="concept concept-one" id="top">
      <Header number="01" />

      <main>
        <section className="one-hero" aria-labelledby="one-title">
          <div className="hero-kicker">
            <span>Commercial Real Estate Lending</span>
            <span>United States</span>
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
            <p>Direct thinking. Straight answers. A clear path forward.</p>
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

function ConceptTwo() {
  return (
    <div className="concept concept-two" id="top">
      <section className="two-hero" aria-labelledby="two-title">
        <div className="two-backdrop" aria-hidden="true" />
        <Header inverse number="02" />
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

function ConceptThree() {
  return (
    <div className="concept concept-three" id="top">
      <Header number="03" />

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
      <span>© {new Date().getFullYear()} Oak</span>
    </footer>
  );
}

export default function Home() {
  const [concept, setConcept] = useState<Concept>(1);

  useEffect(() => {
    const selected = Number(
      new URLSearchParams(window.location.search).get("version"),
    );
    if (selected === 1 || selected === 2 || selected === 3) {
      const frame = window.requestAnimationFrame(() => setConcept(selected));
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  function chooseConcept(next: Concept) {
    setConcept(next);
    const url = new URL(window.location.href);
    url.searchParams.set("version", String(next));
    url.hash = "";
    window.history.replaceState({}, "", url);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <aside className="concept-switcher" aria-label="Homepage concept switcher">
        <div className="switcher-title">
          <span className="switcher-dot" aria-hidden="true" />
          <span>Oak Homepage Studies</span>
        </div>
        <div className="switcher-options" role="group" aria-label="Select a concept">
          {([1, 2, 3] as Concept[]).map((item) => (
            <button
              key={item}
              type="button"
              className={concept === item ? "is-active" : ""}
              onClick={() => chooseConcept(item)}
              aria-pressed={concept === item}
              aria-label={`View concept ${item}: ${conceptNames[item]}`}
            >
              <span>0{item}</span>
              <em>{conceptNames[item]}</em>
            </button>
          ))}
        </div>
      </aside>
      <div className="concept-stage" key={concept}>
        {concept === 1 && <ConceptOne />}
        {concept === 2 && <ConceptTwo />}
        {concept === 3 && <ConceptThree />}
      </div>
    </>
  );
}
