import { useSyncExternalStore, type RefObject } from "react";
import { copy, type Language } from "../content";
import { Icon } from "./Icons";

// FormSubmit navigates back to /{lang}?sent=1#contact after a native POST.
// Read the query after hydration without changing the server-rendered fields.
function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  return () => window.removeEventListener("popstate", notify);
}

function hasReceipt() {
  return new URLSearchParams(location.search).get("sent") === "1";
}

export default function Availability({ lang, preferred }: {
  lang: Language;
  preferred: RefObject<HTMLSelectElement | null>;
}) {
  const t = copy[lang];
  const sent = useSyncExternalStore(subscribe, hasReceipt, () => false);
  return (
    <section id="contact" className="contact-section padded">
      <div className="contact-intro">
        <Icon name="mark" className="footer-mark" />
        <p className="eyebrow">{t.contact.eyebrow}</p>
        <h2>{t.contact.title}</h2>
        {sent && <p className="form-status" role="status">{t.contact.success}</p>}
        <p className="text">{t.contact.body}</p>
        <a className="line" href="mailto:info@luispool.gr">info@luispool.gr</a>
        <p className="signature">{t.story.signature}</p>
      </div>
      <form className="contact-form" action="https://formsubmit.co/info@luispool.gr" method="POST">
        <input type="hidden" name="_subject" value="Luis Pool website availability request" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_url" value={`https://luispoolmastichari.com/${lang}#contact`} />
        <input type="hidden" name="_next" value={`https://luispoolmastichari.com/${lang}?sent=1#contact`} />
        <input className="honey-field" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <div className="form-grid">
          <label><span>{t.contact.fields.name}</span><input name="name" autoComplete="name" required /></label>
          <label><span>{t.contact.fields.email}</span><input type="email" name="email" autoComplete="email" required /></label>
          <label className="full"><span>{t.contact.fields.phone}</span><input type="tel" name="phone" autoComplete="tel" /></label>
          <label><span>{t.contact.fields.arrival}</span><input type="date" name="arrival" required /></label>
          <label><span>{t.contact.fields.departure}</span><input type="date" name="departure" required /></label>
          <label><span>{t.contact.fields.guests}</span><input type="number" name="guests" min="1" max="20" defaultValue="2" required /></label>
          <label><span>{t.contact.fields.stay}</span><select name="preferred_stay" ref={preferred}>{t.contact.options.map((option) => <option key={option}>{option}</option>)}</select></label>
          <label className="full"><span>{t.contact.fields.message}</span><textarea name="message" rows={5} placeholder={t.contact.placeholder} /></label>
        </div>
        <label className="consent"><input type="checkbox" name="privacy_consent" value="yes" required /><span>{t.contact.fields.consent}</span></label>
        <button className="pill dark submit-button" type="submit">{t.contact.send}</button>
        <p className="email-alternative">{t.contact.alternative} <a href="mailto:info@luispool.gr">info@luispool.gr</a></p>
      </form>
    </section>
  );
}
