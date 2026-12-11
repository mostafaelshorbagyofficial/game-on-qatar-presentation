import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  CheckCircle2,
  Film,
  Globe,
  Info,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { CONTENT, Lang } from './data/content';
import { VideoShowcase } from './components/VideoShowcase';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [loaded, setLoaded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [activePillar, setActivePillar] = useState(0);
  const [activeSegment, setActiveSegment] = useState(0);
  const [heroFilmOpen, setHeroFilmOpen] = useState(false);

  const c = CONTENT[lang];

  // Sync HTML lang, dir, and document title whenever language switches
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = c.meta.dir;
    document.title = c.meta.title;
  }, [lang, c.meta.dir, c.meta.title]);

  // Smooth preloader curtain
  useEffect(() => {
    const t = window.setTimeout(() => setLoaded(true), 780);
    return () => window.clearTimeout(t);
  }, []);

  // Scroll progress + active section observer
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, (y / max) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = document.querySelectorAll<HTMLElement>('section[data-section]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-section');
            if (id) setActiveSection(id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  const totalSec = c.episodeStructure.segments.reduce((acc, s) => acc + s.seconds, 0);
  const currentPillar = c.pillars.items[activePillar];

  return (
    <>
      {/* Preloader */}
      <div className={`preloader ${loaded ? 'done' : ''}`} aria-hidden={loaded}>
        <img
          src="./assets/brand/game-on-qatar-logo-dark.svg"
          alt="GAME ON QATAR"
          style={{ width: 280, height: 'auto' }}
        />
        <div className="preloader-bar">
          <div className="preloader-bar-fill" />
        </div>
      </div>

      {/* Top Scroll Progress */}
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} />
      </div>

      {/* Persistent Subtle Top Navigation */}
      <header className={`top-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="top-nav-inner">
          <a href="#hero" className="nav-brand">
            <img src="./assets/brand/game-on-qatar-emblem.svg" alt="GAME ON QATAR" />
            <span className="nav-brand-text">
              <span>GAME ON</span>
              <span className="nav-brand-pill">QATAR</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            {[
              c.nav.sections[1],
              c.nav.sections[3],
              c.nav.sections[4],
              c.nav.sections[5],
              c.nav.sections[7],
              c.nav.sections[10],
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="film-btn-nav"
              onClick={() => setHeroFilmOpen(true)}
            >
              <Film size={15} />
              <span>{c.nav.watchFilm}</span>
            </button>
            <button
              type="button"
              className="lang-btn"
              onClick={toggleLang}
              aria-label={`Switch language to ${c.meta.switchLabel}`}
            >
              <Globe size={15} />
              <span>{c.meta.switchLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Side Section Indicator Rail */}
      <aside className="section-rail" aria-label="Section Indicators">
        {c.nav.sections.map((sec) => (
          <button
            key={sec.id}
            type="button"
            title={sec.label}
            aria-label={sec.label}
            className={`rail-dot ${activeSection === sec.id ? 'active' : ''}`}
            onClick={() => {
              document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        ))}
      </aside>

      <main>
        {/* 01. HERO */}
        <section id="hero" data-section="hero" className="hero">
          <div
            className="hero-bg"
            style={{ backgroundImage: "url('./assets/visuals/hero_qatar_stadium_night.jpg')" }}
          />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="hero-top-row">
              <span className="hero-kicker">
                <Sparkles size={14} />
                {c.hero.kicker}
              </span>
              <div className="promedia-pill">
                <span>{c.hero.productionLabel}</span>
                <img src="./assets/brand/promedia-logo.png" alt="ProMedia" />
              </div>
            </div>

            <img
              src="./assets/brand/game-on-qatar-logo-dark.svg"
              alt="GAME ON QATAR"
              className="hero-logo-main"
            />
            <div className="hero-tagline display">{c.hero.tagline}</div>
            <h1 className="hero-subtitle">{c.hero.subtitle}</h1>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => setHeroFilmOpen(true)}
              >
                <Play size={18} fill="currentColor" />
                <span>{c.hero.ctaVideo}</span>
              </button>
              <a href="#big-idea" className="btn-secondary">
                <span>{c.hero.ctaExplore}</span>
                <ArrowDown size={17} />
              </a>
            </div>

            <div className="hero-meta-strip">
              <div className="hero-meta-item">
                <span>{c.hero.presentedByLabel}</span>
                <strong>{c.hero.presentersLine}</strong>
              </div>
              <div className="hero-meta-item">
                <span>{c.hero.productionLabel}</span>
                <strong>ProMedia</strong>
              </div>
              <div className="hero-meta-item">
                <span>{c.episodeStructure.totalLabel}</span>
                <strong>{c.episodeStructure.totalValue}</strong>
              </div>
            </div>
          </div>
        </section>

        {/* 02. THE BIG IDEA */}
        <section id="big-idea" data-section="big-idea" className="section section-dark">
          <div className="container">
            <div className="big-idea-grid">
              <div>
                <div className="eyebrow">{c.bigIdea.eyebrow}</div>
                <h2 className="section-title">{c.bigIdea.headline}</h2>
                <div className="big-idea-paragraphs">
                  {c.bigIdea.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                <div className="vision-box">
                  <div className="vision-box-label">{c.bigIdea.visionLabel}</div>
                  <p>{c.bigIdea.visionText}</p>
                </div>
              </div>

              <div className="editorial-frame">
                <img
                  src="./assets/visuals/fans_stadium_atmosphere.jpg"
                  alt={c.bigIdea.headline}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 03. SHOW IDENTITY + VIDEO 02 */}
        <section id="show-identity" data-section="show-identity" className="section section-charcoal">
          <div className="container">
            <div className="eyebrow">{c.showIdentity.eyebrow}</div>
            <h2 className="section-title">{c.showIdentity.headline}</h2>
            <p className="section-lead">{c.showIdentity.lead}</p>

            <div className="spec-layout">
              <div className="spec-table">
                {c.showIdentity.specs.map((row) => (
                  <div className="spec-row" key={row.label}>
                    <div className="spec-label">{row.label}</div>
                    <div className="spec-value">{row.value}</div>
                  </div>
                ))}
              </div>

              <VideoShowcase
                src="./videos/02_SHOW_CONCEPT_TRAILER.mp4"
                poster="./assets/visuals/fan_challenge_zone.jpg"
                badge={c.videos.v2.badge}
                title={c.videos.v2.title}
                subtitle={c.videos.v2.subtitle}
                duration={c.videos.v2.duration}
                playLabel={c.videos.playLabel}
                conceptualNote={c.videos.conceptualNote}
              />
            </div>
          </div>
        </section>

        {/* 04. THE PRESENTERS + VIDEO 03 */}
        <section id="presenters" data-section="presenters" className="section section-maroon-wash">
          <div className="container">
            <div className="eyebrow">{c.presenters.eyebrow}</div>
            <h2 className="section-title">{c.presenters.headline}</h2>

            <div className="presenters-grid" style={{ marginTop: 42 }}>
              {c.presenters.items.map((person) => (
                <article className="presenter-card" key={person.id}>
                  <div className="presenter-photo-wrap">
                    <img
                      src={person.photo}
                      alt={person.name}
                      style={{ objectPosition: person.focal }}
                      loading="lazy"
                    />
                    <div className="presenter-photo-grad" />
                    <span className="presenter-role-tag">{person.role}</span>
                  </div>
                  <div className="presenter-body">
                    <h3 className="presenter-name">{person.name}</h3>
                    <p className="presenter-bio">{person.bio}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="chemistry-panel">
              <div>
                <div className="chemistry-photo">
                  <img
                    src="./assets/presenters/presenters-group-trio.jpeg"
                    alt={c.presenters.groupCaption}
                    loading="lazy"
                  />
                </div>
                <div className="chemistry-caption">{c.presenters.groupCaption}</div>
              </div>
              <div>
                <div className="eyebrow">{c.presenters.chemistryTitle}</div>
                <h3 className="section-title" style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)' }}>
                  {c.presenters.headline}
                </h3>
                <p style={{ color: '#DFDFE8', fontSize: '1.08rem' }}>
                  {c.presenters.chemistryText}
                </p>
              </div>
            </div>

            <div style={{ maxWidth: 880, margin: '0 auto' }}>
              <VideoShowcase
                src="./videos/03_PRESENTERS_INTRODUCTION.mp4"
                poster="./assets/presenters/presenters-group-trio.jpeg"
                badge={c.videos.v3.badge}
                title={c.videos.v3.title}
                subtitle={c.videos.v3.subtitle}
                duration={c.videos.v3.duration}
                playLabel={c.videos.playLabel}
                conceptualNote={c.videos.conceptualNote}
              />
            </div>
          </div>
        </section>

        {/* 05. CONTENT PILLARS */}
        <section id="pillars" data-section="pillars" className="section section-dark">
          <div className="container">
            <div className="eyebrow">{c.pillars.eyebrow}</div>
            <h2 className="section-title">{c.pillars.headline}</h2>
            <p className="section-lead">{c.pillars.lead}</p>

            <div className="pillars-tabs" role="tablist">
              {c.pillars.items.map((pil, idx) => (
                <button
                  key={pil.num}
                  type="button"
                  role="tab"
                  aria-selected={activePillar === idx}
                  className={`pillar-tab ${activePillar === idx ? 'active' : ''}`}
                  onClick={() => setActivePillar(idx)}
                >
                  <span className="pillar-tab-num">{pil.num}</span>
                  <span className="pillar-tab-title">{pil.title}</span>
                </button>
              ))}
            </div>

            <div className="pillar-spotlight" role="tabpanel">
              <div className="pillar-spotlight-media">
                <img src={currentPillar.image} alt={currentPillar.title} />
                <div className="pillar-spotlight-num display">{currentPillar.num}</div>
              </div>
              <div className="pillar-spotlight-body">
                <h3 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 6 }}>
                  {currentPillar.title}
                </h3>
                <div className="pillar-tagline">{currentPillar.tagline}</div>
                <p className="pillar-desc">{currentPillar.description}</p>
                <div className="pillar-list-title">{currentPillar.examplesLabel}</div>
                <ul className="pillar-list">
                  {currentPillar.examples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
                <div className="pillar-closing">
                  <strong>{currentPillar.closingLabel}: </strong>
                  {currentPillar.closing}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06. EPISODE STRUCTURE */}
        <section id="episode" data-section="episode" className="section section-charcoal">
          <div className="container">
            <div className="eyebrow">{c.episodeStructure.eyebrow}</div>
            <h2 className="section-title">{c.episodeStructure.headline}</h2>
            <p className="section-lead">{c.episodeStructure.lead}</p>

            <div className="timeline-bar" aria-label="Proportional Episode Duration Timeline">
              {c.episodeStructure.segments.map((seg, idx) => (
                <button
                  key={seg.step}
                  type="button"
                  title={`${seg.title} — ${seg.duration}`}
                  className={`timeline-bar-seg ${activeSegment === idx ? 'active' : ''}`}
                  style={{ flex: seg.seconds / totalSec }}
                  onClick={() => setActiveSegment(idx)}
                />
              ))}
            </div>

            <div className="timeline-grid">
              {c.episodeStructure.segments.map((seg, idx) => (
                <button
                  key={seg.step}
                  type="button"
                  className={`timeline-node ${activeSegment === idx ? 'active' : ''}`}
                  onClick={() => setActiveSegment(idx)}
                >
                  <div>
                    <div className="timeline-step">{seg.step}</div>
                    <div className="timeline-title">{seg.title}</div>
                    <span className="timeline-dur">{seg.duration}</span>
                  </div>
                  <p className="timeline-desc">{seg.description}</p>
                </button>
              ))}
            </div>

            <div className="note-strip">
              <Info size={16} color="#E87A9B" />
              <span>{c.episodeStructure.flexibilityNote}</span>
            </div>
          </div>
        </section>

        {/* 07. SPECIAL EVENT COVERAGE */}
        <section id="events" data-section="events" className="section section-dark">
          <div className="container">
            <div className="eyebrow">{c.eventCoverage.eyebrow}</div>
            <h2 className="section-title">{c.eventCoverage.headline}</h2>
            <p className="section-lead">{c.eventCoverage.lead}</p>

            <div className="events-grid">
              {c.eventCoverage.categories.map((cat) => (
                <article className="event-showcase" key={cat.id}>
                  <div
                    className="event-showcase-bg"
                    style={{ backgroundImage: `url('${cat.image}')` }}
                  />
                  <div className="event-showcase-grad" />
                  <div className="event-showcase-body">
                    <span className="event-tag" style={{ background: cat.accent }}>
                      {cat.tag}
                    </span>
                    <h3>{cat.title}</h3>
                    <ul className="event-points">
                      {cat.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 08. DIGITAL CONTENT STRATEGY + VIDEO 04 */}
        <section id="digital" data-section="digital" className="section section-charcoal">
          <div className="container">
            <div className="eyebrow">{c.digitalStrategy.eyebrow}</div>
            <h2 className="section-title">{c.digitalStrategy.headline}</h2>
            <p className="section-lead">{c.digitalStrategy.lead}</p>

            <div className="digital-streams">
              {c.digitalStrategy.streams.map((st) => (
                <div className="stream-box" key={st.title}>
                  <div className="stream-badge">{st.badge}</div>
                  <h3>{st.title}</h3>
                  <ul className="pillar-list" style={{ marginBottom: 0 }}>
                    {st.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 44, marginBottom: 42 }}>
              <div className="eyebrow">{c.digitalStrategy.deliverablesTitle}</div>
              <div className="deliverables-bar">
                {c.digitalStrategy.deliverables.map((d) => (
                  <div className="deliv-item" key={d.label}>
                    <div className="deliv-val display">{d.value}</div>
                    <div className="deliv-lbl">{d.label}</div>
                  </div>
                ))}
              </div>
              <div className="note-strip">
                <Info size={16} color="#E87A9B" />
                <span>{c.digitalStrategy.deliverablesNote}</span>
              </div>
            </div>

            <div style={{ maxWidth: 880, margin: '0 auto' }}>
              <VideoShowcase
                src="./videos/04_DIGITAL_SPORTS_EXPERIENCE.mp4"
                poster="./assets/visuals/digital_broadcast_studio.jpg"
                badge={c.videos.v4.badge}
                title={c.videos.v4.title}
                subtitle={c.videos.v4.subtitle}
                duration={c.videos.v4.duration}
                playLabel={c.videos.playLabel}
                conceptualNote={c.videos.conceptualNote}
              />
            </div>
          </div>
        </section>

        {/* 09. VISUAL IDENTITY */}
        <section id="visual-identity" data-section="visual-identity" className="section section-dark">
          <div className="container">
            <div className="eyebrow">{c.visualIdentity.eyebrow}</div>
            <h2 className="section-title">{c.visualIdentity.headline}</h2>
            <p className="section-lead">{c.visualIdentity.overallFeel}</p>

            <div className="brand-board">
              <div className="brand-panel">
                <div className="logo-lockup-showcase">
                  <img
                    src="./assets/brand/game-on-qatar-logo-dark.svg"
                    alt="GAME ON QATAR Brand Lockup"
                    style={{ height: 64, width: 'auto' }}
                  />
                  <div className="promedia-pill">
                    <img src="./assets/brand/promedia-logo.png" alt="ProMedia" />
                  </div>
                </div>

                <div className="pillar-list-title">{c.visualIdentity.colorsTitle}</div>
                <div className="swatch-grid">
                  {c.visualIdentity.colors.map((sw) => (
                    <div className="swatch-card" key={sw.hex}>
                      <div
                        className="swatch-color"
                        style={{
                          background: sw.hex,
                          borderBottom: sw.hex === '#09090C' ? '1px solid #262630' : 'none',
                        }}
                      />
                      <div className="swatch-info">
                        <div className="swatch-name">{sw.name}</div>
                        <div className="swatch-hex">
                          {sw.hex} — {sw.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="brand-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 28 }}>
                <div>
                  <div className="pillar-list-title">{c.visualIdentity.directionTitle}</div>
                  <ul className="pillar-list" style={{ marginBottom: 0 }}>
                    {c.visualIdentity.directions.map((dir) => (
                      <li key={dir}>{dir}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="pillar-list-title">{c.visualIdentity.applicationsTitle}</div>
                  <div className="pill-cloud">
                    {c.visualIdentity.applications.map((app) => (
                      <span className="app-pill" key={app}>
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pillar-closing">{c.visualIdentity.brandCredit}</div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. WHY GAME ON QATAR? */}
        <section id="why" data-section="why" className="section section-maroon-wash">
          <div className="container">
            <div className="eyebrow">{c.whyGameOn.eyebrow}</div>
            <h2 className="section-title" style={{ marginBottom: 42 }}>
              {c.whyGameOn.headline}
            </h2>

            <div className="why-grid">
              {c.whyGameOn.values.map((val) => (
                <div className="why-cell" key={val.num}>
                  <div className="why-num display">{val.num}</div>
                  <h3>{val.title}</h3>
                  <p>{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. PROPOSED PARTNERSHIP */}
        <section id="partnership" data-section="partnership" className="section section-dark">
          <div className="container">
            <div className="partnership-wrap">
              <div className="eyebrow">{c.partnership.eyebrow}</div>
              <h2 className="section-title">{c.partnership.headline}</h2>
              <p className="section-lead" style={{ marginBottom: 16 }}>
                {c.partnership.intro}
              </p>
              <span className="event-tag" style={{ marginBottom: 8 }}>
                {c.partnership.frameworkBadge}
              </span>

              <ul className="partnership-list">
                {c.partnership.items.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={18} color="#E87A9B" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="partnership-disclaimer">{c.partnership.disclaimer}</div>
            </div>
          </div>
        </section>

        {/* 12. PRODUCTION APPROACH */}
        <section id="production" data-section="production" className="section section-charcoal">
          <div className="container">
            <div className="eyebrow">{c.production.eyebrow}</div>
            <h2 className="section-title">{c.production.headline}</h2>
            <p className="section-lead">{c.production.lead}</p>

            <div className="pipeline-grid">
              {c.production.phases.map((ph) => (
                <div className="phase-card" key={ph.phase}>
                  <span className="phase-badge">{ph.phase}</span>
                  <h3>{ph.title}</h3>
                  <ul className="pillar-list" style={{ marginBottom: 0 }}>
                    {ph.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 13. SUCCESS MEASUREMENT */}
        <section id="measurement" data-section="measurement" className="section section-dark">
          <div className="container">
            <div className="eyebrow">{c.measurement.eyebrow}</div>
            <h2 className="section-title">{c.measurement.headline}</h2>
            <p className="section-lead">{c.measurement.lead}</p>

            <div className="kpi-grid">
              {c.measurement.kpis.map((kpi) => (
                <div className="kpi-item" key={kpi.code}>
                  <span className="kpi-code">{kpi.code}</span>
                  <span className="kpi-label">{kpi.label}</span>
                </div>
              ))}
            </div>

            <div className="note-strip">
              <Info size={16} color="#E87A9B" />
              <span>{c.measurement.reportingNote}</span>
            </div>
          </div>
        </section>

        {/* 14. THE FUTURE */}
        <section id="future" data-section="future" className="section section-maroon-wash">
          <div className="container">
            <div className="eyebrow">{c.future.eyebrow}</div>
            <h2 className="section-title">{c.future.headline}</h2>
            <p className="section-lead">{c.future.body}</p>

            <div style={{ textAlign: 'center' }}>
              <div className="future-hub display">{c.future.coreLabel}</div>
            </div>

            <div className="extensions-grid">
              {c.future.extensions.map((ext) => (
                <div className="ext-card" key={ext.name}>
                  <div className="ext-sub">{ext.subtitle}</div>
                  <h3>{ext.name}</h3>
                  <p>{ext.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 15. FINAL MESSAGE */}
        <section id="final" data-section="final" className="final-section">
          <div
            className="final-bg"
            style={{ backgroundImage: "url('./assets/visuals/fans_stadium_atmosphere.jpg')" }}
          />
          <div className="final-overlay" />
          <div className="final-inner">
            <div className="eyebrow" style={{ justifyContent: 'center' }}>
              {c.finalMessage.eyebrow}
            </div>
            <h2 className="section-title">{c.finalMessage.headline}</h2>
            <p style={{ fontSize: '1.3rem', color: '#F4C4D3', fontWeight: 700, marginBottom: 24 }}>
              {c.finalMessage.subheadline}
            </p>
            {c.finalMessage.paragraphs.map((p, i) => (
              <p key={i} style={{ fontSize: '1.08rem', color: '#DFDFE8', marginBottom: 16 }}>
                {p}
              </p>
            ))}

            <div className="final-cta-line display">{c.finalMessage.closingCta}</div>

            <div className="final-credits">
              <img
                src="./assets/brand/game-on-qatar-logo-dark.svg"
                alt="GAME ON QATAR"
                style={{ width: 340, height: 'auto' }}
              />
              <div style={{ color: '#F4C4D3', fontWeight: 800, letterSpacing: '0.18em' }}>
                {c.finalMessage.tagline}
              </div>
              <div style={{ color: '#E2E2EC', fontWeight: 600 }}>{c.finalMessage.presentedBy}</div>
              <div className="promedia-pill" style={{ marginTop: 8 }}>
                <span>{c.finalMessage.producedBy}</span>
                <img src="./assets/brand/promedia-logo.png" alt="ProMedia" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Hero Film 01 Cinema Modal */}
      {heroFilmOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setHeroFilmOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={c.videos.v1.title}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="video-badge">{c.videos.v1.badge}</div>
                <div className="video-title">{c.videos.v1.title}</div>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setHeroFilmOpen(false)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <video
              className="video-el"
              src="./videos/01_CINEMATIC_OPENING.mp4"
              poster="./assets/visuals/hero_qatar_stadium_night.jpg"
              controls
              autoPlay
              playsInline
            />
            <div style={{ padding: '12px 22px', fontSize: '0.84rem', color: '#A7A7B6' }}>
              {c.videos.v1.subtitle} — {c.videos.conceptualNote}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
