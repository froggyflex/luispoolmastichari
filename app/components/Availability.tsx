import { useRef, useState, useSyncExternalStore, type FormEvent, type RefObject } from "react";
import { copy, type Language } from "../content";
import { deliveryCopy, emailDraft, emailText, hotelEmail, sendEnquiry, subject } from "../enquiry";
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
  const labels = deliveryCopy[lang];
  const [delivery, setDelivery] = useState<"idle" | "pending" | "unknown">("idle");
  const [backup, setBackup] = useState<"ready" | "copied" | "manual">("ready");
  const [manualText, setManualText] = useState("");
  const busy = useRef(false);
  const recovery = useRef<HTMLDivElement>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    const fields = new FormData(event.currentTarget);
    setDelivery("pending");
    setBackup("ready");
    if (await sendEnquiry(fields)) {
      window.location.assign(`/${lang}?sent=1#contact`);
      return;
    }
    busy.current = false;
    setDelivery("unknown");
    requestAnimationFrame(() => recovery.current?.focus());
  }

  async function useEmail(form: HTMLFormElement, compose: boolean) {
    if (!form.reportValidity()) return;
    const body = emailText(new FormData(form), lang);
    if (compose) {
      const draft = emailDraft(body);
      if (draft.length <= 1900) {
        window.location.href = draft;
      } else {
        // Avoid silently truncating long messages in an email client.
        setManualText(body);
        setBackup("manual");
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(body);
      setBackup("copied");
    } catch {
      setManualText(body);
      setBackup("manual");
    }
  }

  return (
    <section id="contact" className="contact-section padded">
      <div className="contact-intro">
        <Icon name="mark" className="footer-mark" />
        <p className="eyebrow">{t.contact.eyebrow}</p>
        <h2>{t.contact.title}</h2>
        {sent && delivery === "idle" && <p className="form-status" role="status">{t.contact.success}</p>}
        <p className="text">{t.contact.body}</p>
        <a className="line" href="mailto:info@luispool.gr">info@luispool.gr</a>
        <p className="signature">{t.story.signature}</p>
      </div>
      <form className="contact-form" action={`https://formsubmit.co/${hotelEmail}`} method="POST"
        onSubmit={submit} onInput={() => setBackup("ready")}>
        <input type="hidden" name="_subject" value={subject} />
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
        <button className="pill dark submit-button" type="submit" disabled={delivery === "pending"}>
          {delivery === "pending" ? labels.sending : t.contact.send}
        </button>
        {delivery === "unknown" && (
          <div className="enquiry-backup" tabIndex={-1} ref={recovery}>
            <strong role="alert">{labels.problem}</strong>
            <p>{labels.help} <a href={`mailto:${hotelEmail}`}>{hotelEmail}</a>.</p>
            <div className="backup-actions">
              <button type="button" className="pill dark" onClick={e => useEmail(e.currentTarget.form!, true)}>{labels.draft}</button>
              <button type="button" className="line" onClick={e => useEmail(e.currentTarget.form!, false)}>
                <span aria-live="polite">{backup === "copied" ? labels.copied : labels.copy}</span>
              </button>
            </div>
            {backup === "manual" && <label>{labels.manual}<textarea readOnly value={manualText} onFocus={e => e.currentTarget.select()} /></label>}
          </div>
        )}
        <p className="email-alternative">{t.contact.alternative} <a href="mailto:info@luispool.gr">info@luispool.gr</a></p>
      </form>
    </section>
  );
}
