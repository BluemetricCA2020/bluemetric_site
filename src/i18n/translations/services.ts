interface Service {
  num: string
  title: string
  desc: string
  items: string[]
}

interface ServicesText {
  pageLabel: string
  pageHeading: string
  pageSub: string
  advisoryDesc: string
  advisoryDesc2: string
  prevLabel: string
  nextLabel: string
  slideOf: string
  sectionLabel: string
  sectionHeading: string
  services: Service[]
}

export const servicesTranslations: { en: ServicesText; nl: ServicesText } = {
  en: {
    pageLabel: 'Services',
    pageHeading: 'How we serve you',
    pageSub: 'Institutional-grade investment advisory tailored to the needs of ultra-high-net-worth families and Family Offices.',
    advisoryDesc: 'Institutional-grade investment advisory across public and private markets.',
    advisoryDesc2: 'We combine data-driven insights with access to institutional-quality opportunities, acting as a trusted advisor and specialist to wealthy individuals and family offices.',
    prevLabel: 'Previous',
    nextLabel: 'Next',
    slideOf: 'Slide {n} of {total}',
    sectionLabel: 'Our Expertise',
    sectionHeading: 'Five pillars of service',
    services: [
      {
        num: '01',
        title: 'Strategic Asset Allocation',
        desc: 'Constructing and continuously optimising diversified portfolios aligned with your long-term objectives and risk appetite.',
        items: ['Total portfolio construction and optimisation', 'Risk-return profiling and scenario analysis', 'Periodic rebalancing'],
      },
      {
        num: '02',
        title: 'Manager Selection',
        desc: 'Rigorous, data-driven identification and due diligence of best-in-class investment managers across all asset classes.',
        items: ['Quantitative and qualitative screening', 'Proactive sourcing and commitment pacing', 'Onboarding and implementation support'],
      },
      {
        num: '03',
        title: 'Monitoring & Reporting',
        desc: 'Continuous oversight and consolidated reporting, ensuring complete portfolio transparency.',
        items: ['Short and long-term forecasting', 'Tracking of market and portfolio developments', 'Monitoring through leading data providers'],
      },
      {
        num: '04',
        title: 'Cash Flow Planning',
        desc: 'Comprehensive liquidity and cash flow planning, supported by our in-house developed forecasting model, to align investment horizons with personal and family commitments.',
        items: ['Multi-year cash flow projections', 'Liquidity management and capital planning', 'Distribution and capital call forecasting'],
      },
      {
        num: '05',
        title: 'Operational Excellence',
        desc: 'End-to-end operational support across the full investment lifecycle, from structuring and transitions to ongoing data & document management.',
        items: ['Transition management and investment structuring', 'Banking fee negotiation and KYC/AML support', 'Corporate actions and document and stakeholder management'],
      },
    ],
  },
  nl: {
    pageLabel: 'Diensten',
    pageHeading: 'Hoe wij u ondersteunen',
    pageSub: 'Beleggingsadvies van institutionele kwaliteit, afgestemd op de behoeften van zeer vermogende families en Family Offices.',
    advisoryDesc: 'Beleggingsadvies van institutionele kwaliteit voor publieke en private markten.',
    advisoryDesc2: 'Wij combineren datagedreven inzichten met toegang tot kansen van institutionele kwaliteit en treden op als vertrouwde adviseur en specialist voor vermogende particulieren en family offices.',
    prevLabel: 'Vorige',
    nextLabel: 'Volgende',
    slideOf: 'Dia {n} van {total}',
    sectionLabel: 'Onze Expertise',
    sectionHeading: 'Vijf pijlers van dienstverlening',
    services: [
      {
        num: '01',
        title: 'Strategische Asset Allocatie',
        desc: 'Het samenstellen en continu optimaliseren van gediversifieerde portefeuilles, afgestemd op uw doelstellingen op lange termijn en risicobereidheid.',
        items: ['Totale portefeuilleconstructie en -optimalisatie', 'Risico-rendementsprofilering en scenarioanalyse', 'Periodieke herbalancering'],
      },
      {
        num: '02',
        title: 'Managerselectie',
        desc: 'Rigoureuze, datagedreven identificatie en due diligence van best-in-class beleggingsmanagers over alle beleggingscategorieën.',
        items: ['Kwantitatieve en kwalitatieve screening', 'Proactieve sourcing en commitment pacing', 'Ondersteuning bij onboarding en implementatie'],
      },
      {
        num: '03',
        title: 'Monitoring & Rapportage',
        desc: 'Continu toezicht en geconsolideerde rapportage, voor volledige transparantie over de portefeuille.',
        items: ['Prognoses op korte en lange termijn', 'Bijhouden van markt- en portefeuilleontwikkelingen', 'Monitoring via toonaangevende dataleveranciers'],
      },
      {
        num: '04',
        title: 'Kasstroomplanning',
        desc: 'Uitgebreide liquiditeits- en kasstroomplanning, ondersteund door ons zelf ontwikkelde prognosemodel, om beleggingshorizonten af te stemmen op persoonlijke en familiale verplichtingen.',
        items: ['Meerjarige kasstroomprojecties', 'Liquiditeitsbeheer en kapitaalplanning', 'Distributie- en capital call-prognoses'],
      },
      {
        num: '05',
        title: 'Operationele Excellentie',
        desc: 'End-to-end operationele ondersteuning gedurende de volledige beleggingscyclus, van structurering en transities tot doorlopend data- en documentbeheer.',
        items: ['Transitiemanagement en structurering van beleggingen', 'Onderhandeling over bankkosten en ondersteuning bij KYC/AML', 'Corporate actions en document- en stakeholdermanagement'],
      },
    ],
  },
}
