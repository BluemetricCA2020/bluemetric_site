export type SustainabilityBlock = { type: 'h2' | 'h3' | 'p'; text: string }

interface SustainabilityContent {
  title: string
  lastUpdated: string
  blocks: SustainabilityBlock[]
}

export const sustainabilityTranslations: { en: SustainabilityContent; nl: SustainabilityContent } = {
  en: {
    title: 'Sustainability',
    lastUpdated: 'Last updated: November 2026',
    blocks: [
      { type: 'h2', text: 'Disclaimer' },
      {
        type: 'p',
        text: 'A “sustainability risk” within the meaning of the SFDR is defined as: “an environmental, social or governance event or condition that, if it occurs, could cause a negative material impact on the value of a client’s investments.”',
      },
      {
        type: 'p',
        text: 'Environmental sustainability risks relate, among other things, to climate change, water scarcity, and the use of natural resources. Social risks include, among others, product liability and respect for labour rights. In the area of governance, risks may arise in relation to remuneration, the stability and diversity of management, business ethics, and shareholder rights.',
      },
      {
        type: 'p',
        text: 'When selecting funds, sustainability risks are taken into consideration, among other factors. Bluemetric has carefully evaluated the requirements of the Principal Adverse Impact (PAI) regime under Article 4 of the SFDR and has decided not to consider the adverse impacts of investment decisions on sustainability factors at entity level. The reason for this is the limited size of its business and the complexity of obtaining the information required for this purpose.',
      },
      { type: 'h2', text: 'Article 3 SFDR: policy on the integration of sustainability risks' },
      {
        type: 'p',
        text: 'In its investment advice, Bluemetric takes sustainability risks into account as part of its regular advisory, selection and product governance process. By sustainability risks we mean events or conditions in the areas of the environment, social factors or good corporate governance (ESG factors) that, if they occur, could have an actual or potential negative impact on the value of an investment. The integration of sustainability risks forms part of the way in which Bluemetric selects, assesses and recommends financial instruments to clients.',
      },
      { type: 'h3', text: 'How we identify, assess and take sustainability risks into account' },
      { type: 'h3', text: '1. Identifying' },
      {
        type: 'p',
        text: 'When selecting financial instruments, Bluemetric collects information on the characteristics, risks, costs, objectives and target market of a product. In doing so, Bluemetric takes reasonable steps to obtain relevant information from product manufacturers and fund providers. Where available, Bluemetric includes information on the sustainability risks to which the product is exposed and on how the product manufacturer or fund provider manages these risks in its investment process.',
      },
      { type: 'h3', text: '2. Assessing' },
      {
        type: 'p',
        text: 'Bluemetric assesses the available information on the sustainability risks, sustainability characteristics and sustainability objectives of the product. In doing so, Bluemetric uses, where available, the information provided by the product manufacturer or fund provider. This assessment forms part of the product selection and product governance process.',
      },
      { type: 'h3', text: '3. Taking into account' },
      {
        type: 'p',
        text: 'The outcome of the assessment of sustainability risks is taken into account in product selection and in the considerations underlying the investment advice. The sustainability risk is assessed in conjunction with other relevant product characteristics, including return, risk, costs and liquidity, and with the client profile, including the client’s objectives, risk appetite, investment horizon and sustainability preferences.',
      },
      {
        type: 'p',
        text: 'An elevated sustainability risk does not automatically lead to the exclusion of a product. It may, however, result in a product not being selected, or not being recommended to a specific client, where the product, partly in view of its sustainability characteristics and risks, does not align with the objectives, preferences and other conditions established for that client.',
      },
      {
        type: 'p',
        text: 'Bluemetric does not currently apply general exclusion thresholds based solely on sustainability risks. The assessment takes place as part of the overall product selection and suitability assessment.',
      },
      { type: 'h3', text: '4. Monitoring' },
      {
        type: 'p',
        text: 'Bluemetric monitors the selected products as part of its regular selection, monitoring and product governance process. In doing so, Bluemetric uses, among other things, periodic information and reports from product manufacturers and fund providers and, where relevant, additional publicly available information.',
      },
      {
        type: 'p',
        text: 'This information is used to identify developments in the characteristics and risks of a product, including changes in sustainability risks that could have a material negative effect on the value of an investment. If the available information reveals relevant changes, these are taken into account in assessing whether an additional reassessment of the product is required.',
      },
      {
        type: 'p',
        text: 'An interim reassessment takes place when this information reveals developments that, in Bluemetric’s opinion, could have a material impact on the risk profile or the expected value development of the product. Bluemetric evaluates the selected products at least annually and, where developments or circumstances give cause to do so, on an interim basis.',
      },
      { type: 'h3', text: 'Limitations' },
      {
        type: 'p',
        text: 'The extent to which sustainability risks can be identified and assessed depends in part on the availability, quality and completeness of the information made available by product providers and other market participants. For unlisted funds in particular, this information may be of limited availability or less comparable.',
      },
      {
        type: 'h2',
        text: 'Article 4 SFDR: adverse impacts of investment advice on sustainability factors not taken into account',
      },
      {
        type: 'p',
        text: 'Bluemetric has assessed the nature and scale of its activities and services and, in accordance with Article 4(5)(b) of Regulation (EU) 2019/2088 (SFDR), has concluded that it does not currently take into account the principal adverse impacts on sustainability factors (“PAIs”).',
      },
      {
        type: 'p',
        text: 'Bluemetric does not currently take these impacts into account because, for a large proportion of the financial instruments on which it advises, the information required to measure, monitor and take into account the principal adverse impacts in the advisory process in a structured manner is not consistently and reliably available. Collecting and maintaining this information would require the use of external data providers at considerable cost.',
      },
      {
        type: 'p',
        text: 'Bluemetric currently has no concrete intention to take the principal adverse impacts on sustainability factors into account in a structured manner as referred to in Article 4 SFDR. Bluemetric will reconsider this position periodically, and at least annually, partly in light of developments in laws and regulations, market conditions and the availability of relevant sustainability data.',
      },
      { type: 'h2', text: 'Article 5 SFDR: remuneration policy' },
      {
        type: 'p',
        text: 'Bluemetric considers the careful integration of sustainability risks to be part of sound and controlled business operations. Bluemetric’s remuneration policy is aimed at encouraging employees to act in the interest of clients and contains no incentives that could encourage the taking of excessive sustainability risks or the disregard of relevant sustainability risks in the advisory process.',
      },
      {
        type: 'p',
        text: 'Remuneration is determined on the basis of the company’s results, the results of the team concerned and the performance of the employee, and is not linked to specific individual financial targets. The remuneration structure encourages sound and controlled business operations and contains no incentives that could harm the interests of clients.',
      },
      { type: 'h2', text: 'Article 6 SFDR: pre-contractual information' },
      { type: 'h3', text: 'Integration of sustainability risks in investment advice' },
      {
        type: 'p',
        text: 'When providing investment advice, Bluemetric takes sustainability risks into account insofar as these may be relevant to the risk-return profile of the financial instruments on which it advises.',
      },
      {
        type: 'p',
        text: 'A sustainability risk is an event or condition in the areas of the environment, social factors or good corporate governance that could have an actual or potential negative impact on the value of an investment.',
      },
      {
        type: 'p',
        text: 'When selecting financial instruments, Bluemetric collects information on, among other things, the characteristics, risks, costs, objectives and target market of a product. Where available, information on sustainability risks, sustainability objectives and sustainability characteristics is also included. This information is assessed as part of the product selection and product governance process and is taken into account in the advice alongside, among other things, return, risk, costs and liquidity. A more detailed description of this process is included in the policy on the integration of sustainability risks on the Bluemetric website.',
      },
      { type: 'h3', text: 'Likely impact of sustainability risks on returns' },
      {
        type: 'p',
        text: 'The possible consequences of sustainability risks for returns differ per financial instrument and depend on, among other things, the nature of the investment, the sector in which it is invested, geographical circumstances, developments in laws and regulations and the way in which companies deal with environmental, social and governance issues.',
      },
      {
        type: 'p',
        text: 'If sustainability risks materialise, they may have a negative impact on the return of an investment. Examples include climate-related risks, reputational damage, changing laws and regulations, social abuses or shortcomings in the corporate governance of a company in which an investment is made. For unlisted funds, a sustainability risk at a single company can have a relatively large impact on returns due to limited diversification and the long term of the investment.',
      },
    ],
  },
  nl: {
    title: 'Duurzaamheid',
    lastUpdated: 'Laatst bijgewerkt: november 2026',
    blocks: [
      { type: 'h2', text: 'Disclaimer' },
      {
        type: 'p',
        text: 'Een “duurzaamheidsrisico” in de zin van de SFDR wordt gedefinieerd als: “een gebeurtenis of omstandigheid op het gebied van milieu, sociale factoren of governance die, indien zij zich voordoet, een wezenlijke negatieve invloed kan hebben op de waarde van de beleggingen van een cliënt.”',
      },
      {
        type: 'p',
        text: 'Milieugerelateerde duurzaamheidsrisico’s hebben onder meer betrekking op klimaatverandering, waterschaarste en het gebruik van natuurlijke hulpbronnen. Sociale risico’s omvatten onder meer productaansprakelijkheid en de naleving van arbeidsrechten. Op het gebied van governance kunnen risico’s ontstaan met betrekking tot beloning, de stabiliteit en diversiteit van het bestuur, bedrijfsethiek en aandeelhoudersrechten.',
      },
      {
        type: 'p',
        text: 'Bij de selectie van fondsen wordt onder meer rekening gehouden met duurzaamheidsrisico’s. Bluemetric heeft de vereisten van het Principal Adverse Impact (PAI)-regime op grond van artikel 4 van de SFDR zorgvuldig beoordeeld en heeft besloten de ongunstige effecten van beleggingsbeslissingen op duurzaamheidsfactoren niet op entiteitsniveau in aanmerking te nemen. De reden hiervoor is de beperkte omvang van haar bedrijf en de complexiteit van het verkrijgen van de daarvoor benodigde informatie.',
      },
      { type: 'h2', text: 'Artikel 3 SFDR: beleid inzake de integratie van duurzaamheidsrisico’s' },
      {
        type: 'p',
        text: 'Bluemetric houdt bij haar beleggingsadvies rekening met duurzaamheidsrisico’s als onderdeel van haar reguliere advies-, selectie- en productgovernanceproces. Onder duurzaamheidsrisico’s verstaan wij gebeurtenissen of omstandigheden op het gebied van milieu, sociale factoren of goed ondernemingsbestuur (ESG-factoren) die, indien zij zich voordoen, een daadwerkelijke of potentiële negatieve invloed kunnen hebben op de waarde van een belegging. De integratie van duurzaamheidsrisico’s maakt onderdeel uit van de wijze waarop Bluemetric financiële instrumenten selecteert, beoordeelt en aanbeveelt aan cliënten.',
      },
      { type: 'h3', text: 'Hoe wij duurzaamheidsrisico’s identificeren, beoordelen en meewegen' },
      { type: 'h3', text: '1. Identificeren' },
      {
        type: 'p',
        text: 'Bij de selectie van financiële instrumenten verzamelt Bluemetric informatie over de kenmerken, risico’s, kosten, doelstellingen en doelgroep van een product. Bluemetric neemt daarbij redelijke stappen om relevante informatie van productontwikkelaars en fondsaanbieders te verkrijgen. Voor zover beschikbaar betrekt Bluemetric hierbij informatie over de duurzaamheidsrisico’s waaraan het product is blootgesteld en over de wijze waarop de productontwikkelaar of fondsaanbieder deze risico’s in zijn beleggingsproces beheerst.',
      },
      { type: 'h3', text: '2. Beoordelen' },
      {
        type: 'p',
        text: 'Bluemetric beoordeelt de beschikbare informatie over de duurzaamheidsrisico’s, duurzaamheidskenmerken en duurzaamheidsdoelstellingen van het product. Daarbij betrekt Bluemetric, voor zover beschikbaar, de door de productontwikkelaar of fondsaanbieder verstrekte informatie. Deze beoordeling maakt onderdeel uit van de productselectie en het productgovernanceproces.',
      },
      { type: 'h3', text: '3. Meewegen' },
      {
        type: 'p',
        text: 'De uitkomst van de beoordeling van duurzaamheidsrisico’s wordt betrokken bij de productselectie en de afweging in het beleggingsadvies. Daarbij wordt het duurzaamheidsrisico in samenhang beoordeeld met andere relevante productkenmerken, waaronder rendement, risico, kosten en liquiditeit, en met het cliëntprofiel, waaronder de doelstellingen, risicobereidheid, beleggingshorizon en duurzaamheidsvoorkeuren van de cliënt.',
      },
      {
        type: 'p',
        text: 'Een verhoogd duurzaamheidsrisico leidt niet automatisch tot uitsluiting van een product. Wel kan dit ertoe leiden dat een product niet wordt geselecteerd of niet aan een specifieke cliënt wordt geadviseerd wanneer het product, mede gelet op de duurzaamheidskenmerken en -risico’s, niet aansluit bij de voor die cliënt vastgestelde doelstellingen, voorkeuren en overige randvoorwaarden.',
      },
      {
        type: 'p',
        text: 'Bluemetric hanteert op dit moment geen algemene uitsluitingsgrenzen die uitsluitend zijn gebaseerd op duurzaamheidsrisico’s. De beoordeling vindt plaats als onderdeel van de totale productselectie en geschiktheidsbeoordeling.',
      },
      { type: 'h3', text: '4. Monitoren' },
      {
        type: 'p',
        text: 'Bluemetric monitort de geselecteerde producten als onderdeel van het reguliere selectie-, monitorings- en productgovernanceproces. Daarbij maakt Bluemetric onder meer gebruik van periodieke informatie en rapportages van productontwikkelaars en fondsaanbieders en, waar relevant, aanvullende publiek beschikbare informatie.',
      },
      {
        type: 'p',
        text: 'Deze informatie wordt gebruikt om ontwikkelingen in de kenmerken en risico’s van een product te signaleren, waaronder wijzigingen in duurzaamheidsrisico’s die een wezenlijk negatief effect kunnen hebben op de waarde van een belegging. Indien uit de beschikbare informatie relevante wijzigingen naar voren komen, worden deze betrokken bij de beoordeling of een aanvullende herbeoordeling van het product nodig is.',
      },
      {
        type: 'p',
        text: 'Een tussentijdse herbeoordeling vindt plaats wanneer uit deze informatie ontwikkelingen naar voren komen die naar het oordeel van Bluemetric een materiële invloed kunnen hebben op het risicoprofiel of de verwachte waardeontwikkeling van het product. Bluemetric evalueert de geselecteerde producten ten minste jaarlijks en, indien ontwikkelingen of omstandigheden daartoe aanleiding geven, tussentijds.',
      },
      { type: 'h3', text: 'Beperkingen' },
      {
        type: 'p',
        text: 'De mate waarin duurzaamheidsrisico’s kunnen worden geïdentificeerd en beoordeeld is mede afhankelijk van de beschikbaarheid, kwaliteit en volledigheid van de informatie die productaanbieders en andere marktpartijen beschikbaar stellen. Met name bij niet-beursgenoteerde fondsen kan deze informatie beperkt beschikbaar zijn of minder goed vergelijkbaar zijn.',
      },
      {
        type: 'h2',
        text: 'Artikel 4 SFDR: Ongunstige effecten van beleggingsadvies op duurzaamheidsfactoren niet in aanmerking genomen',
      },
      {
        type: 'p',
        text: 'Bluemetric heeft de aard en omvang van haar activiteiten en dienstverlening beoordeeld en is overeenkomstig artikel 4, lid 5, onder b, van Verordening (EU) 2019/2088 (SFDR) tot de conclusie gekomen dat zij de belangrijkste ongunstige effecten op duurzaamheidsfactoren (Principal Adverse Impacts, “PAI’s”) momenteel niet in aanmerking neemt.',
      },
      {
        type: 'p',
        text: 'Bluemetric neemt deze effecten momenteel niet in aanmerking omdat voor een groot deel van de financiële instrumenten waarover zij adviseert de benodigde informatie niet consistent en betrouwbaar beschikbaar is om de belangrijkste ongunstige effecten structureel te meten, te monitoren en mee te wegen in het adviesproces. Het verzamelen en onderhouden van deze informatie zou het gebruik van externe dataleveranciers vereisen tegen aanzienlijke kosten.',
      },
      {
        type: 'p',
        text: 'Bluemetric heeft op dit moment geen concreet voornemen om de belangrijkste ongunstige effecten op duurzaamheidsfactoren structureel in aanmerking te nemen als bedoeld in artikel 4 SFDR. Bluemetric zal dit standpunt periodiek, en ten minste jaarlijks, heroverwegen, mede in het licht van ontwikkelingen in wet- en regelgeving, marktomstandigheden en de beschikbaarheid van relevante duurzaamheidsgegevens.',
      },
      { type: 'h2', text: 'Artikel 5 SFDR: beloningsbeleid' },
      {
        type: 'p',
        text: 'Bluemetric acht een zorgvuldige integratie van duurzaamheidsrisico’s onderdeel van een integere en beheerste bedrijfsvoering. Het beloningsbeleid van Bluemetric is erop gericht medewerkers te stimuleren om in het belang van cliënten te handelen en bevat geen prikkels die zouden kunnen aanzetten tot het nemen van buitensporige duurzaamheidsrisico’s of het buiten beschouwing laten van relevante duurzaamheidsrisico’s in het adviesproces.',
      },
      {
        type: 'p',
        text: 'Beloningen worden vastgesteld op basis van het bedrijfsresultaat, de resultaten van het betreffende team en de prestaties van de medewerker en zijn niet gekoppeld aan specifieke individuele financiële targets. De beloningssystematiek stimuleert een beheerste en integere bedrijfsvoering en bevat geen prikkels die de belangen van cliënten kunnen schaden.',
      },
      { type: 'h2', text: 'Artikel 6 SFDR: precontractuele informatie' },
      { type: 'h3', text: 'Integratie van duurzaamheidsrisico’s in het beleggingsadvies' },
      {
        type: 'p',
        text: 'Bij het verlenen van beleggingsadvies houdt Bluemetric rekening met duurzaamheidsrisico’s voor zover deze relevant kunnen zijn voor het risico-rendementsprofiel van de financiële instrumenten waarover wordt geadviseerd.',
      },
      {
        type: 'p',
        text: 'Onder een duurzaamheidsrisico wordt verstaan een gebeurtenis of omstandigheid op het gebied van milieu, sociale factoren of goed ondernemingsbestuur die een daadwerkelijke of potentiële negatieve invloed kunnen hebben op de waarde van een belegging.',
      },
      {
        type: 'p',
        text: 'Bij de selectie van financiële instrumenten verzamelt Bluemetric informatie over onder meer de kenmerken, risico’s, kosten, doelstellingen en doelgroep van een product. Voor zover beschikbaar wordt hierbij ook informatie betrokken over duurzaamheidsrisico’s, duurzaamheidsdoelstellingen en duurzaamheidskenmerken. Deze informatie wordt beoordeeld als onderdeel van het productselectie- en productgovernanceproces en wordt meegewogen in het advies naast onder meer rendement, risico, kosten en liquiditeit. Een uitgebreidere beschrijving van dit proces is opgenomen in het beleid inzake de integratie van duurzaamheidsrisico’s op de website van Bluemetric.',
      },
      { type: 'h3', text: 'Waarschijnlijk effect van duurzaamheidsrisico’s op het rendement' },
      {
        type: 'p',
        text: 'De mogelijke gevolgen van duurzaamheidsrisico’s voor het rendement verschillen per financieel instrument en zijn afhankelijk van onder meer de aard van de belegging, de sector waarin wordt belegd, geografische omstandigheden, ontwikkelingen op het gebied van wet- en regelgeving en de wijze waarop ondernemingen omgaan met milieu-, sociale en governancevraagstukken.',
      },
      {
        type: 'p',
        text: 'Indien duurzaamheidsrisico’s zich voordoen, kunnen deze een negatieve invloed hebben op het rendement van een belegging. Voorbeelden hiervan zijn klimaatgerelateerde risico’s, reputatieschade, veranderende wet- en regelgeving, sociale misstanden of tekortkomingen in het ondernemingsbestuur van een onderneming waarin wordt belegd. Bij niet-beursgenoteerde fondsen kan een duurzaamheidsrisico bij één onderneming door de beperkte spreiding en de lange looptijd een relatief grote invloed hebben op het rendement.',
      },
    ],
  },
}
