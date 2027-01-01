"use client";

import { useEffect, useRef, useState } from "react";
import { copy, languages, type Language } from "../content";
import { island } from "../island";
import Availability from "./Availability";
import { Gallery, Stays, Viewer } from "./HotelGallery";
import { Icon, IconSheet } from "./Icons";
import { Heading, PoolStory, useIslandMotion } from "./IslandMotion";

const mapUrl = "https://www.google.com/maps/search/?api=1&query=Luis+Pool+Mastichari+Kos";
const moments = ["day", "dusk", "night"] as const;

function Header({ lang }: { lang: Language }) {
  const d = island[lang], t = copy[lang];
  const [panel, setPanel] = useState<"menu" | "language" | null>(null);
  const el = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!panel) return;
    function dismiss(e: Event) {
      if (!el.current?.contains(e.target as Node)) setPanel(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        el.current?.querySelector<HTMLButtonElement>("[aria-expanded=true]")?.focus();
        setPanel(null);
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", onKey);
    };
  }, [panel]);
  const close = () => setPanel(null);
  return (
    <header id="header" ref={el} className={panel === "menu" ? "open" : ""}>
      <a href="#top" className="brand" onClick={close}><Icon name="mark" className="brand-icon" />Luis Pool</a>
      <nav id="nav" aria-label="Navigation">
        <a href="#stay" onClick={close}>{d.stays}</a>
        <a href="#pool" onClick={close}>{t.nav.pool}</a>
        <a href={lang === "it" ? "/menu/italian" : "/menu"}>{t.nav.menu}</a>
        <a href="#gallery" onClick={close}>{t.nav.gallery}</a>
        <a href="#location" onClick={close}>{t.nav.location}</a>
        <a href="#contact" onClick={close}>{t.nav.contact}</a>
      </nav>
      <div className="tools">
        <div className="languages">
          <button type="button" id="language" aria-label={d.language} aria-expanded={panel === "language"}
            aria-controls="lang-list" onClick={() => setPanel(panel === "language" ? null : "language")}>
            {lang.toUpperCase()}<Icon name="chev" />
          </button>
          <div id="lang-list" hidden={panel !== "language"}>
            {languages.map(code => (
              <a key={code} href={"/" + code} hrefLang={code} lang={code} aria-current={lang === code ? "page" : undefined}>
                {copy[code].langName}
              </a>
            ))}
          </div>
        </div>
        <a className="pill primary" href="#contact" onClick={close}>
          <Icon name="calendar" /><span>{d.plan}</span>
        </a>
        <button type="button" id="hamburger" aria-expanded={panel === "menu"} aria-controls="nav"
          aria-label="Menu" onClick={() => setPanel(panel === "menu" ? null : "menu")}><i /><i /></button>
      </div>
    </header>
  );
}

export default function HotelSite({ lang }: { lang: Language }) {
  const t = copy[lang], d = island[lang];
  const [moment, setMoment] = useState<typeof moments[number]>("dusk");
  const [viewer, setViewer] = useState<number | null>(null);
  const preferred = useRef<HTMLSelectElement>(null);
  useIslandMotion(lang, moment);
  const selectStay = (room: number) => {
    if (preferred.current) preferred.current.selectedIndex = room + 1;
  };

  return (
    <div className="island" lang={lang}>
      <IconSheet />
      <a className="skip" href="#main">{t.skip}</a>
      <Header lang={lang} />
      <main id="main">
        <section id="top" className="hero">
          <div className="vista">
            <div className={moment === "day" ? "scene show" : "scene"} data-scene="day">
              <img src="/media/hotel/pool-sunbed-view.jpg" fetchPriority="low" alt="" />
            </div>
            <div className={moment === "dusk" ? "scene show" : "scene"} data-scene="dusk">
              <img id="sunset" fetchPriority="high" src="/media/hotel/pool-sunset.jpg" alt="Mastichari" />
              <canvas id="water" aria-hidden="true" />
            </div>
            <div className={moment === "night" ? "scene show" : "scene"} data-scene="night">
              <img src="/media/hotel/pool-night.jpg" fetchPriority="low" alt="" />
            </div>
          </div>
          <div className="hero-title">
            <p className="eyebrow ruled">{d.kos}</p>
            <h1>Luis Pool <em>&amp; Family</em></h1>
            <p className="hero-sub">{d.tagline}</p>
          </div>
          <div className="hero-utils">
            <div className="moments">
              <div className="clock" role="group" aria-label={d.scenes}>
                {moments.map(key => <button key={key} type="button" aria-label={d[key]} title={d[key]}
                  aria-pressed={moment === key} onClick={() => setMoment(key)}><Icon name={key} /></button>)}
              </div>
              <span className="time-label" aria-live="polite">{d[moment]}</span>
            </div>
            <a href="#welcome" className="explore" aria-label={d.scroll}><span>{d.scroll}</span><i /></a>
            <button type="button" className="photos" onClick={() => setViewer(0)} aria-label={d.view}>
              <span className="prints"><img src="/media/hotel/gallery-pool-edge.jpg" alt="" /><img src="/media/hotel/gallery-pool-lounge.jpg" alt="" /></span>
              <span>{d.view}</span>
            </button>
          </div>
        </section>

        <section className="welcome" id="welcome">
          <figure className="postcard left"><img loading="lazy" src="/media/hotel/gallery-pool-edge.jpg" alt="" /></figure>
          <div className="hello">
            <div className="keyspace"><canvas id="key" width="540" height="624" aria-hidden="true" /></div>
            <p className="eyebrow">{d.since}</p>
            <Heading wrap>{d.welcome}</Heading>
            <p className="text">{d.intro}</p>
            <a className="line" href="#stay">{d.choose}</a>
          </div>
          <figure className="postcard right"><img loading="lazy" src="/media/hotel/welcome-detail.jpg" alt="" /></figure>
        </section>

        <Stays lang={lang} open={setViewer} onEnquire={selectStay} />
        <PoolStory lang={lang} />
        <Gallery lang={lang} open={setViewer} />
        <section id="location" className="location padded">
          <div className="place">
            <p className="eyebrow">{t.nav.location}</p>
            <Heading>{d.village}</Heading>
            <p className="text">{d.villageText}</p>
            <dl>{t.location.distances.map(([place, distance]) => <div key={place}><dt>{place}</dt><dd>{distance}</dd></div>)}</dl>
            <a className="pill dark" href={mapUrl} target="_blank" rel="noreferrer"><Icon name="pin" />{d.map}</a>
          </div>
          <div className="location-photo"><img loading="lazy" src="/media/hotel/hero-hotel.jpg" alt="Luis Pool, Mastichari" /></div>
        </section>
        <section className="info padded">
          <Heading>{d.know}</Heading>
          <div>
            {d.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p className="text">{a}</p></details>)}
            <details><summary>{t.amenities.eyebrow}</summary>
              <ul className="amenities">{t.amenities.items.map(item => <li key={item}>{item}</li>)}</ul>
            </details>
          </div>
        </section>
        <Availability lang={lang} preferred={preferred} />
      </main>
      <footer>
        <Heading>{d.end}</Heading>
        <div className="footer-links">
          <a href="mailto:info@luispool.gr">info@luispool.gr</a>
          <a href={mapUrl} target="_blank" rel="noreferrer">Google Maps</a>
          <a href="https://houses.luispoolmastichari.com/" target="_blank" rel="noreferrer">{t.nav.houses}</a>
          <a href={lang === "it" ? "/menu/italian" : "/menu"}>{t.nav.menu}</a>
          <a href="#contact">{t.common.availability}</a>
        </div>
        <div className="credit"><span>© {new Date().getFullYear()} Luis Pool &amp; Family</span>
          <span>Mastichari · Kos</span><a href="#top">{d.top}</a>
        </div>
      </footer>
      {viewer !== null && <Viewer lang={lang} initial={viewer} close={() => setViewer(null)} />}
    </div>
  );
}
