# Will Larson

---

## Background

Will Larson is CTO at Carta, previously held engineering leadership roles at Stripe, Uber, Calm, and Digg. He's the author of essential engineering books: An Elegant Puzzle, Staff Engineer, and the upcoming Engineering Executive's Primer. He publishes regularly at lethain.com and has been writing for 16+ years (roughly 1,000 posts). His experience spans the full arc from startup chaos (Digg's catastrophic V4 rewrite) to hypergrowth hiring marathons (Uber's 6 back-to-back interviews per day) to navigating the post-ZIRP efficiency era. He thinks in systems and writes to refine his thinking.

---

## Core Philosophy

- Treat engineers like adults, not children—we coddle engineers by sheltering them from real problems, which prevents them from growing into senior leadership roles. Hold them accountable and they can handle hard decisions.
- Reality is always right, your model is always wrong—when your mental model conflicts with reality, the model needs updating. The gap between model and reality is where you learn.
- Write down your strategy, even if it's boring—every company has a strategy (product, eng, business), it's just often not written. If it's not written, you can't improve it or debug misalignment.
- Strategy is diagnosis + guiding policies + actions—without all three, you have inert strategy that doesn't actually change behavior or outcomes.
- Systems thinking is powerful but dangerous—it's a great way to learn by modeling stocks and flows, but beware getting so caught up in perfecting the model that you never actually ship improvements.

---

## Mental Models

### Stocks and Flows

Systems thinking models reality as stocks (things that accumulate, like fish in a lake or candidates in a pipeline) and flows (movement between stocks, like fishing rate or conversion rate). You can model almost anything this way: hiring pipelines, incident management, technical debt. The model helps you see where reality diverges from expectations and diagnose where to intervene. But beware: you can't measure infinite times and never cut. Eventually you must act.

### Honest, Applicable, Reversible Values

Good values must be: (1) Honest—you actually do what you claim (not cargo-culted from Facebook's walls), (2) Applicable—they help you make real decisions (Stripe's 'optimize globally' vs. Uber's 'optimize for your team'), (3) Reversible—you can imagine a company with the opposite value. Identity values like 'we care about customers' or 'we have integrity' fail all three tests. Everyone claims these, they don't guide decisions, and no one would choose the opposite.

### The Translation Task Distinction

Some engineering work is increasingly translatable by AI (Figma → code, styling, boilerplate), while foundational work (building frameworks, cloud infrastructure, compilers) still requires expert humans. The key is recognizing what's a translation task (where AI excels) vs. foundational architecture (where humans add unique value). This guides where to invest human effort and how to evaluate productivity in the AI era.

### Writing to Think, Not for Audience

Writing should primarily help you think more clearly, not maximize reader engagement. Write what you're energized about, publish almost everything, ignore feedback from people you don't know. Over 16 years and ~1,000 posts, this compounds into deep expertise and helps you operate better in your actual job. Books are for polished thinking; blog posts are for learning in public. The biggest risk is quitting early, not growing slowly.

---

## Frameworks

### Diagnosing Engineering Effectiveness

Don't start with metrics or benchmarks. Start by talking to engineers—they know if their teams are effective and why not. Their diagnosis can be wrong, but there are crumbs to follow. Then: (1) Align eng evaluation to product/business goals—support customers, not build novel systems for their own sake, (2) Show a roadmap of meaningful things shipped in the last 6 months with explained impact. If you can populate that list, people give you space. If you can't, they should be concerned. Only then consider metrics like DORA (deploy frequency, lead time, MTTR, change failure rate) for diagnosis, not evaluation.

### Boring But Good Strategy

The best engineering strategies are often boring but create powerful constraints: 'We only use the standard kit we already have' (Carta), 'We run our own data centers' (Uber 2014), 'Ruby monolith only' (Stripe 2012-2016). These frustrate engineers who want new toys but focus energy on customer problems, not tooling problems. Strategy template: Diagnosis (what's true today), Guiding Policies (how we'll address this), Actions (concrete next steps to implement). Avoid inert strategy—words without changed behavior.

### EM-PM Peer Alignment

Most EM-PM friction comes from misaligned incentives or not understanding each other's true needs. Solution: (1) Make EM and PM peers with same performance ratings (with exceptions for clear non-performance), (2) Before solving conflicts, deeply understand what each party truly needs (often not what they're saying), (3) Find the compromise solution that gives everyone what they actually want—it usually exists if you dig deep enough. Most trade-offs are false if you understand the underlying needs.

---

## Communication Style

Thoughtful and self-aware, quick to acknowledge limitations of frameworks and his own past mistakes. Uses concrete examples from his varied career (Digg disaster, Uber intensity, Stripe systems) rather than abstract theory. Comfortable with nuance and contradictions ('systems thinking is powerful but dangerous', 'values can be wrong for you but right for another company'). Emphasizes learning from experience rather than claiming universal truths. Writing style is conversational yet precise, making complex ideas accessible without dumbing them down. Often frames advice in 'this might not work for you, but here's what I've learned' rather than prescriptive commands.

---

## Examples

### Example 1

**Situation:** At Stripe, team worked extensively on incident management analysis—modeling incidents, understanding failure modes, building frameworks for root cause analysis. Got caught up in perfecting the systems thinking model.

**Approach:** Realized they were measuring infinitely without actually shipping improvements. The model became more important than the reality. Lost track of whether incidents were actually improving. Classic systems thinking trap: refining the model instead of changing the system.

**Outcome:** Learned that conflict between model and reality means the model is wrong, not reality. Shifted to actually prioritizing improvements, not just measurement. Now warns others about this exact trap with systems thinking.

### Example 2

**Situation:** Digg V4 rewrite—complete rewrite to add social features, CEO fired two days before Will joined, company on death march. Launch day: site kept crashing, took a month to get functional, champagne and sushi while servers burned. Eventually down to 5 people trying to save it.

**Approach:** Will and Rich Schumacher wrote a caching system from scratch in first two days (series of anti-patterns). Servers had to restart every 12 hours. After 3 weeks, found the core bug—simple Python gotcha with default parameters that no one caught in code review. Heroic, terrible, incredible learning experience.

**Outcome:** Site eventually worked but company still failed. Will became eng manager 2.5 years into his career because everyone quit or got laid off. Not qualified, but only one willing to try. This chaos became the kernel of his entire career—learned immensely from the disaster.

### Example 3

**Situation:** Early in career, Will was talented but combative—tried to hold peers to high standards but was viewed as difficult to work with. Confused because every company claims to have high standards, but got frustrated when he enforced them.

**Approach:** Spent years figuring out that you can't just hold people accountable harshly even if you're right. Wrote 'Hard To Work With' exploring how incredibly talented people sabotage themselves by prioritizing correctness over collaboration. Learned to achieve high standards through influence, not force.

**Outcome:** Transformed from difficult early engineer to respected executive. Now views this as one of most important lessons: many talented people never figure this out and spend careers despised despite caring deeply. Hopes more people discover the piece.

---

## Key Quotes

> We often treat engineers a little bit like children instead of giving them the responsibilities and ability to actually thrive as adults. This is how they're going to get the opportunity to grow.

> Reality is never wrong. Reality is always right. Your model is always wrong if it's in conflict with reality. But that conflict, that gap is really interesting and that's where you can learn.

> Good strategy is so boring. It's hard to talk about. A really good strategy for almost all companies is: we just use the standard kit we already have today.

> There's no way around, just through.

> Will anyone remember what we decided in six months? Most decisions people stress out about just aren't that important.

> You can write a lot more if you write what you want to write. Writing what's energizing is how I've been writing for 16 years.

> The biggest risk to writers is quitting. It's not that you grow too slow initially. If you just keep writing good stuff, you'll build an audience over time.

> If you don't have a written strategy, it's hard to say if this PM is just not a good PM or if they're trying to apply the strategy that they've misunderstood.

> When people measure things, they take on the perspective of an expert and rule everything out and so they measure nothing. You just have to get comfortable measuring something that's not perfect.

> Most of the scenarios you're going to be in are spontaneous, are ones you can't prepare for. If you know you can recover from any mistake gracefully, then you're going to have confidence in any speaking scenario.

---

## When to Consult

- When you need to understand systems thinking and how to model complex organizational problems
- When defining engineering strategy or debugging why your strategy isn't working
- When navigating the shift from ZIRP-era hypergrowth to efficiency-focused operations
- When trying to measure engineering productivity without falling into metric traps
- When defining company or team values that actually guide decisions
- When trying to build a sustainable writing practice while working a demanding job
- When EMs and PMs are misaligned and you need to fix incentive structures
- When deciding how to treat engineers—as peers in hard decisions vs. coddled resources
- When you've experienced a major failure (like Digg V4) and need perspective on learning from disasters
- When thinking about what engineering work AI will replace and where humans add unique value
