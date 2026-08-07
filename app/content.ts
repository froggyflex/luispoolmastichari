export const languages = ["en", "it", "de"] as const;
export type Language = (typeof languages)[number];

export type SiteCopy = {
  langName: string;
  skip: string;
  nav: { stay: string; pool: string; gallery: string; houses: string; location: string; contact: string };
  common: { availability: string; explore: string; learnMore: string; email: string; map: string };
  hero: { eyebrow: string; title: string; body: string; note: string; stats: [string, string][] };
  intro: { eyebrow: string; title: string; body: string };
  stays: {
    label: string;
    title: string;
    body: string;
    features: string[];
    image: string;
  }[];
  pool: { eyebrow: string; title: string; body: string; points: string[]; caption: string };
  amenities: { eyebrow: string; title: string; items: string[] };
  gallery: {
    eyebrow: string;
    title: string;
    body: string;
    chapters: { label: string; title: string; body: string; caption: string }[];
    open: string;
    close: string;
    previous: string;
    next: string;
  };
  houses: { eyebrow: string; title: string; body: string; points: string[]; button: string };
  location: { eyebrow: string; title: string; body: string; distances: [string, string][]; map: string };
  story: { eyebrow: string; title: string; body: string; signature: string };
  info: { eyebrow: string; title: string; cards: { title: string; body: string }[] };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    direct: string;
    reply: string;
    fields: { name: string; email: string; phone: string; arrival: string; departure: string; guests: string; stay: string; message: string; consent: string };
    options: string[];
    placeholder: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    alternative: string;
  };
  footer: string;
};

export const copy: Record<Language, SiteCopy> = {
  en: {
    langName: "English",
    skip: "Skip to content",
    nav: { stay: "Stay", pool: "Pool & bar", gallery: "Gallery", houses: "Houses", location: "Location", contact: "Contact" },
    common: { availability: "Request availability", explore: "Explore your stay", learnMore: "Discover more", email: "Email us", map: "Open in Google Maps" },
    hero: {
      eyebrow: "Family-run stays in Mastichari, Kos",
      title: "Easy island days, welcomed like family.",
      body: "Relaxed studios and family apartments, a sun-filled pool and personal hospitality—just a short walk from Mastichari beach and harbour.",
      note: "Direct enquiries with Nikos & Paola",
      stats: [["350 m", "to Mastichari Beach"], ["5 km", "to Kos Airport"], ["Since 2003", "family hospitality"]],
    },
    intro: {
      eyebrow: "Stay your way",
      title: "Two places to feel at home",
      body: "Luis Pool and Luis Pool Family bring together practical self-catering comfort and the warmth of a small local team. Choose the setting that fits your trip and ask us directly about the best available option.",
    },
    stays: [
      { label: "Poolside living", title: "Luis Pool Studios", body: "Bright, relaxed studios close to the pool and snack bar—an easy base for couples, friends and independent island days.", features: ["Equipped kitchenette", "Private balcony", "Daily cleaning", "Pool access"], image: "/media/hotel/apartment-studio.jpg" },
      { label: "Room to settle in", title: "Luis Pool Family", body: "Studios and family apartments in the newer Luis Pool Family building, designed for comfortable, flexible stays in Mastichari.", features: ["Kitchen facilities", "Comfortable living space", "Balcony", "Family-friendly setting"], image: "/media/hotel/apartment-bedroom.jpg" },
    ],
    pool: {
      eyebrow: "The heart of Luis Pool",
      title: "Slow mornings. Sunny afternoons. Dinner by the water.",
      body: "Start with breakfast, cool off in the pool, find a quiet sunbed and stay for drinks or a relaxed evening meal. The snack bar is the social heart of the property, always with the local team nearby.",
      points: ["Pool open daily 08:30–19:00", "Snack bar from 08:30 until late", "Breakfast and laundry service on request", "Greek and international flavours"],
      caption: "Poolside days in Mastichari",
    },
    amenities: { eyebrow: "Everything you need", title: "Simple comforts, thoughtfully covered", items: ["Free Wi-Fi", "Equipped kitchen", "Kettle & fridge", "Air conditioning on request", "Private balcony", "Satellite TV", "Safety deposit box", "Hairdryer", "Daily cleaning", "Free parking", "Airport transfer on request", "Breakfast on request"] },
    gallery: {
      eyebrow: "A closer look",
      title: "See how a day at Luis Pool unfolds",
      body: "A guided look at the two parts of your stay: relaxed hours around the pool and the practical comfort of your own space.",
      chapters: [
        { label: "Chapter 01 · Pool & outdoor living", title: "From the first swim to sunset", body: "Begin beside the water, settle under a parasol and move between the sun terrace, snack bar and pool as the day slows down.", caption: "The pool, sun terrace and evening atmosphere" },
        { label: "Chapter 02 · Studios & rooms", title: "Simple spaces made for easy stays", body: "Step inside the sleeping, living and kitchen areas, with private balconies and the essentials for a comfortable self-catering holiday.", caption: "Rooms, studios and practical details" },
      ],
      open: "Open photo", close: "Close gallery", previous: "Previous photo", next: "Next photo",
    },
    houses: { eyebrow: "More ways to stay", title: "Discover Luis Pool Houses", body: "Prefer a private holiday house? Explore whitewashed, stone-detailed homes with modern interiors, private outdoor spaces and the same direct local welcome.", points: ["Private outdoor areas", "Modern self-catering interiors", "Near the Luis Pool setting"], button: "Preview the Houses website" },
    location: { eyebrow: "Mastichari, Kos", title: "Beach days and village evenings, close at hand", body: "Mastichari is a friendly fishing village known for sandy beaches, harbour tavernas and beautiful sunsets. Ferries, local excursions and island day trips are easy to arrange from here.", distances: [["Mastichari Beach", "350 m"], ["Taxi station", "350 m"], ["Kos Airport", "5 km"], ["Lido Waterpark", "6 km"], ["Antimachia Castle", "8 km"], ["Dolphin Bay", "2.2 km"]], map: "Find Luis Pool on the map" },
    story: { eyebrow: "Hosted by Nikos & Paola", title: "A family welcome since 2003", body: "Luis Pool began with its pool and snack bar in 2003, followed by Luis Pool Family in 2012. Today the same family spirit shapes every stay: friendly help, local knowledge and a direct conversation from your first enquiry.", signature: "We speak Greek, Italian and English." },
    info: { eyebrow: "Good to know", title: "Plan an easy arrival", cards: [{ title: "Reception", body: "Open daily from 07:00 to 23:00." }, { title: "Check-in & check-out", body: "Check-in from 13:00. Check-out by 10:30." }, { title: "Housekeeping", body: "Cleaning is provided daily and towels are changed three times per week." }, { title: "Payments", body: "Cash and major credit cards are accepted." }] },
    contact: {
      eyebrow: "Book direct",
      title: "Tell us about your stay",
      body: "Send your dates, number of guests and preferred accommodation. Nikos and Paola will reply directly with availability and the best-fit option.",
      direct: "Direct contact, no booking platform",
      reply: "Replies are sent from info@luispool.gr",
      fields: { name: "Name", email: "Email", phone: "Phone / WhatsApp (optional)", arrival: "Arrival", departure: "Departure", guests: "Guests", stay: "Preferred stay", message: "Message", consent: "I agree that my details may be used to answer this availability request." },
      options: ["No preference", "Luis Pool Studios", "Luis Pool Family", "Luis Pool Houses"],
      placeholder: "Tell us who is travelling and anything that would help us recommend the right stay.",
      send: "Send availability request",
      sending: "Sending request…",
      success: "Thank you. Your availability request has been sent to Nikos and Paola.",
      error: "We could not send your request. Please try again or email info@luispool.gr directly.",
      alternative: "Prefer email? Write directly to",
    },
    footer: "Family-run stays in Mastichari, Kos.",
  },
  it: {
    langName: "Italiano",
    skip: "Vai al contenuto",
    nav: { stay: "Soggiorno", pool: "Piscina e bar", gallery: "Galleria", houses: "Case", location: "Posizione", contact: "Contatti" },
    common: { availability: "Richiedi disponibilità", explore: "Scopri il soggiorno", learnMore: "Scopri di più", email: "Scrivici", map: "Apri in Google Maps" },
    hero: {
      eyebrow: "Ospitalità familiare a Mastichari, Kos",
      title: "Giornate semplici sull’isola, accolti come in famiglia.",
      body: "Monolocali e appartamenti per famiglie, una piscina piena di sole e un’ospitalità autentica, a pochi passi dalla spiaggia e dal porto di Mastichari.",
      note: "Richieste dirette a Nikos e Paola",
      stats: [["350 m", "dalla spiaggia di Mastichari"], ["5 km", "dall’aeroporto di Kos"], ["Dal 2003", "ospitalità in famiglia"]],
    },
    intro: { eyebrow: "Il soggiorno che fa per te", title: "Due soluzioni per sentirsi a casa", body: "Luis Pool e Luis Pool Family uniscono la comodità di un alloggio indipendente al calore di un piccolo team locale. Scegli l’ambiente adatto al tuo viaggio e chiedici direttamente la migliore disponibilità." },
    stays: [
      { label: "Vita a bordo piscina", title: "Luis Pool Studios", body: "Monolocali luminosi e informali vicino alla piscina e allo snack bar: una base comoda per coppie, amici e giornate in libertà.", features: ["Angolo cottura attrezzato", "Balcone privato", "Pulizia quotidiana", "Accesso alla piscina"], image: "/media/hotel/apartment-studio.jpg" },
      { label: "Più spazio per rilassarsi", title: "Luis Pool Family", body: "Monolocali e appartamenti familiari nell’edificio più recente, pensati per soggiorni comodi e flessibili a Mastichari.", features: ["Cucina attrezzata", "Zona giorno confortevole", "Balcone", "Ambiente adatto alle famiglie"], image: "/media/hotel/apartment-bedroom.jpg" },
    ],
    pool: { eyebrow: "Il cuore di Luis Pool", title: "Mattine lente. Pomeriggi al sole. Cena vicino all’acqua.", body: "Inizia con la colazione, rinfrescati in piscina, trova un lettino tranquillo e fermati per un drink o una cena rilassata. Lo snack bar è il cuore sociale della struttura, con il team sempre vicino.", points: ["Piscina aperta ogni giorno 08:30–19:00", "Snack bar dalle 08:30 fino a sera", "Colazione e lavanderia su richiesta", "Sapori greci e internazionali"], caption: "Giornate a bordo piscina a Mastichari" },
    amenities: { eyebrow: "Tutto ciò che serve", title: "Comfort semplici, curati con attenzione", items: ["Wi-Fi gratuito", "Cucina attrezzata", "Bollitore e frigorifero", "Aria condizionata su richiesta", "Balcone privato", "TV satellitare", "Cassaforte", "Asciugacapelli", "Pulizia quotidiana", "Parcheggio gratuito", "Transfer aeroportuale su richiesta", "Colazione su richiesta"] },
    gallery: {
      eyebrow: "Uno sguardo più da vicino",
      title: "Scopri come scorre una giornata al Luis Pool",
      body: "Un percorso attraverso i due momenti del soggiorno: il relax intorno alla piscina e la comodità pratica del proprio spazio.",
      chapters: [
        { label: "Capitolo 01 · Piscina e spazi esterni", title: "Dal primo bagno fino al tramonto", body: "Inizia vicino all’acqua, rilassati sotto l’ombrellone e passa dalla terrazza allo snack bar mentre la giornata rallenta.", caption: "La piscina, la terrazza solarium e l’atmosfera serale" },
        { label: "Capitolo 02 · Monolocali e camere", title: "Spazi semplici per un soggiorno comodo", body: "Scopri le zone notte, giorno e cucina, con balconi privati e tutto il necessario per una vacanza indipendente.", caption: "Camere, monolocali e dettagli pratici" },
      ],
      open: "Apri foto", close: "Chiudi galleria", previous: "Foto precedente", next: "Foto successiva",
    },
    houses: { eyebrow: "Altri modi di soggiornare", title: "Scopri Luis Pool Houses", body: "Preferisci una casa vacanze privata? Scopri abitazioni bianche con dettagli in pietra, interni moderni, spazi esterni privati e la stessa accoglienza locale.", points: ["Spazi esterni privati", "Interni moderni con cucina", "Vicino a Luis Pool"], button: "Anteprima del sito Houses" },
    location: { eyebrow: "Mastichari, Kos", title: "Spiaggia e serate in paese, tutto vicino", body: "Mastichari è un accogliente villaggio di pescatori, noto per le spiagge sabbiose, le taverne del porto e i bellissimi tramonti. Da qui è facile organizzare traghetti ed escursioni.", distances: [["Spiaggia di Mastichari", "350 m"], ["Stazione taxi", "350 m"], ["Aeroporto di Kos", "5 km"], ["Lido Waterpark", "6 km"], ["Castello di Antimachia", "8 km"], ["Dolphin Bay", "2,2 km"]], map: "Trova Luis Pool sulla mappa" },
    story: { eyebrow: "Nikos e Paola vi danno il benvenuto", title: "Ospitalità familiare dal 2003", body: "Luis Pool nasce nel 2003 con la piscina e lo snack bar; nel 2012 arriva Luis Pool Family. Oggi lo stesso spirito familiare accompagna ogni soggiorno: disponibilità, consigli locali e contatto diretto fin dalla prima richiesta.", signature: "Parliamo greco, italiano e inglese." },
    info: { eyebrow: "Informazioni utili", title: "Organizza un arrivo senza pensieri", cards: [{ title: "Reception", body: "Aperta tutti i giorni dalle 07:00 alle 23:00." }, { title: "Check-in e check-out", body: "Check-in dalle 13:00. Check-out entro le 10:30." }, { title: "Pulizie", body: "Pulizia quotidiana e cambio asciugamani tre volte a settimana." }, { title: "Pagamenti", body: "Si accettano contanti e le principali carte di credito." }] },
    contact: {
      eyebrow: "Prenota direttamente",
      title: "Raccontaci il tuo viaggio",
      body: "Invia le date, il numero di ospiti e l’alloggio preferito. Nikos e Paola risponderanno direttamente con la disponibilità e la soluzione più adatta.",
      direct: "Contatto diretto, senza piattaforme",
      reply: "La risposta arriverà da info@luispool.gr",
      fields: { name: "Nome", email: "Email", phone: "Telefono / WhatsApp (facoltativo)", arrival: "Arrivo", departure: "Partenza", guests: "Ospiti", stay: "Sistemazione preferita", message: "Messaggio", consent: "Accetto che i miei dati siano utilizzati per rispondere a questa richiesta di disponibilità." },
      options: ["Nessuna preferenza", "Luis Pool Studios", "Luis Pool Family", "Luis Pool Houses"],
      placeholder: "Dicci chi viaggia con te e ciò che può aiutarci a consigliare la soluzione giusta.",
      send: "Invia richiesta di disponibilità",
      sending: "Invio della richiesta…",
      success: "Grazie. La tua richiesta di disponibilità è stata inviata a Nikos e Paola.",
      error: "Non è stato possibile inviare la richiesta. Riprova oppure scrivi direttamente a info@luispool.gr.",
      alternative: "Preferisci l’email? Scrivi direttamente a",
    },
    footer: "Ospitalità familiare a Mastichari, Kos.",
  },
  de: {
    langName: "Deutsch",
    skip: "Zum Inhalt springen",
    nav: { stay: "Unterkünfte", pool: "Pool & Bar", gallery: "Galerie", houses: "Ferienhäuser", location: "Lage", contact: "Kontakt" },
    common: { availability: "Verfügbarkeit anfragen", explore: "Unterkunft entdecken", learnMore: "Mehr entdecken", email: "E-Mail senden", map: "In Google Maps öffnen" },
    hero: {
      eyebrow: "Familiengeführte Unterkünfte in Mastichari, Kos",
      title: "Entspannte Inseltage – willkommen wie bei Freunden.",
      body: "Gemütliche Studios und Familienapartments, ein sonniger Pool und persönliche Gastfreundschaft – nur wenige Gehminuten vom Strand und Hafen von Mastichari entfernt.",
      note: "Direkte Anfrage bei Nikos & Paola",
      stats: [["350 m", "zum Strand von Mastichari"], ["5 km", "zum Flughafen Kos"], ["Seit 2003", "familiäre Gastfreundschaft"]],
    },
    intro: { eyebrow: "Urlaub nach Ihrem Geschmack", title: "Zwei Häuser zum Wohlfühlen", body: "Luis Pool und Luis Pool Family verbinden praktischen Selbstversorger-Komfort mit der Herzlichkeit eines kleinen lokalen Teams. Wählen Sie die passende Unterkunft und fragen Sie uns direkt nach der besten verfügbaren Option." },
    stays: [
      { label: "Wohnen am Pool", title: "Luis Pool Studios", body: "Helle, entspannte Studios nahe Pool und Snackbar – ideal für Paare, Freunde und unabhängige Inseltage.", features: ["Ausgestattete Küchenzeile", "Privater Balkon", "Tägliche Reinigung", "Poolzugang"], image: "/media/hotel/apartment-studio.jpg" },
      { label: "Mehr Raum zum Ankommen", title: "Luis Pool Family", body: "Studios und Familienapartments im neueren Luis-Pool-Family-Gebäude für komfortable, flexible Aufenthalte in Mastichari.", features: ["Küchenausstattung", "Gemütlicher Wohnbereich", "Balkon", "Familienfreundliches Umfeld"], image: "/media/hotel/apartment-bedroom.jpg" },
    ],
    pool: { eyebrow: "Das Herz von Luis Pool", title: "Ruhige Morgen. Sonnige Nachmittage. Abendessen am Wasser.", body: "Beginnen Sie mit dem Frühstück, erfrischen Sie sich im Pool, finden Sie eine ruhige Sonnenliege und bleiben Sie auf einen Drink oder ein entspanntes Abendessen. Die Snackbar ist der gesellige Mittelpunkt der Anlage.", points: ["Pool täglich 08:30–19:00 Uhr", "Snackbar ab 08:30 Uhr bis spät", "Frühstück und Wäscheservice auf Anfrage", "Griechische und internationale Küche"], caption: "Pooltage in Mastichari" },
    amenities: { eyebrow: "Alles, was Sie brauchen", title: "Einfacher Komfort, aufmerksam gestaltet", items: ["Kostenloses WLAN", "Ausgestattete Küche", "Wasserkocher & Kühlschrank", "Klimaanlage auf Anfrage", "Privater Balkon", "Satelliten-TV", "Safe", "Haartrockner", "Tägliche Reinigung", "Kostenloses Parken", "Flughafentransfer auf Anfrage", "Frühstück auf Anfrage"] },
    gallery: {
      eyebrow: "Ein genauerer Blick",
      title: "So fühlt sich ein Tag im Luis Pool an",
      body: "Ein geführter Blick auf die zwei Seiten Ihres Aufenthalts: entspannte Stunden am Pool und der praktische Komfort Ihres eigenen Bereichs.",
      chapters: [
        { label: "Kapitel 01 · Pool & Außenbereich", title: "Vom ersten Bad bis zum Sonnenuntergang", body: "Starten Sie am Wasser, entspannen Sie unter einem Sonnenschirm und genießen Sie Sonnenterrasse, Snackbar und Pool bis in den Abend.", caption: "Pool, Sonnenterrasse und Abendstimmung" },
        { label: "Kapitel 02 · Studios & Zimmer", title: "Unkomplizierte Räume für erholsame Tage", body: "Entdecken Sie Schlaf-, Wohn- und Küchenbereiche mit privaten Balkonen und allem Nötigen für einen angenehmen Selbstversorgerurlaub.", caption: "Zimmer, Studios und praktische Details" },
      ],
      open: "Foto öffnen", close: "Galerie schließen", previous: "Vorheriges Foto", next: "Nächstes Foto",
    },
    houses: { eyebrow: "Noch mehr Möglichkeiten", title: "Entdecken Sie die Luis Pool Houses", body: "Sie wünschen sich ein privates Ferienhaus? Entdecken Sie weiß getünchte Häuser mit Natursteindetails, modernen Innenräumen, privaten Außenbereichen und derselben persönlichen Betreuung.", points: ["Private Außenbereiche", "Moderne Innenräume zur Selbstversorgung", "Nahe der Luis-Pool-Anlage"], button: "Vorschau der Houses-Website" },
    location: { eyebrow: "Mastichari, Kos", title: "Strandtage und Dorfabende ganz in der Nähe", body: "Mastichari ist ein freundliches Fischerdorf, bekannt für Sandstrände, Hafentavernen und wunderschöne Sonnenuntergänge. Fähren und Inselausflüge lassen sich von hier aus leicht organisieren.", distances: [["Strand von Mastichari", "350 m"], ["Taxistand", "350 m"], ["Flughafen Kos", "5 km"], ["Lido Waterpark", "6 km"], ["Burg Antimachia", "8 km"], ["Dolphin Bay", "2,2 km"]], map: "Luis Pool auf der Karte finden" },
    story: { eyebrow: "Gastgeber Nikos & Paola", title: "Familiengastfreundschaft seit 2003", body: "Luis Pool begann 2003 mit Pool und Snackbar, 2012 folgte Luis Pool Family. Bis heute prägt derselbe Familiengeist jeden Aufenthalt: freundliche Hilfe, lokale Tipps und direkter Kontakt von der ersten Anfrage an.", signature: "Wir sprechen Griechisch, Italienisch und Englisch." },
    info: { eyebrow: "Gut zu wissen", title: "Entspannt ankommen", cards: [{ title: "Rezeption", body: "Täglich von 07:00 bis 23:00 Uhr geöffnet." }, { title: "Check-in & Check-out", body: "Check-in ab 13:00 Uhr. Check-out bis 10:30 Uhr." }, { title: "Reinigung", body: "Tägliche Reinigung; Handtuchwechsel dreimal pro Woche." }, { title: "Zahlung", body: "Bargeld und gängige Kreditkarten werden akzeptiert." }] },
    contact: {
      eyebrow: "Direkt anfragen",
      title: "Erzählen Sie uns von Ihrer Reise",
      body: "Senden Sie Reisedaten, Gästezahl und gewünschte Unterkunft. Nikos und Paola antworten persönlich mit der Verfügbarkeit und der passenden Option.",
      direct: "Direkter Kontakt, ohne Buchungsplattform",
      reply: "Die Antwort kommt von info@luispool.gr",
      fields: { name: "Name", email: "E-Mail", phone: "Telefon / WhatsApp (optional)", arrival: "Anreise", departure: "Abreise", guests: "Gäste", stay: "Bevorzugte Unterkunft", message: "Nachricht", consent: "Ich stimme zu, dass meine Angaben zur Beantwortung dieser Verfügbarkeitsanfrage verwendet werden." },
      options: ["Keine Präferenz", "Luis Pool Studios", "Luis Pool Family", "Luis Pool Houses"],
      placeholder: "Teilen Sie uns mit, wer mitreist und was uns bei der Empfehlung helfen kann.",
      send: "Verfügbarkeit anfragen",
      sending: "Anfrage wird gesendet…",
      success: "Vielen Dank. Ihre Verfügbarkeitsanfrage wurde an Nikos und Paola gesendet.",
      error: "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie direkt an info@luispool.gr.",
      alternative: "Lieber per E-Mail? Schreiben Sie direkt an",
    },
    footer: "Familiengeführte Unterkünfte in Mastichari, Kos.",
  },
};

export const poolGalleryImages = [
  { src: "/media/hotel/gallery-pool-day.jpg", alt: "Luis Pool and the children’s pool in daylight" },
  { src: "/media/hotel/gallery-pool-edge.jpg", alt: "Sun loungers beside the pool" },
  { src: "/media/hotel/gallery-pool-lounge.jpg", alt: "Relaxed seating on the pool terrace" },
  { src: "/media/hotel/gallery-pool-sunbeds.jpg", alt: "Poolside sunbeds beneath parasols" },
  { src: "/media/hotel/gallery-pool-bar.jpg", alt: "A table at the Luis Pool snack bar" },
  { src: "/media/hotel/gallery-pool-sunset.jpg", alt: "Sunset reflected across Luis Pool" },
  { src: "/media/hotel/gallery-pool-night.jpg", alt: "Luis Pool illuminated at night" },
] as const;

export const roomGalleryImages = [
  { src: "/media/hotel/gallery-room-studio-wide-1800.jpg", alt: "Bright twin studio with balcony and kitchenette" },
  { src: "/media/hotel/gallery-room-double.jpg", alt: "Comfortable double bedroom" },
  { src: "/media/hotel/gallery-room-kitchen.jpg", alt: "Dining table and equipped kitchenette" },
  { src: "/media/hotel/gallery-room-balcony.jpg", alt: "Bright studio with balcony doors" },
  { src: "/media/hotel/gallery-room-welcome.jpg", alt: "Fresh towels and flowers prepared on the bed" },
  { src: "/media/hotel/gallery-room-bathroom.jpg", alt: "Private bathroom with shower" },
  { src: "/media/hotel/gallery-room-studio.jpg", alt: "Self-catering studio with kitchenette" },
] as const;

export const galleryImages = [...poolGalleryImages, ...roomGalleryImages] as const;
