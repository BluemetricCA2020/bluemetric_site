import type { PolicyBlock } from '../../components/shared/PolicyBlocks'

interface PolicyContent {
  title: string
  docTitle: string
  lastUpdated: string
  blocks: PolicyBlock[]
}

export const privacyTranslations: { en: PolicyContent; nl: PolicyContent } = {
  en: {
    title: 'Privacy Policy',
    docTitle: 'Privacy Policy | Bluemetric',
    lastUpdated: 'Last updated: May 2026',
    blocks: [
      { type: 'p', text: "This privacy statement describes how Bluemetric B.V. handles the personal data you provide when you visit our website or apply for a position at Bluemetric." },
      { type: 'p', text: "We may update this statement from time to time by revising this page. You are advised to review this page periodically to ensure that you agree with any changes." },

      { type: 'h2', text: "Privacy Statement" },
      { type: 'p', text: "Your privacy is important to us. We strive to provide clear information about how we use your personal data. In addition, we take measures to secure and protect your data against misuse, comply with all applicable privacy laws and regulations, and cooperate with data protection supervisory authorities." },

      { type: 'h2', text: "Which personal data do we process, and why?" },
      { type: 'p', text: "We process your personal data on the basis of your consent, the performance of a contract, a legal obligation, or our legitimate interest, depending on the purpose of the processing." },
      { type: 'p', text: "This is done exclusively for the following purposes: providing our services, managing client relationships, assessing job applications, complying with legal obligations, and ensuring safe and ethical business operations." },
      { type: 'p', text: "We do not retain your personal data longer than necessary for the purposes for which it was collected, unless a statutory retention obligation applies. Retention periods are defined in our internal processing register." },

      { type: 'h2', text: "1. Visiting the Bluemetric website" },
      { type: 'p', text: "We collect your IP address and use cookies for traffic analysis to identify which pages are visited. This information is used solely for statistical analysis, to improve our website and tailor it to the needs of visitors." },

      { type: 'h3', text: "Links to other websites" },
      { type: 'p', text: "Our website may contain links to other websites that may be of interest to you. Once you use these links and leave our site, we no longer have control over that website. Therefore, we cannot be held responsible for the protection and privacy of any information you provide while visiting such sites. Such websites are not governed by this privacy statement. Please consult the privacy statement of the relevant website." },

      { type: 'h2', text: "2. Applying for a job at Bluemetric" },
      { type: 'p', text: "When you apply for a position, we may collect the following personal data:" },
      {
        type: 'ul',
        items: [
          { label: "Contact Information:", text: "name, address, email, and phone number." },
          { label: "Professional Information:", text: "CV, cover letter, work experience, education, skills, and qualifications." },
          { label: "Identification Information:", text: "date of birth, nationality, and identification documents." },
          { label: "Application Information:", text: "position applied for, source of application, and any correspondence related to your application." },
          { label: "Assessment Information:", text: "interview notes, test results, and feedback from references." },
        ],
      },
      { type: 'p', text: "We use your personal data to assess your suitability for the position you applied for, communicate with you throughout the recruitment process, conduct background checks and verify your information, and to comply with legal and regulatory requirements." },

      { type: 'h2', text: "3. Sharing your personal data" },
      { type: 'p', text: "We only share your personal data when this is necessary and in accordance with applicable laws and regulations. This may occur in the following situations:" },
      {
        type: 'ul',
        items: [
          { text: "When we are legally obliged to do so, for example at the request of a supervisory authority or judicial body;" },
          { text: "When necessary for the provision of our services or the management of client relationships;" },
          { text: "When third parties (such as service providers, IT partners, compliance advisors, or recruiters) perform work for us that requires access to personal data;" },
          { text: "When required to detect or prevent violations of laws and regulations, fraud, abuse, or security incidents;" },
          { text: "When internal departments or external parties are involved in handling job applications or whistleblower reports." },
        ],
      },
      { type: 'p', text: "In some cases, personal data is shared with parties outside the European Economic Area (EEA), such as financial institutions, funds, or service providers. If personal data is transferred outside the EEA, Bluemetric ensures that such transfers only take place when necessary and that appropriate safeguards are in place." },

      { type: 'h2', text: "4. How we keep your personal data secure" },
      { type: 'p', text: "We take all reasonable steps to keep your data secure. We have implemented appropriate physical, electronic, and organisational measures to protect personal data against unauthorized access or disclosure." },
      { type: 'p', text: "Bluemetric maintains an internal processing register in which all processing activities are recorded in accordance with the General Data Protection Regulation (GDPR). This register helps us ensure compliance with privacy legislation." },

      { type: 'h2', text: "5. Reporting under the Whistleblower Scheme" },
      { type: 'p', text: "When you submit a report under our Whistleblower Scheme, we process personal data of the reporter and of the person(s) to whom the report relates." },
      { type: 'p', text: "This may include:" },
      {
        type: 'ul',
        items: [
          { text: "name, contact details, and position;" },
          { text: "the content of the report and related documents;" },
          { text: "data collected during the investigation, such as notes or correspondence." },
        ],
      },
      { type: 'p', text: "We process this data solely in order to:" },
      {
        type: 'ul',
        items: [
          { text: "register, investigate, and handle the report;" },
          { text: "comply with legal obligations under the Dutch Whistleblower Protection Act;" },
          { text: "protect the rights and interests of all parties involved." },
        ],
      },
      { type: 'p', text: "The data is treated confidentially and shared only with individuals directly involved in handling the report. All information is retained for as long as necessary for handling the report and in accordance with statutory retention periods." },

      { type: 'h2', text: "6. Your rights" },
      { type: 'p', text: "You have certain rights under the General Data Protection Regulation (GDPR). These include the right to:" },
      {
        type: 'ul',
        items: [
          { text: "request access and obtain a copy of your personal data;" },
          { text: "request rectification or erasure of your personal data;" },
          { text: "restrict the processing of your personal data;" },
          { text: "object to the processing of your personal data;" },
          { text: "request data portability;" },
          { text: "withdraw any consent you have previously given at any time, without affecting the lawfulness of processing carried out before the withdrawal." },
        ],
      },
      { type: 'p', text: "Where we have not obtained personal data directly from you, you also have the right to be informed about the source of that data." },
      { type: 'p', text: "To exercise these rights, please contact us using the contact details provided below. We will consider and act upon any request in accordance with applicable data protection laws." },
      { type: 'contact', emailLabel: "Email:", addressLabel: "Address:", address: "Claude Debussylaan 46, 1082 MD Amsterdam, The Netherlands." },
      { type: 'p', text: "If you are not satisfied with the way we handle your personal data or your request, you can file a formal complaint. You also have the right to lodge a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens)." },
    ],
  },
  nl: {
    title: 'Privacybeleid',
    docTitle: 'Privacybeleid | Bluemetric',
    lastUpdated: 'Laatst bijgewerkt: mei 2026',
    blocks: [
      { type: 'p', text: "Deze privacyverklaring beschrijft hoe Bluemetric B.V. omgaat met de persoonsgegevens die u verstrekt wanneer u onze website bezoekt of solliciteert naar een functie bij Bluemetric." },
      { type: 'p', text: "Wij kunnen deze verklaring van tijd tot tijd bijwerken door deze pagina aan te passen. Wij raden u aan deze pagina regelmatig te raadplegen, zodat u zeker weet dat u akkoord gaat met eventuele wijzigingen." },

      { type: 'h2', text: "Privacyverklaring" },
      { type: 'p', text: "Uw privacy is belangrijk voor ons. Wij streven ernaar duidelijke informatie te geven over hoe wij uw persoonsgegevens gebruiken. Daarnaast nemen wij maatregelen om uw gegevens te beveiligen en te beschermen tegen misbruik, voldoen wij aan alle toepasselijke privacywet- en regelgeving en werken wij samen met toezichthoudende autoriteiten op het gebied van gegevensbescherming." },

      { type: 'h2', text: "Welke persoonsgegevens verwerken wij en waarom?" },
      { type: 'p', text: "Wij verwerken uw persoonsgegevens op basis van uw toestemming, de uitvoering van een overeenkomst, een wettelijke verplichting of ons gerechtvaardigd belang, afhankelijk van het doel van de verwerking." },
      { type: 'p', text: "Dit gebeurt uitsluitend voor de volgende doeleinden: het verlenen van onze diensten, het beheren van cliëntrelaties, het beoordelen van sollicitaties, het naleven van wettelijke verplichtingen en het waarborgen van een veilige en ethische bedrijfsvoering." },
      { type: 'p', text: "Wij bewaren uw persoonsgegevens niet langer dan nodig is voor de doeleinden waarvoor zij zijn verzameld, tenzij een wettelijke bewaarplicht van toepassing is. Bewaartermijnen zijn vastgelegd in ons interne verwerkingsregister." },

      { type: 'h2', text: "1. Bezoek aan de website van Bluemetric" },
      { type: 'p', text: "Wij verzamelen uw IP-adres en gebruiken cookies voor verkeersanalyse om vast te stellen welke pagina’s worden bezocht. Deze informatie wordt uitsluitend gebruikt voor statistische analyse, om onze website te verbeteren en af te stemmen op de behoeften van bezoekers." },

      { type: 'h3', text: "Links naar andere websites" },
      { type: 'p', text: "Onze website kan links bevatten naar andere websites die interessant voor u kunnen zijn. Zodra u deze links gebruikt en onze site verlaat, hebben wij geen controle meer over die website. Wij kunnen daarom niet verantwoordelijk worden gehouden voor de bescherming en privacy van informatie die u verstrekt tijdens het bezoek aan dergelijke sites. Op die websites is deze privacyverklaring niet van toepassing. Raadpleeg de privacyverklaring van de betreffende website." },

      { type: 'h2', text: "2. Solliciteren bij Bluemetric" },
      { type: 'p', text: "Wanneer u solliciteert naar een functie, kunnen wij de volgende persoonsgegevens verzamelen:" },
      {
        type: 'ul',
        items: [
          { label: "Contactgegevens:", text: "naam, adres, e-mailadres en telefoonnummer." },
          { label: "Professionele gegevens:", text: "cv, motivatiebrief, werkervaring, opleiding, vaardigheden en kwalificaties." },
          { label: "Identificatiegegevens:", text: "geboortedatum, nationaliteit en identiteitsbewijzen." },
          { label: "Sollicitatiegegevens:", text: "functie waarop wordt gesolliciteerd, bron van de sollicitatie en eventuele correspondentie over uw sollicitatie." },
          { label: "Beoordelingsgegevens:", text: "gespreksnotities, testresultaten en feedback van referenten." },
        ],
      },
      { type: 'p', text: "Wij gebruiken uw persoonsgegevens om te beoordelen of u geschikt bent voor de functie waarop u solliciteert, om gedurende de sollicitatieprocedure met u te communiceren, om achtergrondcontroles uit te voeren en uw gegevens te verifiëren, en om te voldoen aan wettelijke en regelgevende vereisten." },

      { type: 'h2', text: "3. Delen van uw persoonsgegevens" },
      { type: 'p', text: "Wij delen uw persoonsgegevens alleen wanneer dit noodzakelijk is en in overeenstemming met de toepasselijke wet- en regelgeving. Dit kan voorkomen in de volgende situaties:" },
      {
        type: 'ul',
        items: [
          { text: "Wanneer wij daartoe wettelijk verplicht zijn, bijvoorbeeld op verzoek van een toezichthouder of rechterlijke instantie;" },
          { text: "Wanneer dit nodig is voor het verlenen van onze diensten of het beheren van cliëntrelaties;" },
          { text: "Wanneer derden (zoals dienstverleners, IT-partners, compliance-adviseurs of recruiters) werkzaamheden voor ons verrichten waarvoor toegang tot persoonsgegevens nodig is;" },
          { text: "Wanneer dit nodig is om overtredingen van wet- en regelgeving, fraude, misbruik of beveiligingsincidenten op te sporen of te voorkomen;" },
          { text: "Wanneer interne afdelingen of externe partijen betrokken zijn bij de behandeling van sollicitaties of meldingen van klokkenluiders." },
        ],
      },
      { type: 'p', text: "In sommige gevallen worden persoonsgegevens gedeeld met partijen buiten de Europese Economische Ruimte (EER), zoals financiële instellingen, fondsen of dienstverleners. Indien persoonsgegevens buiten de EER worden doorgegeven, zorgt Bluemetric ervoor dat dit alleen gebeurt wanneer het noodzakelijk is en dat passende waarborgen zijn getroffen." },

      { type: 'h2', text: "4. Hoe wij uw persoonsgegevens beveiligen" },
      { type: 'p', text: "Wij nemen alle redelijke maatregelen om uw gegevens te beveiligen. Wij hebben passende fysieke, elektronische en organisatorische maatregelen getroffen om persoonsgegevens te beschermen tegen ongeautoriseerde toegang of openbaarmaking." },
      { type: 'p', text: "Bluemetric houdt een intern verwerkingsregister bij waarin alle verwerkingsactiviteiten worden vastgelegd overeenkomstig de Algemene verordening gegevensbescherming (AVG). Dit register helpt ons bij het naleven van de privacywetgeving." },

      { type: 'h2', text: "5. Melding op grond van de klokkenluidersregeling" },
      { type: 'p', text: "Wanneer u een melding doet op grond van onze klokkenluidersregeling, verwerken wij persoonsgegevens van de melder en van de persoon of personen op wie de melding betrekking heeft." },
      { type: 'p', text: "Dit kan het volgende omvatten:" },
      {
        type: 'ul',
        items: [
          { text: "naam, contactgegevens en functie;" },
          { text: "de inhoud van de melding en bijbehorende documenten;" },
          { text: "gegevens die tijdens het onderzoek worden verzameld, zoals notities of correspondentie." },
        ],
      },
      { type: 'p', text: "Wij verwerken deze gegevens uitsluitend om:" },
      {
        type: 'ul',
        items: [
          { text: "de melding te registreren, te onderzoeken en af te handelen;" },
          { text: "te voldoen aan wettelijke verplichtingen op grond van de Wet bescherming klokkenluiders;" },
          { text: "de rechten en belangen van alle betrokken partijen te beschermen." },
        ],
      },
      { type: 'p', text: "De gegevens worden vertrouwelijk behandeld en alleen gedeeld met personen die rechtstreeks betrokken zijn bij de behandeling van de melding. Alle informatie wordt bewaard zolang dit nodig is voor de afhandeling van de melding en overeenkomstig de wettelijke bewaartermijnen." },

      { type: 'h2', text: "6. Uw rechten" },
      { type: 'p', text: "U heeft op grond van de Algemene verordening gegevensbescherming (AVG) bepaalde rechten. Deze omvatten het recht om:" },
      {
        type: 'ul',
        items: [
          { text: "inzage te vragen in en een kopie te verkrijgen van uw persoonsgegevens;" },
          { text: "rectificatie of verwijdering van uw persoonsgegevens te vragen;" },
          { text: "de verwerking van uw persoonsgegevens te beperken;" },
          { text: "bezwaar te maken tegen de verwerking van uw persoonsgegevens;" },
          { text: "gegevensoverdraagbaarheid te vragen;" },
          { text: "uw eerder gegeven toestemming te allen tijde in te trekken, zonder dat dit de rechtmatigheid van de verwerking vóór de intrekking aantast." },
        ],
      },
      { type: 'p', text: "Indien wij persoonsgegevens niet rechtstreeks van u hebben verkregen, heeft u ook het recht om te worden geïnformeerd over de bron van die gegevens." },
      { type: 'p', text: "Neem voor het uitoefenen van deze rechten contact met ons op via de onderstaande contactgegevens. Wij beoordelen en behandelen elk verzoek in overeenstemming met de toepasselijke wetgeving op het gebied van gegevensbescherming." },
      { type: 'contact', emailLabel: "E-mail:", addressLabel: "Adres:", address: "Claude Debussylaan 46, 1082 MD Amsterdam, Nederland." },
      { type: 'p', text: "Als u niet tevreden bent over de manier waarop wij omgaan met uw persoonsgegevens of uw verzoek, kunt u een formele klacht indienen. U heeft daarnaast het recht om een klacht in te dienen bij de Autoriteit Persoonsgegevens." },
    ],
  },
}
