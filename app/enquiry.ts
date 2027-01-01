import { copy, type Language } from "./content";

export const hotelEmail = "info@luispool.gr";
export const subject = "Luis Pool website availability request";

// Keep the native form for clients without JavaScript. With JavaScript, wait
// for a positive reply so a provider outage doesn't navigate away from the form.
export async function sendEnquiry(fields: FormData, request = fetch): Promise<boolean> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await request(`https://formsubmit.co/ajax/${hotelEmail}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: fields,
      signal: controller.signal,
      credentials: "omit",
      redirect: "error",
    });
    if (!response.ok) return false;
    const result = await response.json();
    return result?.success === true || result?.success === "true";
  } catch {
    // A timeout may happen after a POST reached the service. Never retry automatically.
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

export function emailText(fields: FormData, lang: Language) {
  const labels = copy[lang].contact.fields;
  const rows = [
    [labels.name, "name"], [labels.email, "email"], [labels.phone, "phone"],
    [labels.arrival, "arrival"], [labels.departure, "departure"],
    [labels.guests, "guests"], [labels.stay, "preferred_stay"], [labels.message, "message"],
  ];
  return rows.filter(([, name]) => fields.get(name))
    .map(([label, name]) => `${label} — ${fields.get(name)}`).join("\r\n");
}

export function emailDraft(message: string) {
  return `mailto:${hotelEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

export const deliveryCopy = {
  en: {
    sending: "Sending…",
    problem: "We couldn’t confirm delivery. Your details are still here.",
    help: "Open the draft and send it from your email app, or copy your details into an email to",
    draft: "Open email draft",
    copy: "Copy details",
    copied: "Details copied",
    manual: "Select and copy your details",
  },
  it: {
    sending: "Invio in corso…",
    problem: "Non abbiamo ricevuto conferma dell’invio. I tuoi dati sono ancora qui.",
    help: "Apri la bozza e inviala dalla tua app di posta, oppure copia i dati in un’email a",
    draft: "Apri la bozza",
    copy: "Copia i dati",
    copied: "Dati copiati",
    manual: "Seleziona e copia i tuoi dati",
  },
  de: {
    sending: "Wird gesendet…",
    problem: "Wir konnten den Versand nicht bestätigen. Ihre Angaben sind noch da.",
    help: "Öffnen und versenden Sie den Entwurf in Ihrer E-Mail-App oder kopieren Sie Ihre Angaben in eine E-Mail an",
    draft: "E-Mail-Entwurf öffnen",
    copy: "Angaben kopieren",
    copied: "Angaben kopiert",
    manual: "Angaben auswählen und kopieren",
  },
};
