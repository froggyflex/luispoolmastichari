import Link from "next/link";
import { menuByLanguage, type MenuLanguage } from "./menu-data";

const pageCopy = {
  en: {
    language: "Language",
    home: "Back to the hotel",
    eyebrow: "Pool bar · Mastichari",
    title: "Pool Bar Menu",
    intro: "Breakfast, relaxed lunches, Greek favourites and drinks by the pool.",
    note: "Please tell our team about any allergies or dietary requirements before ordering.",
  },
  it: {
    language: "Lingua",
    home: "Torna all'hotel",
    eyebrow: "Pool bar · Mastichari",
    title: "Menu del Pool Bar",
    intro: "Colazione, pranzi informali, specialità greche e bevande a bordo piscina.",
    note: "Informate il nostro staff di eventuali allergie o esigenze alimentari prima di ordinare.",
  },
};

export default function MenuPage({ language }: { language: MenuLanguage }) {
  const copy = pageCopy[language];
  const sections = menuByLanguage[language];

  return (
    <div className="menu-page" lang={language}>
      <a className="skip-link" href="#menu-content">{language === "it" ? "Vai al menu" : "Skip to menu"}</a>

      <header className="menu-page-header">
        <a className="brand" href={language === "it" ? "/it" : "/en"} aria-label="Luis Pool Mastichari home">
          <span className="brand-mark">LP</span>
          <span><strong>Luis Pool</strong><small>Mastichari · Kos</small></span>
        </a>

        <div className="menu-header-tools">
          <a className="menu-home-link" href={language === "it" ? "/it" : "/en"}>{copy.home}</a>
          <div className="language-switcher" aria-label={copy.language}>
            <Link href="/menu" aria-current={language === "en" ? "page" : undefined}>EN</Link>
            <Link href="/menu/italian" aria-current={language === "it" ? "page" : undefined}>IT</Link>
          </div>
        </div>
      </header>

      <main id="menu-content">
        <section className="menu-hero">
          <img src="/media/hotel/gallery-pool-bar.jpg" alt="Luis Pool bar beside the swimming pool" fetchPriority="high" />
          <div className="menu-hero-shade" />
          <div className="menu-hero-copy">
            <p className="eyebrow light">{copy.eyebrow}</p>
            <h1>{copy.title}</h1>
            <p>{copy.intro}</p>
          </div>
        </section>

        <nav className="menu-index" aria-label={language === "it" ? "Categorie del menu" : "Menu categories"}>
          <div>
            {sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}
          </div>
        </nav>

        <div className="menu-sections">
          {sections.map((section, index) => (
            <section id={section.id} className="menu-section" key={section.id}>
              <div className="menu-section-heading">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h2>{section.title}</h2>
              </div>
              <div className="menu-items">
                {section.items.map((item) => (
                  <article className="menu-item" key={`${section.id}-${item.name}`}>
                    <div className="menu-item-line">
                      <h3>{item.name}</h3>
                      <span aria-hidden="true" />
                      <strong>{item.price}</strong>
                    </div>
                    {item.description && <p>{item.description}</p>}
                  </article>
                ))}
              </div>
            </section>
          ))}

          <p className="menu-allergy-note">{copy.note}</p>
        </div>
      </main>

      <footer className="menu-footer">
        <a className="brand" href={language === "it" ? "/it" : "/en"}>
          <span className="brand-mark">LP</span>
          <span><strong>Luis Pool</strong><small>Mastichari · Kos</small></span>
        </a>
        <p>Family-run hospitality since 1992</p>
      </footer>
    </div>
  );
}
