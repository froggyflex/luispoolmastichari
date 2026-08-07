"use client";

import { useEffect, useState, type FormEvent } from "react";
import { copy, galleryImages, languages, poolGalleryImages, roomGalleryImages, type Language } from "../content";

const mapUrl = "https://www.google.com/maps/search/?api=1&query=Luis+Pool+Mastichari+Kos";
const housesUrl = "https://houses.luispoolmastichari.com/";

export default function HotelSite({ lang }: { lang: Language }) {
  const t = copy[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowLeft") setLightbox((current) => current === null ? null : (current - 1 + galleryImages.length) % galleryImages.length);
      if (event.key === "ArrowRight") setLightbox((current) => current === null ? null : (current + 1) % galleryImages.length);
    };
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  const closeMenu = () => setMenuOpen(false);
  const submitAvailability = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setFormStatus("sending");

    try {
      const formData = new FormData(form);
      formData.set("_url", window.location.href);
      const payload = Object.fromEntries(formData.entries());
      const response = await fetch("https://formsubmit.co/ajax/info@luispool.gr", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json() as { success?: boolean | string };
      if (!response.ok || (result.success !== true && result.success !== "true")) throw new Error("Submission failed");
      form.reset();
      setFormStatus("success");
    } catch {
      setFormStatus("error");
    }
  };
  const galleryChapters = [
    { copy: t.gallery.chapters[0], images: poolGalleryImages, offset: 0 },
    { copy: t.gallery.chapters[1], images: roomGalleryImages, offset: poolGalleryImages.length },
  ];

  return (
    <div className="site-shell" lang={lang}>
      <a className="skip-link" href="#main">{t.skip}</a>
      <header className="site-header">
        <a className="brand" href={`/${lang}#top`} aria-label="Luis Pool Mastichari home">
          <span className="brand-mark">LP</span>
          <span><strong>Luis Pool</strong><small>Mastichari · Kos</small></span>
        </a>

        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
          <span className="sr-only">Menu</span><i /><i />
        </button>

        <nav id="primary-navigation" className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Primary navigation">
          <a href="#stay" onClick={closeMenu}>{t.nav.stay}</a>
          <a href="#pool" onClick={closeMenu}>{t.nav.pool}</a>
          <a href="#gallery" onClick={closeMenu}>{t.nav.gallery}</a>
          <a href="#houses" onClick={closeMenu}>{t.nav.houses}</a>
          <a href="#location" onClick={closeMenu}>{t.nav.location}</a>
          <a href="#contact" onClick={closeMenu}>{t.nav.contact}</a>
        </nav>

        <div className="header-tools">
          <div className="language-switcher" aria-label="Language">
            {languages.map((code) => <a key={code} href={`/${code}`} aria-current={code === lang ? "page" : undefined}>{code.toUpperCase()}</a>)}
          </div>
          <a className="button button-small" href="#contact">{t.common.availability}</a>
        </div>
      </header>

      <main id="main">
        <section id="top" className="hero">
          <img className="hero-image" src="/media/hotel/hero-hotel.jpg" alt="Luis Pool and balconies overlooking the pool" fetchPriority="high" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light">{t.hero.eyebrow}</p>
            <h1>{t.hero.title}</h1>
            <p className="hero-copy">{t.hero.body}</p>
            <div className="hero-actions">
              <a className="button button-coral" href="#contact">{t.common.availability}</a>
              <a className="text-link light-link" href="#stay">{t.common.explore}<span aria-hidden="true">↓</span></a>
            </div>
            <p className="hero-note"><span aria-hidden="true">✦</span>{t.hero.note}</p>
          </div>
          <div className="hero-stats" aria-label="Quick facts">
            {t.hero.stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
        </section>

        <section id="stay" className="section intro-section">
          <div className="section-heading centered">
            <p className="eyebrow">{t.intro.eyebrow}</p>
            <h2>{t.intro.title}</h2>
            <p>{t.intro.body}</p>
          </div>
          <div className="stay-grid">
            {t.stays.map((stay, index) => (
              <article className="stay-card" key={stay.title}>
                <div className="stay-image-wrap">
                  <img src={stay.image} alt={stay.title} loading="lazy" />
                  <span className="image-number">0{index + 1}</span>
                </div>
                <div className="stay-content">
                  <p className="eyebrow">{stay.label}</p>
                  <h3>{stay.title}</h3>
                  <p>{stay.body}</p>
                  <ul className="check-list">{stay.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <a className="text-link" href="#contact">{t.common.availability}<span aria-hidden="true">→</span></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="pool" className="pool-section">
          <div className="pool-image-panel">
            <img src="/media/hotel/pool-day-main.jpg" alt="Luis Pool, children’s pool and sun terrace in daylight" loading="lazy" />
            <div className="vertical-caption">{t.pool.caption}</div>
          </div>
          <div className="pool-copy-panel">
            <p className="eyebrow light">{t.pool.eyebrow}</p>
            <h2>{t.pool.title}</h2>
            <p>{t.pool.body}</p>
            <ul className="detail-list">{t.pool.points.map((point) => <li key={point}><span aria-hidden="true">•</span>{point}</li>)}</ul>
            <a className="text-link light-link" href="#gallery">{t.nav.gallery}<span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section className="section amenities-section">
          <div className="section-heading split-heading">
            <div><p className="eyebrow">{t.amenities.eyebrow}</p><h2>{t.amenities.title}</h2></div>
            <p>{t.intro.body}</p>
          </div>
          <div className="amenities-grid">
            {t.amenities.items.map((item, index) => <div className="amenity" key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></div>)}
          </div>
        </section>

        <section id="gallery" className="section gallery-section">
          <div className="section-heading centered">
            <p className="eyebrow">{t.gallery.eyebrow}</p>
            <h2>{t.gallery.title}</h2>
            <p>{t.gallery.body}</p>
          </div>
          <div className="gallery-chapters">
            {galleryChapters.map((chapter, chapterIndex) => (
              <article className={`gallery-chapter${chapterIndex === 1 ? " gallery-chapter-reverse" : ""}`} key={chapter.copy.title}>
                <header className="gallery-chapter-header">
                  <div>
                    <p className="eyebrow">{chapter.copy.label}</p>
                    <h3>{chapter.copy.title}</h3>
                  </div>
                  <p>{chapter.copy.body}</p>
                </header>
                <div className="gallery-story">
                  <button type="button" className="gallery-feature" onClick={() => setLightbox(chapter.offset)} aria-label={`${t.gallery.open}: ${chapter.images[0].alt}`}>
                    <img src={chapter.images[0].src} alt={chapter.images[0].alt} loading="lazy" />
                    <span className="gallery-expand" aria-hidden="true">↗</span>
                    <span className="gallery-caption">{chapter.copy.caption}</span>
                  </button>
                  <div className="gallery-rail" aria-label={chapter.copy.title}>
                    {chapter.images.slice(1).map((image, index) => (
                      <button type="button" className="gallery-thumb" key={image.src} onClick={() => setLightbox(chapter.offset + index + 1)} aria-label={`${t.gallery.open}: ${image.alt}`}>
                        <img src={image.src} alt={image.alt} loading="lazy" />
                        <span aria-hidden="true">{String(index + 2).padStart(2, "0")}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="houses" className="houses-section">
          <div className="houses-visual">
            <img className="houses-main" src="/media/houses/houses-exterior.jpg" alt="Whitewashed Luis Pool Houses with stone details" loading="lazy" />
            <img className="houses-inset" src="/media/houses/houses-interior.jpg" alt="Modern interior of a Luis Pool House" loading="lazy" />
          </div>
          <div className="houses-copy">
            <p className="eyebrow">{t.houses.eyebrow}</p>
            <h2>{t.houses.title}</h2>
            <p>{t.houses.body}</p>
            <ul className="check-list">{t.houses.points.map((point) => <li key={point}>{point}</li>)}</ul>
            <a className="button button-dark" href={housesUrl} target="_blank" rel="noreferrer">{t.houses.button}<span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section id="location" className="section location-section">
          <div className="location-copy">
            <p className="eyebrow">{t.location.eyebrow}</p>
            <h2>{t.location.title}</h2>
            <p>{t.location.body}</p>
            <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">{t.location.map}<span aria-hidden="true">↗</span></a>
          </div>
          <div className="distance-list">
            {t.location.distances.map(([place, distance]) => <div key={place}><span>{place}</span><strong>{distance}</strong></div>)}
          </div>
          <figure className="location-image">
            <img src="/media/hotel/antimachia-castle.jpg" alt="Antimachia Castle on Kos" loading="lazy" />
            <figcaption>Antimachia · Kos</figcaption>
          </figure>
        </section>

        <section className="story-section">
          <div className="story-image"><img src="/media/hotel/welcome-detail.jpg" alt="A flower and fresh towels welcoming guests" loading="lazy" /></div>
          <div className="story-copy">
            <p className="eyebrow light">{t.story.eyebrow}</p>
            <h2>{t.story.title}</h2>
            <p>{t.story.body}</p>
            <strong>{t.story.signature}</strong>
          </div>
        </section>

        <section className="section info-section">
          <div className="section-heading centered"><p className="eyebrow">{t.info.eyebrow}</p><h2>{t.info.title}</h2></div>
          <div className="info-grid">
            {t.info.cards.map((card, index) => <article key={card.title}><span>0{index + 1}</span><h3>{card.title}</h3><p>{card.body}</p></article>)}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-intro">
            <p className="eyebrow light">{t.contact.eyebrow}</p>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.body}</p>
            <div className="contact-badges"><span>✓ {t.contact.direct}</span><span>↗ {t.contact.reply}</span></div>
            <div className="contact-image"><img src="/media/hotel/pool-sunset.jpg" alt="Sunset over Luis Pool" loading="lazy" /></div>
          </div>

          <form className="contact-form" action="https://formsubmit.co/info@luispool.gr" method="POST" onSubmit={submitAvailability}>
            <input type="hidden" name="_subject" value="Luis Pool website availability request" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_url" value={`https://luis-pool-mastichari.andreadikos.chatgpt.site/${lang}#contact`} />
            <input type="hidden" name="_next" value={`https://luis-pool-mastichari.andreadikos.chatgpt.site/${lang}?sent=1#contact`} />
            <input className="honey-field" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <div className="form-grid">
              <label><span>{t.contact.fields.name}</span><input name="name" autoComplete="name" required /></label>
              <label><span>{t.contact.fields.email}</span><input type="email" name="email" autoComplete="email" required /></label>
              <label className="full"><span>{t.contact.fields.phone}</span><input type="tel" name="phone" autoComplete="tel" /></label>
              <label><span>{t.contact.fields.arrival}</span><input type="date" name="arrival" required /></label>
              <label><span>{t.contact.fields.departure}</span><input type="date" name="departure" required /></label>
              <label><span>{t.contact.fields.guests}</span><input type="number" name="guests" min="1" max="20" defaultValue="2" required /></label>
              <label><span>{t.contact.fields.stay}</span><select name="preferred_stay">{t.contact.options.map((option) => <option key={option}>{option}</option>)}</select></label>
              <label className="full"><span>{t.contact.fields.message}</span><textarea name="message" rows={5} placeholder={t.contact.placeholder} /></label>
            </div>
            <label className="consent"><input type="checkbox" name="privacy_consent" value="yes" required /><span>{t.contact.fields.consent}</span></label>
            <button className="button button-coral submit-button" type="submit" disabled={formStatus === "sending"}>{formStatus === "sending" ? t.contact.sending : t.contact.send}<span aria-hidden="true">→</span></button>
            {formStatus === "success" && <p className="form-status success" role="status">{t.contact.success}</p>}
            {formStatus === "error" && <p className="form-status error" role="alert">{t.contact.error}</p>}
            <p className="email-alternative">{t.contact.alternative} <a href="mailto:info@luispool.gr">info@luispool.gr</a></p>
          </form>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top"><span className="brand-mark">LP</span><span><strong>Luis Pool</strong><small>Mastichari · Kos</small></span></a>
        <p>{t.footer}</p>
        <div><a href="mailto:info@luispool.gr">info@luispool.gr</a><a href={mapUrl} target="_blank" rel="noreferrer">Google Maps ↗</a></div>
        <small>© {new Date().getFullYear()} Luis Pool Mastichari</small>
      </footer>

      <a className="mobile-book" href="#contact">{t.common.availability}<span aria-hidden="true">→</span></a>

      {lightbox !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={galleryImages[lightbox].alt}>
          <button className="lightbox-close" type="button" onClick={() => setLightbox(null)} aria-label={t.gallery.close}>×</button>
          <button className="lightbox-arrow previous" type="button" onClick={(event) => { event.stopPropagation(); setLightbox((lightbox - 1 + galleryImages.length) % galleryImages.length); }} aria-label={t.gallery.previous}>←</button>
          <figure><img src={galleryImages[lightbox].src} alt={galleryImages[lightbox].alt} /><figcaption>{galleryImages[lightbox].alt}</figcaption></figure>
          <button className="lightbox-arrow next" type="button" onClick={(event) => { event.stopPropagation(); setLightbox((lightbox + 1) % galleryImages.length); }} aria-label={t.gallery.next}>→</button>
        </div>
      )}
    </div>
  );
}
