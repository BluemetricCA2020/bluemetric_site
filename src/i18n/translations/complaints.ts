import type { PolicyBlock } from '../../components/shared/PolicyBlocks'

interface PolicyContent {
  title: string
  docTitle: string
  lastUpdated: string
  blocks: PolicyBlock[]
}

export const complaintsTranslations: { en: PolicyContent; nl: PolicyContent } = {
  en: {
    title: 'Complaints Procedure',
    docTitle: 'Complaints & Remuneration Policy | Bluemetric',
    lastUpdated: 'Last updated: May 2026',
    blocks: [
      { type: 'p', text: "At Bluemetric, we strive to provide our clients with the best possible service. If, despite our efforts, you are dissatisfied with any aspect of our service, we encourage you to share your complaint with us so that we can address it promptly and to your satisfaction." },
      { type: 'p', text: "A complaint is defined as any expression of dissatisfaction concerning an aspect of our service." },

      { type: 'h2', text: "How to submit a complaint" },
      { type: 'p', text: "You can submit your complaint either by telephone or in writing (by post or email)." },
      {
        type: 'ul',
        items: [
          { label: "By telephone:", text: "If you submit a complaint by telephone, our complaints officer will receive it and inform the management. The complaints officer will record your name, address, contact details, and a description of the complaint, together with the date of receipt, in our complaints register. We will then inform you about the further procedure and the assessment by management." },
          { label: "In writing (post or email):", text: "Complaints received by post or email are also handled by the complaints officer. The complaint is recorded in the complaints register together with the date of receipt. Within one week of receipt, you will receive confirmation that your complaint is being processed." },
        ],
      },

      { type: 'h2', text: "Handling of your complaint" },
      { type: 'p', text: "The complaints officer is the managing partner of Bluemetric. In their absence, the role is assumed by another member of the management. The complaints officer is never the same person as the individual to whom the complaint relates." },
      { type: 'p', text: "Once your complaint has been submitted, the complaints officer will inform the person concerned, and both you and that person will be given the opportunity to provide an explanation. We aim to handle complaints within 30 days of receipt. The complaints officer will keep you informed of progress throughout the process and will notify you in writing of the assessment as to whether the complaint is well-founded, where appropriate accompanied by recommendations." },
      { type: 'p', text: "If the complaint has been resolved to your satisfaction, you, the complaints officer, and the person concerned will sign the assessment of the well-foundedness of the complaint and, where applicable, the agreed solution." },

      { type: 'h2', text: "Complaints register" },
      { type: 'p', text: "All relevant information relating to your complaint, including the nature of the complaint and the manner in which it has been handled, is recorded in our complaints register. This data is retained for a minimum of five years." },

      { type: 'h2', text: "Not satisfied with the outcome?" },
      { type: 'p', text: "If the handling of your complaint is not to your satisfaction, you may turn to the Dutch Financial Services Complaints Institute (Klachteninstituut Financiële Dienstverlening, Kifid), to which Bluemetric is affiliated." },

      { type: 'title', text: "Remuneration Policy" },
      { type: 'p', text: "Bluemetric applies a controlled remuneration policy designed to prevent remuneration from leading to excessive risks for the firm, sustainability-related risks, or the careless treatment of clients. Bluemetric’s policy is determined based on the company’s results, the results achieved by the relevant team, and the performance of the individual employee. The remuneration policy is, however, not linked to specific individual financial targets. Remuneration is gender-neutral, promotes sound and ethical business operations, and ensures that employees are not given incentives that could harm the interests of clients." },
    ],
  },
  nl: {
    title: 'Klachtenprocedure',
    docTitle: 'Klachten & Beloningsbeleid | Bluemetric',
    lastUpdated: 'Laatst bijgewerkt: mei 2026',
    blocks: [
      { type: 'p', text: "Bij Bluemetric streven wij ernaar onze cliënten de best mogelijke dienstverlening te bieden. Als u ondanks onze inspanningen niet tevreden bent over een aspect van onze dienstverlening, moedigen wij u aan uw klacht met ons te delen, zodat wij deze snel en naar uw tevredenheid kunnen afhandelen." },
      { type: 'p', text: "Onder een klacht verstaan wij elke uiting van ontevredenheid over een aspect van onze dienstverlening." },

      { type: 'h2', text: "Hoe dient u een klacht in" },
      { type: 'p', text: "U kunt uw klacht telefonisch of schriftelijk (per post of e-mail) indienen." },
      {
        type: 'ul',
        items: [
          { label: "Telefonisch:", text: "Als u telefonisch een klacht indient, wordt deze ontvangen door onze klachtenfunctionaris, die de directie informeert. De klachtenfunctionaris legt uw naam, adres, contactgegevens en een omschrijving van de klacht, samen met de datum van ontvangst, vast in ons klachtenregister. Vervolgens informeren wij u over de verdere procedure en de beoordeling door de directie." },
          { label: "Schriftelijk (post of e-mail):", text: "Klachten die per post of e-mail binnenkomen, worden eveneens door de klachtenfunctionaris behandeld. De klacht wordt samen met de datum van ontvangst vastgelegd in het klachtenregister. Binnen een week na ontvangst ontvangt u een bevestiging dat uw klacht in behandeling is." },
        ],
      },

      { type: 'h2', text: "Behandeling van uw klacht" },
      { type: 'p', text: "De klachtenfunctionaris is de managing partner van Bluemetric. Bij diens afwezigheid wordt de rol overgenomen door een ander lid van de directie. De klachtenfunctionaris is nooit dezelfde persoon als degene op wie de klacht betrekking heeft." },
      { type: 'p', text: "Zodra uw klacht is ingediend, informeert de klachtenfunctionaris de betrokken persoon, en krijgen zowel u als die persoon de gelegenheid om een toelichting te geven. Wij streven ernaar klachten binnen 30 dagen na ontvangst af te handelen. De klachtenfunctionaris houdt u gedurende het hele proces op de hoogte van de voortgang en informeert u schriftelijk over de beoordeling of de klacht gegrond is, indien van toepassing vergezeld van aanbevelingen." },
      { type: 'p', text: "Als de klacht naar uw tevredenheid is opgelost, ondertekenen u, de klachtenfunctionaris en de betrokken persoon de beoordeling van de gegrondheid van de klacht en, indien van toepassing, de overeengekomen oplossing." },

      { type: 'h2', text: "Klachtenregister" },
      { type: 'p', text: "Alle relevante informatie over uw klacht, waaronder de aard van de klacht en de wijze waarop deze is behandeld, wordt vastgelegd in ons klachtenregister. Deze gegevens worden ten minste vijf jaar bewaard." },

      { type: 'h2', text: "Niet tevreden met de uitkomst?" },
      { type: 'p', text: "Als u niet tevreden bent over de afhandeling van uw klacht, kunt u zich wenden tot het Klachteninstituut Financiële Dienstverlening (Kifid), waarbij Bluemetric is aangesloten." },

      { type: 'title', text: "Beloningsbeleid" },
      { type: 'p', text: "Bluemetric hanteert een beheerst beloningsbeleid dat is ontworpen om te voorkomen dat beloning leidt tot buitensporige risico’s voor de onderneming, duurzaamheidsgerelateerde risico’s of een onzorgvuldige behandeling van cliënten. Het beleid van Bluemetric wordt vastgesteld op basis van de resultaten van de onderneming, de resultaten van het betreffende team en de prestaties van de individuele medewerker. Het beloningsbeleid is echter niet gekoppeld aan specifieke individuele financiële targets. Beloning is genderneutraal, bevordert een gezonde en ethische bedrijfsvoering en zorgt ervoor dat medewerkers geen prikkels krijgen die de belangen van cliënten kunnen schaden." },
    ],
  },
}
