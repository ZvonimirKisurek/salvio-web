/* eslint-disable react-refresh/only-export-components */
/**
 * DE/EN copy. One dictionary per locale, same shape. German copy is written
 * for the German market (Sie-Form), not machine-translated filler.
 */
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Locale = "en" | "de";

const LOCALE_KEY = "salvo.locale";

const en = {
  nav: {
    product: "Product",
    pricing: "Pricing",
    contact: "Contact",
    openApp: "Open app",
    cta: "Get your first leads",
  },
  footer: {
    tagline: "B2B lead discovery for the German market.",
    product: "Product",
    company: "Company",
    contact: "Contact",
    imprint: "Imprint",
    privacy: "Privacy",
    note: "GDPR-compliant · Data processed in the EU",
  },
  home: {
    heroTitle: "Find your next 50 customers in the German market.",
    heroSub:
      "Upload what you have. SALVO searches 150+ DACH data sources, validates the numbers, and returns decision-makers you can actually reach.",
    heroCta: "Get your first leads",
    heroSecondary: "See how it works",
    trust: ["150+ data sources", "GDPR-compliant", "Made for DACH"],
    howTitle: "How it works",
    how: [
      {
        title: "Upload what you have",
        body: "A lead list, a price sheet, or one sentence about what you sell. That is enough to start.",
      },
      {
        title: "We search and validate",
        body: "SALVO scans 150+ DACH sources and only trusts a number once 3 independent sources confirm it.",
      },
      {
        title: "You get ranked decision-makers",
        body: "A scored shortlist with validated financials and direct contacts, ready for outreach.",
      },
    ],
    proofTitle: "Built for teams that sell into DACH",
    metrics: [
      { value: "150+", label: "DACH data sources" },
      { value: "3×", label: "sources confirm every validated number" },
      { value: "2,000", label: "free credits to start" },
    ],
    quote:
      "We uploaded our old customer list on Monday and had a ranked shortlist of German prospects the same afternoon. The validated revenue numbers alone saved us a week of research.",
    quoteName: "Reference customer", // TODO: replace with a real, approved customer quote before launch
    quoteRole: "Head of Sales, B2B software company",
    diffTitle: "No guesswork. Consensus.",
    diffBody:
      "Most databases show you one unverified number. SALVO records every observation and only marks a value as validated once 3 independent sources agree. You see the audit trail behind every figure.",
    diffSources: ["Registry entry", "Your upload", "Public filing"],
    diffResult: "Validated: 3 sources agree",
    finalTitle: "Get your first leads today.",
    finalSub: "Free to start · No credit card · 2,000 starter credits",
    finalCta: "Get your first leads",
  },
  product: {
    title: "From a rough lead list to ranked decision-makers",
    sub: "SALVO is a pipeline, not a static database. Each stage narrows the German market down to the companies you should call first.",
    stages: [
      {
        title: "1. Upload your materials",
        body: "Drop in an Excel or CSV lead list, price sheets, or a short description of your offer. German column names like Firma, Umsatz and Mitarbeiter are understood out of the box.",
      },
      {
        title: "2. We build your business profile",
        body: "SALVO reads your materials and asks only the questions it cannot answer itself. The result is a structured ideal-customer profile that drives the search.",
      },
      {
        title: "3. Discovery across 150+ sources",
        body: "The engine searches registries, directories and public filings across Germany, Austria and Switzerland. Every company enters a shared knowledge base that gets better with every search.",
      },
      {
        title: "4. Scoring: fit and affordability",
        body: "Each company is scored against your profile and checked for financial standing. A number is only marked validated once 3 independent sources confirm it.",
      },
      {
        title: "5. Verified decision-makers",
        body: "For the companies you select, SALVO finds the right people with role, e-mail and phone — verified against at least two sources before you see them.",
      },
      {
        title: "6. It learns from your rating",
        body: "After each search you rate the results. Those ratings feed back into matching, so your next search starts smarter than your last.",
      },
    ],
    ctaTitle: "See it on your own data.",
    ctaSub: "Upload your list and run your first search with free credits.",
  },
  pricing: {
    title: "Simple credit pricing",
    intro:
      "Everything in SALVO costs credits, and you see the price before you run anything. A discovery search of 50 companies costs 10 credits, scoring them for fit and affordability costs 25, and pulling verified contacts reserves 44 credits per selected company. You start with 2,000 free credits — enough for dozens of searches.",
    calcTitle: "What does a search cost?",
    calcLabel: "Companies per search",
    calcDiscovery: "Discovery",
    calcScoring: "Fit & affordability scoring",
    calcTotal: "Total per search",
    calcCredits: "credits",
    calcNote:
      "Contact discovery is charged separately: 44 credits reserved per selected company, unused reservations are released.",
    tiers: [
      {
        name: "Starter",
        price: "Free",
        blurb: "Try SALVO on your own market.",
        features: [
          "2,000 starter credits",
          "Full access to search & validation",
          "Lead-list upload (Excel/CSV)",
          "DE/EN interface",
        ],
      },
      {
        name: "Growth",
        price: "€199/mo",
        blurb: "For teams doing steady outreach.",
        features: [
          "10,000 credits per month",
          "Everything in Starter",
          "Source registry & scrape scheduling",
          "Priority support",
        ],
      },
      {
        name: "Scale",
        price: "Custom",
        blurb: "For agencies and heavy pipelines.",
        features: [
          "Custom credit volume",
          "Everything in Growth",
          "API access",
          "Onboarding with our team",
        ],
      },
    ],
    tierCta: "Start with 2,000 free credits",
    highlight: "Most popular",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Which data sources does SALVO use?",
        a: "150+ curated sources across Germany, Austria and Switzerland: commercial registries, business directories, public filings and company websites. You can see and manage the full registry inside the app.",
      },
      {
        q: "Is this GDPR-compliant?",
        a: "Yes. SALVO processes publicly available business data, stores it in the EU, and records the source of every data point so you can audit where a value came from.",
      },
      {
        q: "Can I cancel anytime?",
        a: "Yes. Paid plans are monthly and can be cancelled at any time; unused purchased credits remain valid for 12 months.",
      },
      {
        q: "What happens when a search returns poor results?",
        a: "You rate every search. Ratings feed directly into the matching engine, and low-rated companies are down-ranked in your future searches.",
      },
    ],
  },
  contact: {
    title: "See SALVO on your own market",
    sub: "Book a 15-minute demo. We will run a live search for your target segment and walk you through the results.",
    name: "Name",
    email: "Work e-mail",
    company: "Company",
    cta: "Book a 15-min demo",
    nextTitle: "What happens next",
    next: [
      "We reply within one business day to schedule your demo.",
      "In the demo we run a live search for your target market.",
      "You keep the results — no strings attached.",
    ],
    contactPerson: "Your contact",
    contactRole: "Founder, SALVO",
    thanksTitle: "Thank you!",
    thanksBody:
      "We received your request and will get back to you within one business day.",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid e-mail address.",
      company: "Please enter your company name.",
    },
  },
  onboarding: {
    steps: ["Account", "Your offer", "Your data", "First search", "Results"],
    skip: "Skip",
    back: "Back",
    next: "Continue",
    step1Title: "Create your workspace",
    step1Sub: "Start with 2,000 free credits. No credit card.",
    emailLabel: "Work e-mail",
    orgLabel: "Organization ID",
    orgHelp:
      "Dev preview: accounts are not self-service yet. Enter the organization ID you received from us — it authenticates your API calls.",
    step1Cta: "Create workspace",
    step1Error: "Please enter a valid e-mail and your organization ID.",
    orgInvalid:
      "That organization ID was not accepted by the API. Check it and try again.",
    step2Title: "What does your company sell?",
    step2Sub:
      "One or two sentences are enough. This seeds your business profile — SALVO asks follow-up questions only when it needs them.",
    step2Placeholder:
      "e.g. We sell predictive-maintenance software for mid-sized machine builders.",
    step3Title: "Upload a lead list — or skip",
    step3Sub:
      "Excel or CSV. German or English column names (Firma, Umsatz, Mitarbeiter … or name, revenue, employees). Your data joins the validation loop immediately.",
    step3Drop: "Drop your file here or click to choose",
    step3Uploaded: (c: number, e: number) =>
      `Imported ${c} companies and ${e} contacts.`,
    step4Title: "Your first search is running",
    step4Sub:
      "SALVO is searching the German market for companies that match your profile. This usually takes under a minute.",
    step4Start: "Start first search",
    step4Country: "Market",
    step5Title: "Your first results",
    step5Sub:
      "Rate them — your rating directly improves your next search.",
    toApp: "Open the app",
    creditsNote: (n: number) => `${n} credits available`,
  },
  app: {
    navSearch: "Search",
    navCompanies: "Companies",
    navUpload: "Upload",
    navSources: "Sources",
    navSettings: "Settings",
    credits: "credits",
    notConfigured:
      "No organization ID configured. Set it in Settings (or run onboarding) to talk to the API.",
  },
  rating: {
    title: "How good were these results?",
    payoff: "Your rating improves your next search.",
    commentPlaceholder: "Optional: what was missing, what was spot-on?",
    submit: "Send rating",
    submitted: "Thanks — rating saved. Your next search learns from it.",
    thumbsUp: "Good match",
    thumbsDown: "Poor match",
  },
  companyCard: {
    validated: (n: number) => `Confirmed by ${n} independent sources`,
    dataGrade: "Data grade",
    whyTitle: "Why do we believe this?",
    observations: "observations",
    noObservations: "No observations recorded for this field yet.",
    revenue: "Revenue",
    expenses: "Expenses",
    employees: "Employees",
    industry: "Industry",
    location: "HQ",
    website: "Website",
  },
  common: {
    loading: "Loading…",
    error: "Something went wrong.",
    retry: "Retry",
    close: "Close",
    cancel: "Cancel",
  },
};

export type Strings = typeof en;

const de: Strings = {
  nav: {
    product: "Produkt",
    pricing: "Preise",
    contact: "Kontakt",
    openApp: "App öffnen",
    cta: "Erste Leads erhalten",
  },
  footer: {
    tagline: "B2B-Lead-Recherche für den deutschen Markt.",
    product: "Produkt",
    company: "Unternehmen",
    contact: "Kontakt",
    imprint: "Impressum",
    privacy: "Datenschutz",
    note: "DSGVO-konform · Datenverarbeitung in der EU",
  },
  home: {
    heroTitle: "Finden Sie Ihre nächsten 50 Kunden in Deutschland.",
    heroSub:
      "Laden Sie hoch, was Sie haben. SALVO durchsucht über 150 DACH-Datenquellen, validiert die Zahlen und liefert Entscheider, die Sie wirklich erreichen.",
    heroCta: "Erste Leads erhalten",
    heroSecondary: "So funktioniert es",
    trust: ["Über 150 Datenquellen", "DSGVO-konform", "Für DACH gebaut"],
    howTitle: "So funktioniert es",
    how: [
      {
        title: "Laden Sie hoch, was Sie haben",
        body: "Eine Lead-Liste, eine Preisliste oder ein Satz darüber, was Sie verkaufen. Mehr braucht es nicht.",
      },
      {
        title: "Wir suchen und validieren",
        body: "SALVO durchsucht über 150 DACH-Quellen und übernimmt eine Zahl erst, wenn drei unabhängige Quellen sie bestätigen.",
      },
      {
        title: "Sie erhalten bewertete Entscheider",
        body: "Eine priorisierte Shortlist mit validierten Finanzdaten und direkten Kontakten — bereit für Ihre Ansprache.",
      },
    ],
    proofTitle: "Gebaut für Teams, die in DACH verkaufen",
    metrics: [
      { value: "150+", label: "DACH-Datenquellen" },
      { value: "3×", label: "Quellen bestätigen jede validierte Zahl" },
      { value: "2.000", label: "Gratis-Credits zum Start" },
    ],
    quote:
      "Wir haben montags unsere alte Kundenliste hochgeladen und hatten am selben Nachmittag eine priorisierte Shortlist deutscher Zielkunden. Allein die validierten Umsatzzahlen haben uns eine Woche Recherche erspart.",
    quoteName: "Referenzkunde", // TODO: vor Launch durch ein echtes, freigegebenes Kundenzitat ersetzen
    quoteRole: "Vertriebsleiter, B2B-Softwareunternehmen",
    diffTitle: "Kein Rätselraten. Konsens.",
    diffBody:
      "Die meisten Datenbanken zeigen Ihnen eine einzelne, ungeprüfte Zahl. SALVO protokolliert jede Beobachtung und markiert einen Wert erst als validiert, wenn drei unabhängige Quellen übereinstimmen. Den Nachweis sehen Sie zu jeder Zahl.",
    diffSources: ["Registereintrag", "Ihr Upload", "Öffentliche Meldung"],
    diffResult: "Validiert: 3 Quellen stimmen überein",
    finalTitle: "Holen Sie sich heute Ihre ersten Leads.",
    finalSub: "Kostenlos starten · Keine Kreditkarte · 2.000 Start-Credits",
    finalCta: "Erste Leads erhalten",
  },
  product: {
    title: "Von der groben Lead-Liste zu bewerteten Entscheidern",
    sub: "SALVO ist eine Pipeline, keine statische Datenbank. Jede Stufe verengt den deutschen Markt auf die Unternehmen, die Sie zuerst anrufen sollten.",
    stages: [
      {
        title: "1. Materialien hochladen",
        body: "Laden Sie eine Excel- oder CSV-Lead-Liste, Preislisten oder eine kurze Beschreibung Ihres Angebots hoch. Deutsche Spaltennamen wie Firma, Umsatz und Mitarbeiter werden direkt verstanden.",
      },
      {
        title: "2. Wir bauen Ihr Geschäftsprofil",
        body: "SALVO liest Ihre Materialien und stellt nur die Fragen, die es nicht selbst beantworten kann. Das Ergebnis ist ein strukturiertes Wunschkundenprofil, das die Suche steuert.",
      },
      {
        title: "3. Suche über 150+ Quellen",
        body: "Die Engine durchsucht Register, Verzeichnisse und öffentliche Meldungen in Deutschland, Österreich und der Schweiz. Jedes Unternehmen fließt in eine gemeinsame Wissensbasis, die mit jeder Suche besser wird.",
      },
      {
        title: "4. Scoring: Passung und Bonität",
        body: "Jedes Unternehmen wird gegen Ihr Profil bewertet und auf finanzielle Stabilität geprüft. Eine Zahl gilt erst als validiert, wenn drei unabhängige Quellen sie bestätigen.",
      },
      {
        title: "5. Verifizierte Entscheider",
        body: "Für die Unternehmen Ihrer Auswahl findet SALVO die richtigen Personen mit Rolle, E-Mail und Telefon — geprüft gegen mindestens zwei Quellen, bevor Sie sie sehen.",
      },
      {
        title: "6. Es lernt aus Ihrer Bewertung",
        body: "Nach jeder Suche bewerten Sie die Ergebnisse. Diese Bewertungen fließen zurück ins Matching — Ihre nächste Suche startet klüger als die letzte.",
      },
    ],
    ctaTitle: "Sehen Sie es mit Ihren eigenen Daten.",
    ctaSub: "Laden Sie Ihre Liste hoch und starten Sie Ihre erste Suche mit Gratis-Credits.",
  },
  pricing: {
    title: "Einfache Credit-Preise",
    intro:
      "Alles in SALVO kostet Credits, und Sie sehen den Preis, bevor Sie etwas starten. Eine Suche über 50 Unternehmen kostet 10 Credits, das Scoring auf Passung und Bonität 25, und verifizierte Kontakte reservieren 44 Credits je ausgewähltem Unternehmen. Sie starten mit 2.000 Gratis-Credits — genug für Dutzende Suchen.",
    calcTitle: "Was kostet eine Suche?",
    calcLabel: "Unternehmen pro Suche",
    calcDiscovery: "Suche",
    calcScoring: "Scoring auf Passung & Bonität",
    calcTotal: "Gesamt pro Suche",
    calcCredits: "Credits",
    calcNote:
      "Kontaktrecherche wird separat berechnet: 44 Credits werden je ausgewähltem Unternehmen reserviert, ungenutzte Reservierungen werden freigegeben.",
    tiers: [
      {
        name: "Starter",
        price: "Kostenlos",
        blurb: "Testen Sie SALVO auf Ihrem eigenen Markt.",
        features: [
          "2.000 Start-Credits",
          "Voller Zugriff auf Suche & Validierung",
          "Lead-Listen-Upload (Excel/CSV)",
          "Oberfläche auf Deutsch und Englisch",
        ],
      },
      {
        name: "Growth",
        price: "199 €/Monat",
        blurb: "Für Teams mit laufender Neukundengewinnung.",
        features: [
          "10.000 Credits pro Monat",
          "Alles aus Starter",
          "Quellenregister & Scrape-Planung",
          "Bevorzugter Support",
        ],
      },
      {
        name: "Scale",
        price: "Individuell",
        blurb: "Für Agenturen und große Pipelines.",
        features: [
          "Individuelles Credit-Volumen",
          "Alles aus Growth",
          "API-Zugang",
          "Onboarding mit unserem Team",
        ],
      },
    ],
    tierCta: "Mit 2.000 Gratis-Credits starten",
    highlight: "Am beliebtesten",
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Welche Datenquellen nutzt SALVO?",
        a: "Über 150 kuratierte Quellen in Deutschland, Österreich und der Schweiz: Handelsregister, Branchenverzeichnisse, öffentliche Meldungen und Unternehmenswebseiten. Das vollständige Register sehen und verwalten Sie in der App.",
      },
      {
        q: "Ist das DSGVO-konform?",
        a: "Ja. SALVO verarbeitet öffentlich verfügbare Unternehmensdaten, speichert sie in der EU und protokolliert zu jedem Datenpunkt die Quelle — Sie können jederzeit nachvollziehen, woher ein Wert stammt.",
      },
      {
        q: "Kann ich jederzeit kündigen?",
        a: "Ja. Bezahlte Pläne laufen monatlich und sind jederzeit kündbar; gekaufte, ungenutzte Credits bleiben 12 Monate gültig.",
      },
      {
        q: "Was passiert bei schlechten Suchergebnissen?",
        a: "Sie bewerten jede Suche. Die Bewertungen fließen direkt in die Matching-Engine ein, und schlecht bewertete Unternehmen werden in Ihren künftigen Suchen abgewertet.",
      },
    ],
  },
  contact: {
    title: "Sehen Sie SALVO auf Ihrem eigenen Markt",
    sub: "Buchen Sie eine 15-Minuten-Demo. Wir führen live eine Suche für Ihr Zielsegment durch und gehen die Ergebnisse mit Ihnen durch.",
    name: "Name",
    email: "Geschäftliche E-Mail",
    company: "Unternehmen",
    cta: "15-Minuten-Demo buchen",
    nextTitle: "So geht es weiter",
    next: [
      "Wir melden uns innerhalb eines Werktags zur Terminabstimmung.",
      "In der Demo führen wir live eine Suche für Ihren Zielmarkt durch.",
      "Die Ergebnisse behalten Sie — ohne Verpflichtung.",
    ],
    contactPerson: "Ihr Ansprechpartner",
    contactRole: "Gründer, SALVO",
    thanksTitle: "Vielen Dank!",
    thanksBody:
      "Wir haben Ihre Anfrage erhalten und melden uns innerhalb eines Werktags.",
    errors: {
      name: "Bitte geben Sie Ihren Namen ein.",
      email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      company: "Bitte geben Sie Ihr Unternehmen ein.",
    },
  },
  onboarding: {
    steps: ["Konto", "Ihr Angebot", "Ihre Daten", "Erste Suche", "Ergebnisse"],
    skip: "Überspringen",
    back: "Zurück",
    next: "Weiter",
    step1Title: "Workspace anlegen",
    step1Sub: "Starten Sie mit 2.000 Gratis-Credits. Keine Kreditkarte.",
    emailLabel: "Geschäftliche E-Mail",
    orgLabel: "Organisations-ID",
    orgHelp:
      "Dev-Vorschau: Konten sind noch nicht selbstständig anlegbar. Geben Sie die Organisations-ID ein, die Sie von uns erhalten haben — sie authentifiziert Ihre API-Aufrufe.",
    step1Cta: "Workspace anlegen",
    step1Error:
      "Bitte geben Sie eine gültige E-Mail und Ihre Organisations-ID ein.",
    orgInvalid:
      "Diese Organisations-ID wurde von der API nicht akzeptiert. Bitte prüfen Sie sie und versuchen Sie es erneut.",
    step2Title: "Was verkauft Ihr Unternehmen?",
    step2Sub:
      "Ein bis zwei Sätze genügen. Daraus entsteht Ihr Geschäftsprofil — SALVO stellt Rückfragen nur, wenn es sie braucht.",
    step2Placeholder:
      "z. B. Wir verkaufen Predictive-Maintenance-Software für mittelständische Maschinenbauer.",
    step3Title: "Lead-Liste hochladen — oder überspringen",
    step3Sub:
      "Excel oder CSV. Deutsche oder englische Spaltennamen (Firma, Umsatz, Mitarbeiter … oder name, revenue, employees). Ihre Daten fließen sofort in die Validierung ein.",
    step3Drop: "Datei hier ablegen oder klicken zum Auswählen",
    step3Uploaded: (c: number, e: number) =>
      `${c} Unternehmen und ${e} Kontakte importiert.`,
    step4Title: "Ihre erste Suche läuft",
    step4Sub:
      "SALVO durchsucht den deutschen Markt nach Unternehmen, die zu Ihrem Profil passen. Das dauert in der Regel unter einer Minute.",
    step4Start: "Erste Suche starten",
    step4Country: "Markt",
    step5Title: "Ihre ersten Ergebnisse",
    step5Sub:
      "Bewerten Sie sie — Ihre Bewertung verbessert direkt Ihre nächste Suche.",
    toApp: "App öffnen",
    creditsNote: (n: number) => `${n} Credits verfügbar`,
  },
  app: {
    navSearch: "Suche",
    navCompanies: "Unternehmen",
    navUpload: "Upload",
    navSources: "Quellen",
    navSettings: "Einstellungen",
    credits: "Credits",
    notConfigured:
      "Keine Organisations-ID konfiguriert. Hinterlegen Sie sie in den Einstellungen (oder im Onboarding), um mit der API zu sprechen.",
  },
  rating: {
    title: "Wie gut waren diese Ergebnisse?",
    payoff: "Ihre Bewertung verbessert Ihre nächste Suche.",
    commentPlaceholder: "Optional: Was hat gefehlt, was hat gepasst?",
    submit: "Bewertung senden",
    submitted:
      "Danke — Bewertung gespeichert. Ihre nächste Suche lernt daraus.",
    thumbsUp: "Guter Treffer",
    thumbsDown: "Schlechter Treffer",
  },
  companyCard: {
    validated: (n: number) => `Von ${n} unabhängigen Quellen bestätigt`,
    dataGrade: "Datenqualität",
    whyTitle: "Warum glauben wir das?",
    observations: "Beobachtungen",
    noObservations:
      "Für dieses Feld liegen noch keine Beobachtungen vor.",
    revenue: "Umsatz",
    expenses: "Kosten",
    employees: "Mitarbeiter",
    industry: "Branche",
    location: "Sitz",
    website: "Webseite",
  },
  common: {
    loading: "Lädt…",
    error: "Etwas ist schiefgelaufen.",
    retry: "Erneut versuchen",
    close: "Schließen",
    cancel: "Abbrechen",
  },
};

const dictionaries: Record<Locale, Strings> = { en, de };

interface I18nValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Strings;
}

const I18nContext = createContext<I18nValue>({
  locale: "en",
  setLocale: () => {},
  t: en,
});

function initialLocale(): Locale {
  const stored = localStorage.getItem(LOCALE_KEY);
  if (stored === "de" || stored === "en") return stored;
  return navigator.language.toLowerCase().startsWith("de") ? "de" : "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      setLocale: (l: Locale) => {
        localStorage.setItem(LOCALE_KEY, l);
        setLocaleState(l);
      },
      t: dictionaries[locale],
    }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  return useContext(I18nContext);
}
