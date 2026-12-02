import type { Post, PostTranslation } from './types'
import diversificatie from './posts/diversificatie-een-alternatief-perspectief'
import schaduwbank from './posts/de-schaduwbank-van-private-equity'
import persistentie from './posts/persistentie-in-private-equity'
import sterren from './posts/sterren-van-de-markt'
import onconventioneel from './posts/onconventionele-wijsheden-portefeuilleconstructie'
import ventureCapital from './posts/venture-capital-realizing-the-unrealized'
import hedgefondsen from './posts/hedgefondsen-rocksterren-of-vergane-glorie'
import slapenPrijs from './posts/de-prijs-van-onbezorgd-slapen'
import innovatieSecondary from './posts/innovatie-secondary-private-equity-markt'
import tweedehands from './posts/tweedehands-private-equity-portefeuille'
import calmSeas from './posts/calm-seas-dont-make-skilled-sailors'
import peOutlook from './posts/private-equity-outlook-herculean-trials'
import smoothOperators from './posts/smooth-operators-vs-mr-market'
import peValueCreation from './posts/pe-value-creation'
import impactViaPE from './posts/impact-via-private-equity'
import warrenBuffett from './posts/warren-buffett-private-markets'
import isSmallBeautiful from './posts/is-small-really-beautiful'
import peResilient from './posts/pe-resilient-uncertain-world'
import democratisingPE from './posts/democratising-private-equity'
import specialtyFinance from './posts/specialty-finance-private-credit'
import peOneStepBack from './posts/pe-one-step-back-two-forward'
import secondaryDevelopments from './posts/secondary-pe-market-developments'
import peNavigating2026 from './posts/pe-navigating-2026'
import privateCreditStressTest from './posts/private-credit-stress-test'
import spreiding from './posts/spreiding-in-private-equity'
import spreidingNl from './posts/spreiding-in-private-equity.nl'
import rentesWaarderingen from './posts/stijgende-rentes-hoge-waarderingen'
import rentesWaarderingenNl from './posts/stijgende-rentes-hoge-waarderingen.nl'
import privateCreditStressTestNl from './posts/private-credit-stress-test.nl'
import peNavigating2026Nl from './posts/pe-navigating-2026.nl'
import secondaryDevelopmentsNl from './posts/secondary-pe-market-developments.nl'
import peOneStepBackNl from './posts/pe-one-step-back-two-forward.nl'
import specialtyFinanceNl from './posts/specialty-finance-private-credit.nl'
import democratisingPENl from './posts/democratising-private-equity.nl'
import peResilientNl from './posts/pe-resilient-uncertain-world.nl'
import isSmallBeautifulNl from './posts/is-small-really-beautiful.nl'
import warrenBuffettNl from './posts/warren-buffett-private-markets.nl'
import diversificatieNl from './posts/diversificatie-een-alternatief-perspectief.nl'
import schaduwbankNl from './posts/de-schaduwbank-van-private-equity.nl'
import impactViaPENl from './posts/impact-via-private-equity.nl'
import peValueCreationNl from './posts/pe-value-creation.nl'
import persistentieNl from './posts/persistentie-in-private-equity.nl'
import sterrenNl from './posts/sterren-van-de-markt.nl'
import onconventioneelNl from './posts/onconventionele-wijsheden-portefeuilleconstructie.nl'
import ventureCapitalNl from './posts/venture-capital-realizing-the-unrealized.nl'
import calmSeasNl from './posts/calm-seas-dont-make-skilled-sailors.nl'
import smoothOperatorsNl from './posts/smooth-operators-vs-mr-market.nl'
import innovatieSecondaryNl from './posts/innovatie-secondary-private-equity-markt.nl'
import peOutlookNl from './posts/private-equity-outlook-herculean-trials.nl'
import slapenPrijsNl from './posts/de-prijs-van-onbezorgd-slapen.nl'
import tweedehandsNl from './posts/tweedehands-private-equity-portefeuille.nl'
import hedgefondsenNl from './posts/hedgefondsen-rocksterren-of-vergane-glorie.nl'

// Vaste volgorde bovenaan: eerst Kappelle, dan Koen. De rest staat op datum (nieuwste eerst).
const pinned: Post[] = [spreiding, rentesWaarderingen]

const dated: Post[] = [
  diversificatie,
  schaduwbank,
  persistentie,
  sterren,
  onconventioneel,
  ventureCapital,
  hedgefondsen,
  slapenPrijs,
  innovatieSecondary,
  tweedehands,
  calmSeas,
  peOutlook,
  smoothOperators,
  peValueCreation,
  impactViaPE,
  warrenBuffett,
  isSmallBeautiful,
  peResilient,
  democratisingPE,
  specialtyFinance,
  peOneStepBack,
  secondaryDevelopments,
  peNavigating2026,
  privateCreditStressTest,
].sort((a, b) => b.date.localeCompare(a.date))

export const posts: Post[] = [...pinned, ...dated]

// Nederlandse versies per slug. Zonder vertaling wordt de oorspronkelijke tekst getoond.
const nlTranslations: Record<string, PostTranslation> = {
  'spreiding-in-private-equity': spreidingNl,
  'stijgende-rentes-hoge-waarderingen': rentesWaarderingenNl,
  'private-credit-stress-test': privateCreditStressTestNl,
  'pe-navigating-2026': peNavigating2026Nl,
  'secondary-pe-market-developments': secondaryDevelopmentsNl,
  'pe-one-step-back-two-forward': peOneStepBackNl,
  'specialty-finance-private-credit': specialtyFinanceNl,
  'democratising-private-equity': democratisingPENl,
  'pe-resilient-uncertain-world': peResilientNl,
  'is-small-really-beautiful': isSmallBeautifulNl,
  'warren-buffett-private-markets': warrenBuffettNl,
  'diversificatie-een-alternatief-perspectief': diversificatieNl,
  'de-schaduwbank-van-private-equity': schaduwbankNl,
  'impact-via-private-equity': impactViaPENl,
  'pe-value-creation': peValueCreationNl,
  'persistentie-in-private-equity': persistentieNl,
  'sterren-van-de-markt': sterrenNl,
  'onconventionele-wijsheden-portefeuilleconstructie': onconventioneelNl,
  'venture-capital-realizing-the-unrealized': ventureCapitalNl,
  'calm-seas-dont-make-skilled-sailors': calmSeasNl,
  'smooth-operators-vs-mr-market': smoothOperatorsNl,
  'innovatie-secondary-private-equity-markt': innovatieSecondaryNl,
  'private-equity-outlook-herculean-trials': peOutlookNl,
  'de-prijs-van-onbezorgd-slapen': slapenPrijsNl,
  'tweedehands-private-equity-portefeuille': tweedehandsNl,
  'hedgefondsen-rocksterren-of-vergane-glorie': hedgefondsenNl,
}

export function localizePost(post: Post, lang: string): Post {
  const nl = lang === 'nl' ? nlTranslations[post.slug] : undefined
  return nl ? { ...post, title: nl.title, body: nl.body } : post
}

export function getPost(slug: string): Post | undefined {
  return posts.find(p => p.slug === slug)
}

export const tags = [...new Set(posts.map(p => p.tag))].sort()
