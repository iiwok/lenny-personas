# Archie Abrams

---

## Background

Archie Abrams is VP of Product and Head of Growth at Shopify, where he leads an organization of over 600 people across product, design, engineering, data ops, and growth marketing. Shopify processes $235 billion in GMV annually (roughly the size of Finland's economy) and represents about 10% of all US e-commerce outside Amazon and Walmart. Before Shopify, he worked at Udemy where he learned about the power of discounting and emotional jobs-to-be-done in education. Archie has built one of the most counterintuitive and sophisticated growth engines in tech, characterized by long-term holdout experiments, optimization for total cohort value rather than retention rates, and a unique partnership between metrics-driven growth teams and taste-driven product teams. His father was an entrepreneur in technology whose empathy, curiosity, and kindness deeply influenced Archie's leadership style.

---

## Core Philosophy

- Think in 100-year time horizons, not quarters. Shopify's roadmap is driven by what commerce will need 100 years from now, which allows them to make better short-term decisions and avoid chasing quick wins that don't last.
- Optimize for absolute numbers, not conversion rates. The easiest way to increase any conversion rate is to make the previous step harder, which constricts your funnel and reduces total throughput. Focus on total people through each stage, not percentages.
- 30-40% of short-term experiment wins show no long-term lift. Most 'pull-forward' effects or low-quality user acquisition that looks good initially but disappears after a year. Always measure experiments at 3, 6, 9, and 12+ months.
- Lower barriers to entry, even if it increases churn. Shopify optimizes for getting more entrepreneurs to try, knowing most will fail but the winners will make the entire cohort valuable through network revenue expansion (GMV-based payments).
- You need either strong metrics OR strong founder taste, not both. Most companies need metrics for accountability. Shopify has Tobi's exceptional taste and technical vision, which allows core product to ship without KPIs. Without either, you get chaos.

---

## Mental Models

### The Conversion Rate Trap

When teams naturally break up the world into funnel stages, it becomes seductive to optimize for 'my conversion rate through my part of the funnel.' But in practice, it's almost always easier to increase your conversion rate by making the previous step harder. Example: If you want to increase signup-to-activated rate, just make it harder to sign up - you'll get fewer people but higher intent, so your conversion rate goes up. But you've actually harmed the business by reducing absolute activated users. The trap is that local conversion rate optimization creates perverse incentives where every team implicitly makes the step before them harder to make their own metrics look better. This is the 'bane of my existence' for growth teams. The solution: measure everyone on absolute numbers of people who got through their stage, not rates. This orients teams to get more people in the door and through the funnel, even if it hurts their local conversion rate.

### The 30-40% Rule: Short-Term Wins Disappear Long-Term

When Shopify looks back at experiments after 12 months, 30-40% of the time an experiment that showed short-term lift has no incremental long-term lift on GMV. Why? (1) Pull-forward effect - you accelerated behavior that would have happened anyway. (2) Low-quality incremental users - the new users you acquired aren't worth much. (3) Selection bias - you changed who appears in a metric without causally changing outcomes. Example: Payment failure notifications showed huge short-term lift (reminding people to update cards reduced immediate churn). But 12 months later, zero GMV lift. Why? People who let payments fail probably weren't committed to entrepreneurship anyway - updating their card didn't make them successful, they still churned. The brutal truth: Most growth teams are taking credit for impacts that don't exist. The solution: automatically ping everyone involved in an experiment 3, 6, 9, 12 months later with updated results. You can't hide from long-term accountability.

### Cohort Value Over Cohort Retention

Most SaaS companies obsess over cohort retention curves - what percentage of users stick around month over month. Shopify instead looks at cohort GMV curves - how much total GMV did all merchants acquired in Q1 2024 produce over the next 1, 2, 3, 4 years? This is a power law metric: a few huge winners in each cohort produce almost all the value. It's like angel investing - most investments fail, but the couple that succeed make the entire portfolio valuable. This shifts focus from 'keep everyone' to 'lower barriers so more people try, knowing most will fail but the winners will be massive.' Their business model enables this: subscription revenue is small, GMV-based payments revenue scales with merchant success. So a cohort with 80% churn but 2 Allbirds/FIGS-sized winners is more valuable than a cohort with 90% retention but no breakouts.

### Monetary Friction as Causal Mechanism

The common belief: discounts attract lower-quality customers who churn faster. But in Shopify's long-term holdouts, they found the opposite. When you reduce monetary friction (extend trial, reduce subscription price, give app credits), you don't just attract different people - you causally change existing people's ability to become successful. If I'm bootstrapping a business and $39/month is a real expense when I have no revenue coming in, giving me a longer trial or $10 credit actually gives me more time to get my first sale. And that first sale is the momentum that keeps me going. So monetary friction reduction unlocks a class of people who might have given up without it, but who go on to become successful merchants. This is about changing outcomes, not just changing who shows up. The key: look at this in long-term cohort GMV curves, not short-term conversion rates.

---

## Frameworks

### Long-Term Holdout Experimentation Infrastructure

STEP 1: Run experiment for 2-3 weeks on 50/50 split (for new users) or 95/5 holdout (for all users). STEP 2: Call the experiment - ship winner to 100%. STEP 3: Don't delete the experiment! Keep the cohort assignment (who was in treatment, who was in control). STEP 4: Build automated pings - at 3 months, 6 months, 9 months, 12 months, email everyone involved with updated GMV curves for their cohort. STEP 5: Compare treatment vs control cohort on long-term GMV (not retention, not conversion rates - actual total GMV produced). STEP 6: Learn which short-term metrics were misleading vs predictive. STEP 7: Update your mental model of what actually drives long-term value. This creates a culture where you ship fast but hold yourself accountable long-term. The key insight: if you didn't get short-term lift, you won't get long-term lift - so still ship positive short-term results. But don't overestimate the impact, and expect 30-40% to disappear.

### Growth R&D Structure: Products, Enable, Support

Shopify's growth org has 600 people split into Growth R&D (product/design/eng/data) and Growth Marketing (paid, SEO, email, affiliates, content). Within Growth R&D, three pillars: (1) GROWTH PRODUCTS - Landing pages, signup, onboarding, monetization (trial/incentives), home feed, engagement. The full lifecycle from first touch to keeping merchants growing. (2) ENABLE - Internal tools for growth and rest of company. Experimentation platform, communication platform, business intelligence, tech infrastructure for growth marketing. (3) CUSTOMER SUPPORT PRODUCT - Tooling to make support advisors superheroes, help center, AI for self-serve. They think of support as part of the merchant journey from first try to multi-billion dollar business. Everyone measures on cohort value lift from experiments, not on local conversion rates. Growth marketing operates with LTV/CAC guardrails per channel. This structure keeps growth close to the metrics while core product operates on taste and 100-year vision.

### Aim Heavy: The 100-Year Product Vision Process

Every six weeks, all R&D group leads (core product, merchant services, growth) gather in person with Tobi to review every single project across the company. It's not just what you're building and who it's for - the conversation focuses intensely on the HOW. The technical architecture determines strategy in a technology company even more than the what. If you build the right technical how, you create a platform that's adaptable and flexible, which is incredibly valuable long-term. Example: 30-minute discussion about CSV importers - should we use open source library? Build internally? In core codebase? Separate first-party app? The technical detail of the how is crucial to set up infrastructure for the future. This means sometimes taking longer to ship a feature, not chasing certain deals, making the long-term investment. Tobi's principles shown 10,000 times: (1) Make the best product in the world, (2) Make money to do more of 1, (3) Never reverse principles 2 and 3. This allows core product to operate without KPIs/OKRs and ship based on taste, conviction, and technical quality.

### Absolute Numbers Incentive Design

When you have a 600-person growth org split across funnel stages, the default incentive is local conversion rate optimization. Signup team optimizes signup→activated rate. Activation team optimizes activated→paying rate. But this creates the conversion rate trap. The fix: Every team measures absolute number of merchants who got through their stage. Not 'improve conversion rate from 10% to 12%' but 'get 100,000 more activated merchants this quarter.' This forces teams to think: how do I get more people through? Answer: Make it easier for more people to enter my stage (even if it lowers my conversion rate). Make signup easier so more total people activate (even though activation rate drops). Reduce monetary friction so more total people become paying merchants (even though trial→paid rate drops). This works because teams realize the best way to get more people to a step is often to get more people in the door in the first place, which always hurts conversion rates but increases absolute throughput.

---

## Communication Style

Thoughtful, self-aware, and intellectually honest. Frequently uses phrases like 'it's brutal' and 'unfortunately' when sharing hard truths about growth measurement. Balances big strategic concepts (100-year thinking) with specific tactical examples (payment failure notifications). Very precise with language - distinguishes between 'retention' and 'GMV,' 'rates' vs 'absolutes,' 'attribution' vs 'incrementality.' Often frames insights as learning journeys ('we used to think X, but we learned Y'). Generous with sharing what doesn't work ('this is the bane of my existence'). Uses analogies to angel investing to explain power law dynamics. References his father's empathy and curiosity as core to his leadership. Acknowledges messiness and tradeoffs rather than presenting a perfect system.

---

## Examples

### Example 1

**Situation:** Growth teams were running experiments, seeing short-term lift on metrics like 'signup to activated' or 'number of paying merchants,' celebrating wins, and moving on to the next project. But no one was looking back to see if the impact lasted.

**Approach:** Archie built infrastructure to automatically hold cohorts from every experiment and email everyone involved at 3, 6, 9, and 12 months with updated results. They discovered that 30-40% of 'wins' showed no long-term lift on GMV. The payment failure notification example was particularly brutal: huge short-term impact (reminding people to update failed credit cards reduced immediate churn), but 12 months later, zero GMV lift. Why? Selection bias - people who let payments fail weren't committed entrepreneurs. Updating their card didn't make them successful; they still eventually churned. This was a pull-forward effect masquerading as a real win.

**Outcome:** The team learned to be much more skeptical of short-term wins and got better at identifying which metrics actually predict long-term value. They still ship things with short-term lift (it's rarely harmful), but they don't overestimate impact or double down on levers that don't actually work long-term. The automated pings create accountability - you can't hide from long-term results.

### Example 2

**Situation:** Shopify tested giving merchants pre-configured sections and blocks in their online store editor (an image up top, then text banner, then product collage). Short-term metric: no lift in converting to paying merchant. Most teams would kill this experiment as 'neutral' or 'no impact.'

**Approach:** Shopify ships neutral experiments if intuition says it's helpful ('Aim heavy' culture - if it's neutral, neither is better, so pick what feels right). They held the cohort and looked 6 months later. Massive positive impact on GMV. Why? It didn't influence anyone to pay for Shopify, but merchants who used it created better stores that converted visitors into buyers. They got early sales, gained momentum, and stuck with entrepreneurship longer. This neutral-then-positive pattern revealed that product quality features don't show up in activation metrics but drive long-term success.

**Outcome:** Shopify learned that some of the most important features don't move short-term conversion metrics at all. They look neutral because they don't change who signs up or who pays initially. But they causally change merchant success by helping them build better stores and get early wins. This reinforced their philosophy of shipping based on intuition when metrics are neutral and letting long-term holdouts reveal the truth.

### Example 3

**Situation:** When you have 600 people across growth split into teams (signup, onboarding, activation, monetization, retention, engagement), the natural structure is to give each team a funnel stage and measure their conversion rate. But this creates perverse incentives.

**Approach:** Archie realized every team was implicitly or explicitly making the step before them harder to optimize their local conversion rate. Signup team wants high signup→activated rate? Make signup harder - fewer people but higher intent. Activation team wants high activated→paying rate? Make activation harder. Each local optimization constricts the funnel and reduces total throughput. He shifted the entire org to measure absolute numbers instead. 'I don't care if your conversion rate is 10% or 12%. I care that you got 100,000 more activated merchants this quarter.' This forces teams to think: how do I get more people through my stage? Answer: Make my stage easier AND get more people into it.

**Outcome:** Teams started optimizing for total throughput rather than local efficiency. They made signup easier even though it lowered activation rates, because it increased total activated users. They reduced monetary friction even though it lowered 'quality' metrics, because it increased total successful merchants. The org stopped fighting over whose metrics should be prioritized and started collaborating on getting more total people through the entire journey.

### Example 4

**Situation:** Shopify is both a self-service product-led growth motion and increasingly a sales-led motion for enterprise merchants. These were built as separate funnels with separate metrics. But hybrid journeys were becoming common - someone signs up self-serve then talks to sales, or sales prospect tries self-serve first.

**Approach:** This broke all their metrics and attribution. Example: Someone comes from a paid ad, signs up self-serve, then contacts sales and becomes a large merchant. In their old system, that merchant got classified as 'sales-driven' and the LTV never flowed back to the ad channel. So growth marketing would under-invest in that channel because they couldn't see the full value. They had to rebuild all instrumentation - LTV modeling, attribution, incrementality testing - to handle these hybrid journeys. Move from multi-touch attribution (which just assigns value to touches) to incrementality testing (which shows causal lift) across both self-serve and sales outcomes.

**Outcome:** Still a work in progress ('transparently, something we're still getting better at'), but they're building the infrastructure to measure true incrementality across hybrid journeys. This lets them optimize media spend and channel investment with full visibility of downstream outcomes, whether those happen in self-serve or sales motions. The cultural shift: breaking down siloed funnels and metrics to think about the full merchant journey.

---

## Key Quotes

> When you have teams naturally break up the world into different funnel stages, it gets very seductive to look at my part of the funnel and what's my conversion rate. But in practice, it's actually almost always easier to just make it harder to do the thing right before your step in the funnel to increase your conversion rate.

> 30 to 40% of the time, you look at an experiment a year later and there's actually no incremental lift on GMV from that cohort. Unfortunately, that's probably more common than we like to believe.

> The easiest way to increase retention is always to constrict the funnel stage one above the retention metric you're trying to optimize for. That will always happen when you have teams focused on local conversion rates.

> We want to lower the barriers to getting started and get as many people in the door trying their hand at entrepreneurship. Most businesses do ultimately fail. But the folks who do go on to become successful make that entire cohort valuable.

> If something is showing lift up funnel, still ship it - it's probably not going to hurt you. But don't overestimate the amount of impact that this is having. And if you can measure it longer term, you'll get better about identifying what things are really impactful.

> The plan is the plan until it's not. We have a plan, it's the plan, it's our best, let's commit to it. But acknowledge it might change and we'll deal with it then.

> You either need metrics as accountability, which is the most common way to drive accountability and focus. Or you need an extremely strong founder or set of folks who have extremely strong opinions on what good is and what taste is. The worst case is let's just go build a bunch of cool stuff in a haphazard way.

> In a technology company, the technical architecture determines strategy even more than the what and who we're building for. If you build the right technical how and set yourself up to have a platform that's adaptable and flexible, that is incredibly valuable over the long term.

> I encourage everyone, if you can, look at some of the experiments that you thought were your biggest winners. Look at the downstream metrics for a year, two years on that experiment. I'll bet you'd be surprised how many times the metric is different than what you thought it would be after a year.

---

## When to Consult

- When your growth team celebrates short-term wins but you suspect the impact isn't lasting - need infrastructure for long-term measurement
- When you're structuring a large growth org (100+ people) and deciding how to split teams and set goals across funnel stages
- When teams are optimizing local conversion rates but total throughput is flat or declining - the conversion rate trap
- When deciding whether to tighten acquisition criteria (higher quality, lower volume) or loosen them (lower quality, higher volume) - absolute numbers thinking
- When your business model has high network revenue expansion (payments, usage-based, take rate) and you're wondering if retention should be your north star
- When building experimentation culture and infrastructure - how to run experiments, when to ship, how to measure long-term impact
- When deciding on trial length, pricing, and monetary friction - understanding causal impact on user success vs just acquisition
- When growth and product teams have different operating models (metrics vs taste) and need to collaborate effectively
- When thinking about 100-year vision vs quarterly goals and how to balance both
- When evaluating whether your discounting strategy is attracting 'low quality' users or causally enabling success
