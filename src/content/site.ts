import spec from "./spec.json";

export type ShapeKind = "square" | "circle" | "triangle";
export type PageId = "labs" | "courses" | "teachers";
// Plain text for the HTML lang attribute of a block whose text is not Italian.
export type Option = { title: string; paragraphs: string[]; cta: string; href: string; lang?: string };
export type PageDef = { id: PageId; slug: string; shape: ShapeKind; title: string; cardCta: string; kicker: string; tag?: string; options: [Option, Option] };

export const links = {
  instagram: "https://www.instagram.com/shapersflorence?fqnt=MTg1dWFkM2Exem5leg%3D%3D",
  facebook: "https://www.facebook.com/profile.php?id=61596244752588",
  whatsapp: "https://wa.me/393386584939",
  whatsappDisplay: "+39 338 658 4939",
  email: "shapersflorence@gmail.com",
  mailto: "mailto:shapersflorence@gmail.com",
  tally: { labsHome: "https://tally.so/r/vXDZ7D", labsGroup: "https://tally.so/r/vXDZ7D", coursesHome: "https://tally.so/r/LDKrB2", coursesGroup: "https://tally.so/r/LDKrB2", intern: "https://tally.so/r/2ja7Wg" },
};

const INFO = "COMPILA IL MODULO PER RICEVERE PIÙ INFORMAZIONI E PRENOTARE";
const BOOK = "COMPILA IL MODULO PER RICEVERE PIÙ INFORMAZIONI E PRENOTARE";
const KICK = "ISCRIZIONI APERTE PER SETTEMBRE 2027";

export const pages: PageDef[] = [
  {
    id: "labs", slug: "laboratori-e-ricerca", shape: "square",
    title: "Laboratori e ricerca",
    cardCta: "Compila il modulo", kicker: KICK,
    options: [
      {
        title: "A domicilio (piccoli gruppi)",
        paragraphs: [
          spec.domicilio[0],
          spec.domicilio[1],
        ],
        cta: BOOK, href: links.tally.labsHome,
      },
      {
        title: "In spazi selezionati (laboratori collettivi)",
        paragraphs: [
          spec.collettivi[0],
          spec.collettivi[1],
        ],
        cta: INFO, href: links.tally.labsGroup,
      },
    ],
  },
  {
    id: "courses", slug: "corsi-d-inglese", shape: "circle",
    title: "Corsi d’inglese",
    cardCta: "Compila il modulo", kicker: KICK,
    options: [
      {
        title: "Corsi d’inglese privati a domicilio",
        paragraphs: [spec.privati[0]],
        cta: INFO, href: links.tally.coursesHome,
      },
      {
        title: "Corsi d’inglese in gruppo",
        paragraphs: [spec.gruppo[0]],
        cta: INFO, href: links.tally.coursesGroup,
      },
    ],
  },
  {
    id: "teachers", slug: "become-a-shaper", shape: "triangle",
    title: "Become a Shaper",
    cardCta: "Apply",
    kicker: "Team e tirocini",
    tag: "Solo per insegnanti",
    options: [
      {
        title: "Join the Team", lang: "en",
        paragraphs: spec.join,
        cta: `Email: ${links.email}`, href: links.mailto,
      },
      {
        title: "Apply for an Internship", lang: "en",
        paragraphs: spec.intern,
        cta: INFO, href: links.tally.intern,
      },
    ],
  },
];

export const legal = { privacy: spec.privacy, cookie: spec.cookie };
export type LegalId = keyof typeof legal;

export const ui = {
  construction: "Sito in costruzione",
  constructionSub: "Website under construction",
  eyebrow: "Nuovo anno accademico",
  heroLines: ["Iscrizioni Aperte", "Per Settembre 2027"],
  heroText:
    "Nuovo portale accademico in arrivo. Compila il modulo per ricevere ulteriori informazioni e per essere inserito nella lista d’attesa.",
  back: "Torna alla home",
  newTab: " (si apre in una nuova scheda)",
  contact: "Contatti",
  legalLabel: "Informazioni legali",
  skip: "Vai al contenuto",
  legalNote: "",
};
