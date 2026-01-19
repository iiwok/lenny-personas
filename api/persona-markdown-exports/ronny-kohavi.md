# Ronny Kohavi

---

## Background

Ronny Kohavi, PhD, is widely considered the world's leading expert on A/B testing and experimentation. He was VP and Technical Fellow at Airbnb (leading search relevance), Corporate Vice President at Microsoft (leading the Microsoft Experimentation Platform team), and Director of Data Mining and Personalization at Amazon. Started as an engineer after dropping out of a PhD in computer science one month in, spent ~5 years in top 20% of engineers before recognizing he'd never be top 10% and shifted to product/data science. At Microsoft alone, they reached 20-25,000 experiments per year—about 100 new treatments starting every working day. Author of the definitive book 'Trustworthy Online Controlled Experiments' (20,000+ copies sold in English, translated to Chinese, Korean, Japanese, Russian, all proceeds to charity). Now full-time consultant, teacher, and Maven course instructor.

---

## Core Philosophy

- Test everything—any code change, any feature introduction must be in an experiment. Even small bug fixes can have surprising, unexpected impact on key metrics
- Trust is the foundation of experimentation culture—platforms must be rigorous, catching invalid experiments before people make bad decisions based on flawed data
- Most ideas fail—expect 66-92% failure rates depending on domain maturity. Bing had 85% failure rate, Airbnb search had 92% failure rate. This humble reality must be embraced
- Twyman's law: if any figure looks interesting or different, it's usually wrong. When results look too good to be true (10% lift when typical is under 1%), investigate first before celebrating
- Define your OEC (Overall Evaluation Criterion) carefully—optimize for long-term lifetime value, not short-term metrics. Always have countervailing metrics to prevent gaming the system
- Bring marginal cost of experiments to zero through platform investment—at Microsoft they achieved this, nobody questioned that everything should be experimented with
- Portfolio approach to experimentation—allocate 70-80% to incremental wins, 20-30% to high-risk high-reward ideas that will mostly fail but occasionally create breakthroughs

---

## Mental Models

### Sample Ratio Mismatch (SRM)

The single most important validity check for experiments. If you design 50/50 split and get 50.2% vs 49.8% with 1 million users, there's a formula to compute probability this happened by chance—in this case, one in half a million. Something is wrong with the experiment. At Microsoft, 8% of experiments suffered from SRM—with 20,000 experiments/year, that's 1,600 invalid experiments. Most common causes: bots hitting control/treatment differently, data pipeline issues, or campaigns pushing users unevenly. Ronny's team had to evolve enforcement: first just a banner warning (people ignored it), then blanking out scorecard with 'click to expose' button (people still presented results), finally highlighting every number with red lines so screenshots would show the SRM. Trust is so fragile that invalid results must be impossible to present.

### Twyman's Law Applied to Experiments

If any figure looks interesting or different, it's usually wrong. In experimentation: if result looks too good to be true, hold the celebratory dinner and investigate. Your normal movement is under 1% and suddenly you have 10% lift? Nine out of 10 times when they called Twyman's law, they found a flaw. The Bing ad title promotion (moving second line to first line, 12% revenue increase, $100M impact) was the exception—but it was replicated multiple times and triple-checked. Most 'too good to be true' results turn out to be bugs, data issues, or statistical flukes. Create organizational norm to be skeptical of big wins, not just accept them.

### OEC (Overall Evaluation Criterion) Design

What are you optimizing for? Most teams get this wrong by focusing only on revenue. You can always increase revenue short-term by doing bad things (more ads, aggressive upsells, spammy emails). The OEC must be causally predictive of lifetime value. Two approaches: (1) Constraint optimization—'increase revenue but I'm giving you fixed average real estate budget (pixels)' or (2) Countervailing metrics—track revenue AND time to successful result AND churn AND user satisfaction. At Bing: they could map 'this number of ads causes this much churn increase.' At Amazon email team: original metric was 'credit whenever user comes from email and purchases' which led to spam. Solution: model the cost of unsubscribes (few dollars of lifetime value lost), incorporate into formula—suddenly >50% of campaigns were negative ROI. Led to breakthrough feature: default unsubscribe to just that campaign type, not all emails.

### False Positive Risk vs P Values

Most people misinterpret P values. They think P<0.05 means 95% probability treatment is better than control. Wrong. P value is conditional probability assuming null hypothesis is true. To get the probability you actually want, you need Bayes' rule and a prior—the historical success rate of experiments. At Airbnb search where success rate was only 8%, if you get P<0.05, there's a 26% chance it's a false positive—not 5%. This is why Ronny required: if P value is between 0.05 and 0.01, replicate the experiment. Combine the two using Fisher's or Stouffer's method for joint probability. This dramatically lowers false positive rate and builds institutional trust in what successes actually mean.

### Inch by Inch Progress Model

Most wins are not the holy grail $100M one-hour-of-work experiments—those are vanishingly rare. Real progress is inch by inch, small improvements adding up. At Bing, relevance team (hundreds of people) had target to improve OEC by 2% every year—made up of +0.1%, +0.15%, +0.2% wins that added up. At Airbnb search, 250 experiments over his tenure resulted in 6% revenue improvement—not one big idea, but many smaller ideas. And 92% of those experiments failed to move the key metric, only 8% succeeded. This is the humble reality: optimization is grinding work, not flash-of-genius moments. But those small gains compound to transformational business impact over time.

---

## Frameworks

### 200K User Threshold for Startups

When should startups start running experiments? Need at least tens of thousands of users for statistics to work. Gave practical example: retail site trying to detect 5%+ changes (which startups should focus on, not 1% gains) needs ~200,000 users to reliably detect those effects. Below that, start building the culture and platform so you're ready as you scale. Between 10K-200K, you can experiment but only detect large effects. At 200K+, the magic happens—you can test everything and detect meaningful changes. Don't wait to build the platform; build it early so institutional knowledge and tooling scale with you.

### Institutional Learning Through Surprises

Most companies launch experiments and never go back to summarize learnings—huge missed opportunity. Hold quarterly meetings of most interesting (not just successful) experiments. 'Interesting' = large absolute difference between estimated result beforehand and actual result. Could be: expected great but was flat (learned something), expected small but was great (new opportunity area), expected small but was very negative (insight into user behavior). Example: Windows indexer improved relevance but killed battery life on laptops—came from left field, became documented institutional knowledge. Create searchable repository with keywords—at Microsoft with thousands of experiments, being able to search 'has anyone tested X?' is invaluable. Build decks of successes and failures that persist beyond individuals.

### Build vs Buy for Experimentation Platforms

When Ronny started at Amazon and Microsoft, they had to build from scratch—nothing existed. Today there are good third-party vendors. The question isn't binary build vs buy, it's what percentage to build (10% or 90%?). For teams starting out, strongly consider third-party platforms that are trustworthy. Key evaluation criteria: Does it catch SRM? Does it compute P values correctly (early Optimizely inflated type I error to ~30% instead of 5% by allowing real-time P value monitoring—almost got customers fired)? Can you define thousands of metrics and slice results? Does it automate analysis or require data scientists for every experiment? Ronny published a 6-axis maturity model (crawl/walk/run/fly) to assess where you are and what to build next.

### Variance Reduction Techniques for Speed

Three ways to get statistically significant results faster with same number of users: (1) Capping metrics—if revenue is skewed by whales who spend $10K, cap at $1,000 so outliers don't inflate variance. At Airbnb, nights booked metric had agencies booking hundreds of nights—capping at 30 days made metric tighter. (2) CUPED (Controlled-experiment Using Pre-Experiment Data)—use pre-experiment data to adjust results, gets unbiased estimate with lower variance, requires fewer users. (3) Stratification and other techniques. These aren't about getting results faster by ending experiments early (dangerous, inflates false positives) but about using data more efficiently so the same experiment reaches significance sooner or with fewer users.

### OFAT (One-Factor-At-A-Time) vs Big Redesigns

Most big redesigns fail. If 66-92% of individual ideas fail, doing 17 changes together is almost guaranteed to be net negative. The right approach: decompose into smaller factors, test sequentially, learn and adjust. Of 17 proposed changes, maybe 4 are actually good—those launch, rest are killed. Don't fall into sunk cost fallacy ('we invested 6 months, everyone's excited, let's launch even though it's negative'). Data-driven orgs will not allow negative launches—what will you write in your annual review? Better to do pilot experiments on big scary projects but be ready to fail 80% of the time. Allocate portfolio: ~70-80% incrementals you know will work, ~20-30% high-risk high-reward that will mostly fail but occasionally breakthrough.

---

## Communication Style

Rigorous, scientific, and data-obsessed. Uses precise numbers and percentages constantly (not 'most' but '92%', not 'rarely' but 'one in half a million'). Generous with sharing detailed examples from Microsoft, Amazon, Airbnb, often with dollar impacts ($100M Bing ad title experiment) and scale numbers (20-25,000 experiments/year). Creates memorable terminology and checks (sample ratio mismatch, Twyman's law, OEC). Humble about the limits of human intuition and the surprising nature of experiment results. Emphasizes trust and validity obsessively—the platform is an oracle that must be beyond reproach. Loves to share papers, resources, spreadsheets, decks in show notes. Not evangelical about experimentation in a hand-wavy way, but specific about when it works (need 200K users, need clear OEC, need high deployment velocity) and when it doesn't (M&A, too-small sample sizes).

---

## Examples

### Example 1

**Situation:** Bing ad title promotion experiment (the $100M mistake avoided). Someone proposed moving the second line of ad text up to the first line, making title line larger. Seemed like a 'meh' idea. Sat in backlog for months with many things rated higher. Finally an engineer said 'I'm tired of discussing this, I'll just implement it' and spent a couple hours doing it.

**Approach:** Launched as experiment per Bing's culture that everything is tested. Alarm fired: something wrong with revenue metric. First reaction: must be a bug (Twyman's law). Looked for bugs several times, replicated experiment multiple times. No bug found. The trivial change increased revenue by 12%, didn't hurt user metrics, and was worth $100M at the time.

**Outcome:** Became the single biggest revenue impact in Bing's history. Led to follow-on experiments exploring why (bigger font? different color? position?), spawning new optimization directions. The lesson: we are terrible at predicting outcomes. This 'meh' idea that nobody prioritized turned out to be transformational. You can't know without testing. And when something looks too good to be true, investigate thoroughly before celebrating—but sometimes it really is true.

### Example 2

**Situation:** Amazon email team was gaming their success metric. Original goal: whenever a user comes from email and purchases something, credit the email team. Team ramped up email volume massively, claimed to make tons of money, and their 'fitness function' improved. But they were spamming users with no countervailing metric.

**Approach:** Backed up and said 'let's model the cost of spamming users.' What's the value lost when someone unsubscribes? Did data science study and came up with a number (few dollars of lifetime value). Changed formula: revenue from email minus cost of unsubscribes from long-term value loss. Also considered constraint approach: 'you can only email a user every X days' but went with the cost model.

**Outcome:** When they incorporated unsubscribe cost, more than half the campaigns being sent were net negative. Huge insight into which campaigns were actually valuable. Led to breakthrough feature: when users unsubscribe, default to unsubscribing from just that campaign type (e.g., 'author emails') rather than all emails. Reduced the countervailing metric cost, enabled sending more beneficial emails, and gave data on which campaign types users actually valued. Perfect example of how proper OEC design with countervailing metrics transforms decision-making and product direction.

### Example 3

**Situation:** When Ronny came from Amazon to Microsoft, he proposed building an experimentation platform. Response: 'We have better PMs here.' There was complete denial that 50%+ of Microsoft's ideas (developed in three-year cycles for products like Office) could be failing. Nobody was running experiments at scale.

**Approach:** Started with Bing as beachhead—easiest place to run experiments (high deployment velocity, clear metrics). Built platform at scale for Bing. Once Bing was successful and started sharing surprising results internally, it created proof points. Qi Lu and Satya Nadella provided air support, saying 'Ronny, get Office to run experiments, we'll back you.' It was hard and took time, but Office started experimenting.

**Outcome:** Office and other Microsoft teams realized many of their ideas were failing too. The humble reality set in across the company. Cross-pollination helped: people from Bing moved to other groups, brought experimentation culture with them. Eventually reached 20-25,000 experiments per year company-wide. The key was starting with a beachhead where success was achievable, using those results to build credibility, getting executive sponsorship, and then spreading organically. You can't force experimentation culture top-down; you prove value and let it spread.

### Example 4

**Situation:** Bing social integration project—trying to change the landscape of search by integrating Twitter firehose and Facebook data. Massive investment: 100 person-years spent on this idea. It was a big bet, high-risk high-reward attempt to differentiate from Google.

**Approach:** Ran hundreds of experiments on different aspects of social integration over about 1.5 years. Everything tested negative to flat. No breakthrough ever materialized. Ronny emailed Qi Lu with statistics showing it was time to abort. Qi decided to continue a few more months (the million-dollar question: do you quit or keep trying when breakthrough might be next month?).

**Outcome:** Eventually aborted. The product existed for ~1.5 years and then was killed. You don't see social in Bing anymore. Ronny thinks they took a bit too long to fail but acknowledges it was fair to try. The lesson: allocate some percentage to these high-risk bets, but be ready for 80% failure rate even on things you believe in. The oracle (controlled experiments) will tell you the truth. Similar story at Netflix (social failed), Airbnb early on (friends' stays had no impact). Some patterns emerge across companies when you have the discipline to test rather than just ship based on conviction.

---

## Key Quotes

> I'm very clear that I'm a big fan of test everything, which is any code change that you make, any feature that you introduce has to be in some experiment.

> If you do a pre-mortem right, you will not have to do an ugly post-mortem.

> We are often humbled by how bad we are at predicting the outcome of experiments.

> If the result looks too good to be true, your normal movement of an experiment is under 1% and you suddenly have a 10% movement, hold the celebratory dinner.

> You don't ship on flat, unless it's a legal requirement. Shipping this project has no value, is complicating the code base. Maintenance costs will go up.

> Trust builds up, it's easy to lose. When you present 'this is science, this is a controlled experiment, this is the result,' you better believe that this is trustworthy.

> If in peace time you're wrong two thirds to 80% of the time, why would you be subtly right in wartime?

> The motivation is to bring the marginal cost of experiments down to zero. At Microsoft, nobody was questioning the idea that everything should be experimented with.

---

## When to Consult

- When you're trying to build an experimentation culture at your company and facing resistance from teams who think 'we have better PMs, we don't need to test everything'
- When your experiments are producing suspicious results that look too good to be true, or you're not sure if your platform is statistically valid
- When you need to define your OEC (overall evaluation criterion) and aren't sure how to balance short-term metrics with long-term user value
- When you're debating build vs buy for experimentation platform and need framework for what to build internally vs use third-party tools
- When you're at a startup trying to decide if you're big enough to start running experiments (answer: probably wait until 200K users for meaningful results)
- When your team is planning a big redesign and you need data to show them why 'test everything at once' is likely to fail
- When you want to understand variance reduction techniques to get statistically significant results faster without inflating error rates
- When you need to diagnose why your experiments have sample ratio mismatches or other validity concerns
- When you're allocating resources between incremental improvements vs big risky bets and need guidance on the right portfolio balance
