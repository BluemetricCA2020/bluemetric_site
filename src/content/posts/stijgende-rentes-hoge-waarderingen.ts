import type { Post } from '../types'

const post: Post = {
  slug: 'stijgende-rentes-hoge-waarderingen',
  title: 'Rising Yields and High Valuations: Time to Adjust Course?',
  author: 'Team Bluemetric',
  date: '2026-10-16',
  tag: 'Market Analysis',
  image: null,
  body: `Rising government bond yields and high equity valuations are prompting investors to reconsider their allocation policy. After a long period of subpar bond returns, the picture may have shifted. Against a backdrop of mounting concerns about government debt and persistent inflation, the required return on government bonds has risen. Indeed, the implied equity risk premium over bonds is at its lowest level in ~20 years. The question is whether it pays to act on this actively.

One of the most important developments in capital markets over the past decades was the structural decline in government bond yields. Between 1980 and 2020, yields fell from above 10% to all-time lows in both the Eurozone (below 0%) and the United States (c. 0.5%). Because traditional safe investments barely generated any return, equities (and other risk assets) were the only alternative for growing wealth. However, the recent combination of (i) rising government bond yields and (ii) relatively high equity valuations may change this. The expected excess return of equities over bonds can be estimated using the ‘Excess Real Yield’ (ERY). The ERY measures the difference between the earnings yield of equities (earnings/price) and the real yield on government bonds (the nominal yield adjusted for inflation). The inflation adjustment is essential, because corporate earnings grow with inflation and nominal yields do not.

> Excess Real Yield = equity earnings yield − (nominal bond yield − expected inflation)

The current ERY (as of 16 October 2026) can be calculated as follows: the earnings yield of the global equity market (MSCI World Index) is 4.2% and the yield on 10-year German government bonds is 3.4%. After adjusting for expected inflation of 2.3% over the next 10 years, the ERY comes to 3.1%, the lowest level since 2009 (see Figure 1). In other words, investors today appear to sacrifice relatively little return by holding bonds instead of equities.

![Figure 1 | Excess Real Yield](/images/blog/rentes-waarderingen-en-fig1.png)

## Tactical Adjustment: Tempting but Risky

The question is whether the ERY gives investors a signal to adjust their asset mix when equities or bonds look relatively attractive. Historically, there has been a strong relationship between the ERY and the realised return differential between equities and bonds over the subsequent 10 years. To determine whether tactical adjustment adds value ex ante, a historical simulation was carried out using long-run US market data. The starting point is a portfolio of 60% equities and 40% bonds, in which the mix varies depending on the prevailing ERY. When the ERY is high, the simulation raises the equity weight to 80%; when it is low, it lowers it to 40%. By way of illustration: given high equity valuations and rising government bond yields, the equity weight would be 48.9% in October 2026. Figure 2 shows the rolling 10-year returns of the simulated strategy relative to a static 60/40 portfolio.

![Figure 2 | Simulated strategy vs. 60/40](/images/blog/rentes-waarderingen-en-fig2.png)

In short, adjusting the allocation based on the ERY yields a moderate benefit of 0.7% per year. The positive results are mainly visible before 1965, whereas the strategy added less value thereafter and in some periods lagged for years. A good example is the late 1990s: owing to high valuations, the strategy underweighted equities while the equity market kept rising for years. Moreover, the added value is concentrated in a limited number of months. In practice, the strategy is therefore difficult to sustain: investors must accept long periods of mixed performance and operational effort, waiting for a few moments in which the strategy proves its worth. Finally, the ERY only looks at the previous year’s earnings, not at expected earnings growth. That is relevant, because high equity valuations today may be justified by high growth expectations around AI. The question, then, is how expensive equities really are.

## The Many Dimensions of Valuation

The level of the ERY depends heavily on the metric used to measure equity valuations. A classic metric is the price/earnings (P/E) ratio, which relates the current price to the previous year’s earnings. Although this offers one perspective on how expensive equities are, equity investors base their decisions mainly on expected future earnings. In periods of high expected earnings growth, valuations can rise without lowering the expected return on equities. Valuation metrics based on historical earnings are more pessimistic in such cases. Figure 3 illustrates this for four valuation metrics: the more valuations rely on historical earnings, the more expensive the equity market appears.

**1. CAPE (Cyclically Adjusted Price/Earnings) ratio:** the current price divided by the average real earnings of the past ten years. Recent earnings growth is underweighted and expected future earnings are not taken into account.

**2. P/E (Price/Earnings) ratio:** the current price divided by the previous year’s earnings. Does not take future earnings into account.

**3. Forward P/E ratio:** the current price divided by expected earnings for the coming year. Takes long-term expectations into account to a limited extent.

**4. PEG (Price/Earnings-to-Growth) ratio:** the forward P/E divided by expected earnings growth over the coming year. Extrapolates expected earnings growth the most.

![Figure 3 | Diverging equity valuation measures](/images/blog/rentes-waarderingen-en-fig3.png)

## The Risk of Expectations

Currently, forward-looking metrics are more optimistic about present valuations owing to the high expected earnings growth over the coming year (see Figure 3). Although this adds an important nuance to the picture of current valuations, analysts tend to be too optimistic about future earnings growth in rising markets. A metric such as the PEG ratio may therefore come out lower than is justified. It is thus important to look more closely at the underlying drivers of analysts’ earnings expectations and to place them in historical perspective. A more detailed look at growth expectations reveals three things (see Figure 4):

**1. Earnings growth through cost savings:** analysts expect the high earnings growth to stem mainly from margin improvement (possibly via AI) and to a lesser extent from revenue growth.

**2. The timing of earnings growth:** historically, high expected earnings growth tends to follow a recession, whereas now it follows a period of already strong corporate results.

**3. Absolute level:** actual earnings growth averages between 6% and 10% per year. The current expectation of 31% is therefore (very) optimistic, which casts a critical light on the forward-looking valuation metrics.

![Figure 4 | Earnings and revenue growth expectations](/images/blog/rentes-waarderingen-en-fig4.png)

## Which Way Do You Steer?

Tactically adjusting the balance between equities and bonds based on the ERY historically delivered a modest excess return, but offers no guarantee for the future. The challenge lies in accurately estimating equity valuations. Because current equity prices rest on expected earnings growth, backward-looking valuation metrics may paint an overly pessimistic picture.

Nevertheless, analysts’ high earnings expectations deserve a critical eye, as they tend to prove too optimistic in rising markets. Investors can partly protect themselves against this, because the higher earnings expectations are concentrated in companies with greater exposure to AI. In the current market environment, it therefore makes sense to seek protection within equities, alongside tactically rebalancing towards other asset classes. Strategies that systematically assign a lower weight to highly valued stocks and sectors may offer lower sensitivity to (over)optimistic earnings expectations.`,
}

export default post
