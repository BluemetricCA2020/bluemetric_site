interface DisclaimerContent {
  title: string
  lastUpdated: string
  paragraphs: string[]
}

export const disclaimerTranslations: { en: DisclaimerContent; nl: DisclaimerContent } = {
  en: {
    title: 'Disclaimer',
    lastUpdated: 'Last updated: May 2026',
    paragraphs: [
      'This communication and the information contained herein has been compiled in part on the basis of information provided verbally and in writing by or on behalf of sources we have consulted (data and price information systems, fund managers, etc.).',
      'Although this communication and the information it contains have been drafted with the utmost care, Bluemetric and/or its employees do not accept or concede any liability with regard to the accuracy and completeness thereof. The recipient of this report may ask anything with regard to (the drafting of) the content of this report and may request further documentation to substantiate it. Information provided by Bluemetric B.V. cannot be considered advice or an offer of financial instruments, unless otherwise stated. Please note that the value of your investment may fluctuate. Past performance is no guarantee of future performance.',
    ],
  },
  nl: {
    title: 'Disclaimer',
    lastUpdated: 'Laatst bijgewerkt: mei 2026',
    paragraphs: [
      'Deze communicatie en de daarin opgenomen informatie zijn deels samengesteld op basis van informatie die mondeling en schriftelijk is verstrekt door of namens bronnen die wij hebben geraadpleegd (data- en koersinformatiesystemen, fondsbeheerders, enz.).',
      'Hoewel deze communicatie en de daarin opgenomen informatie met de grootst mogelijke zorg zijn opgesteld, aanvaardt of erkent Bluemetric en/of haar medewerkers geen enkele aansprakelijkheid voor de juistheid en volledigheid daarvan. De ontvanger van dit rapport kan alles vragen over (het opstellen van) de inhoud van dit rapport en kan verdere documentatie opvragen ter onderbouwing daarvan. Informatie van Bluemetric B.V. mag, tenzij anders vermeld, niet worden beschouwd als advies of als aanbod van financiële instrumenten. Houd er rekening mee dat de waarde van uw belegging kan schommelen. In het verleden behaalde resultaten bieden geen garantie voor de toekomst.',
    ],
  },
}
