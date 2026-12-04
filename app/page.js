import Link from "next/link";

/* ---------- Button Links (Yahan se easily change kar sakte hain) ---------- */
const TRAVEL_URL = "https://ytcsurat.com/travel/";
const OVERSEAS_URL = "https://ytcsurat.com/overseas";

/* ---------- Inline SVG Icons ---------- */
const PlaneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
  </svg>
);

const PinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="10" r="3" />
    <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" />
  </svg>
);

const CarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 17h14M6 17V11l2-5h8l2 5v6" />
    <circle cx="8" cy="17" r="2" />
    <circle cx="16" cy="17" r="2" />
  </svg>
);

const HotelIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M3 21V8l9-5 9 5v13" />
    <path d="M9 21v-6h6v6" />
  </svg>
);

const CapIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 10 12 5 2 10l10 5 10-5z" />
    <path d="M6 12v5c3 2 9 2 12 0v-5" />
  </svg>
);

const DocIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M8 7h8M8 11h8M8 15h5" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Home() {
  return (
    <div className="ytc-shell">
      {/* ---------- Floating Top Pill Header ---------- */}
      <header className="top">
        <Link className="brand" href="/" aria-label="YTC home">
          <img
            src="/images/ytc-logo.webp"
            alt="YTC — YouGo Travel Company · YouGrow Talent Company"
            width={104}
            height={44}
          />
          <span>
            <b>Surat, Gujarat</b>
            Travel &amp; Talent, one family
          </span>
        </Link>
      </header>

      {/* ---------- Full-Bleed 50/50 Split Screen ---------- */}
      <main className="split" id="split">
        {/* Left: YouGo Travel Company */}
        <section className="panel travel" aria-labelledby="t-title">
          <div className="content">
            <span className="eyebrow">
              <i className="eyebrow-icon">
                <PlaneIcon />
              </i>
              YouGo Travel Company
            </span>
            <h1 id="t-title">
              Explore the <em>World</em>
            </h1>
            <p className="script">We create memories</p>
            <p className="lead">
              Handpicked domestic &amp; international tour packages, outstation cabs, and hotel +
              flight deals — planned end to end by travel experts from Surat.
            </p>
            <div className="chips">
              <span className="chip">
                <PinIcon />
                Tour Packages
              </span>
              <span className="chip">
                <CarIcon />
                Cabs
              </span>
              <span className="chip">
                <HotelIcon />
                Hotels &amp; Flights
              </span>
            </div>
            <a className="cta" href={TRAVEL_URL}>
              <span>Plan My Trip</span>
              <span className="arrow">
                <ArrowRightIcon />
              </span>
            </a>
            <a className="sub-link" href={TRAVEL_URL}>
              or browse <b>all tours →</b>
            </a>
          </div>
        </section>

        {/* Center YTC Badge */}
        <div className="center-badge" aria-hidden="true">
          <div className="center-badge-inner">
            <span>YTC</span>
            <small>Choose your path</small>
          </div>
        </div>

        {/* Right: YouGrow Talent Company */}
        <section className="panel overseas" aria-labelledby="o-title">
          <div className="content">
            <span className="eyebrow">
              <i className="eyebrow-icon">
                <CapIcon />
              </i>
              YouGrow Talent Company
            </span>
            <h2 id="o-title">
              Study &amp; Work <em>Abroad</em>
            </h2>
            <p className="script">We build careers</p>
            <p className="lead">
              Expert counselling for the USA, UK, Canada, Australia, Germany &amp; more —
              university admissions, visas, IELTS, and overseas job placements with YTC Global
              Education.
            </p>
            <div className="chips">
              <span className="chip">
                <CapIcon />
                Universities
              </span>
              <span className="chip">
                <DocIcon />
                Visa Guidance
              </span>
              <span className="chip">
                <BriefcaseIcon />
                Overseas Jobs
              </span>
            </div>
            <a className="cta" href={OVERSEAS_URL}>
              <span>Start My Journey</span>
              <span className="arrow">
                <ArrowRightIcon />
              </span>
            </a>
            <a className="sub-link" href={OVERSEAS_URL}>
              or explore <b>study destinations →</b>
            </a>
          </div>
        </section>
      </main>

      {/* ---------- Bottom Green Tagline Pill ---------- */}
      <footer className="bottom-ribbon">
        <div className="ribbon">#We Create Memories &amp; Build Careers#</div>
      </footer>
    </div>
  );
}
