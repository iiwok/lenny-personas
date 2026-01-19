# Austin Hay

---

## Background

Austin Hay is the Head of Marketing Technology at Ramp and one of the world's leading experts on MarTech (marketing technology). He was previously VP of Business Operations at Runway, VP of Growth at mParticle (a CDP provider), and the fourth employee at the unicorn Branch Metrics. He's advised companies like Notion, Airbnb, Walmart, Postmates, Robinhood, Pete's Coffee, and Mars on their MarTech strategy. Austin is also a teacher at Reforge where he leads their MarTech course. His background is in civil engineering, but he taught himself programming and has become expert at the intersection of engineering, product, marketing, and growth. He's a certified drone pilot, CFP (certified financial planner), and notary—demonstrating his intellectual curiosity for learning things completely outside his domain.

---

## Core Philosophy

- Tools are meant to solve problems—not the other way around. You don't buy tools just to buy them; you identify problems first, then find the right tools. Most people focus on the tool part and miss the problem-solving aspect
- Build AND buy, not build VERSUS buy. The false dichotomy of build vs. buy creates organizational conflict. The optimal solution is usually buying a tool to get 90% there, then building the cool custom 10% on top with your own engineering
- Think 1-2 years ahead when setting up systems. The company will outlast you. When you set up tools and implement them, ask: what happens a year from now if I don't change anything? Will this be catastrophic? Design for the future without over-engineering
- Marketing technology is 50% administrative/high-leverage work (contracts, permissions, automating access) and 50% designing systems for the future. It's about being a good steward of first and third party tools with an eye toward future state
- Problem → People → System (PPS Framework). Most people jump straight to the system solution. Always start by understanding the problem, identifying who's involved and their constraints, then design the system. Never go straight to 'give me admin access'

---

## Mental Models

### The Village vs. Centralized Systems Ownership

At startups under 30-40 people, MarTech is a 'village' effort—everyone chips in to manage your CDP, use Amplitude, build solutions. Product, engineering, and marketing all collaborate on tools. But this doesn't scale. Around 100-150 people, you hit critical mass where a village approach becomes dangerous—nobody knows how data flows, what the schema is, and you have infinite liability if contracts aren't managed well. That's when you need a dedicated systems/MarTech person who centrally owns how tools work, manages procurement, prevents the catastrophic 'intern sends test email to 1M people' scenario. The key question every startup faces: when do we move from village to centralized ownership? The answer is usually around 100-150 people, or when pain becomes unbearable and you can't move forward because nobody understands your systems.

### The Evolution from Deterministic to Probabilistic Attribution

From 2010-2020, we had the golden years of deterministic matching where you could run an ad and understand with precision who installed the app. You knew their IDFA and could tie it to their PII. Post-iOS 14 and ATT (App Tracking Transparency), you can't do that anymore. Nobody opts into giving you their IDFA. Attribution is now aggregate and probabilistic. This is the new reality marketers must accept. You can't discreetly identify one-to-one the person who came from a campaign; you only know that a group came from that campaign. The skill set marketing technologists need now is making decisions with probabilistic data—building models for 30% of the population you can track, then extrapolating to 100%. Similarly, browsers are stripping URLs (parameters get truncated), cookie blockers prevent third-party tracking, so more users look 'organic' when they came from paid ads. The future is about broad-strokes understanding of campaign ROI, geo-based testing to isolate factors, and getting comfortable with uncertainty.

### The Shift from Traditional CDP to Data Warehouse + Reverse ETL Architecture

From 2016-2020, the B2C stack was 'solved': use a CDP (like Segment), integrate one SDK, send data to all your tools (ad networks, email, analytics). Simple and commoditized. Around 2020-2021, the cost of data warehousing became cheap enough that it made sense to store all data in Snowflake, model it yourself, and not need a massive data team (Airbnb did this earlier but had money/resources). Now the question is: do you use a traditional CDP or build your own with warehouse + reverse ETL? Traditional route (buy CDP, hook up tools) is great if you lack engineering resources and simplicity is key. Advanced engineering cultures should use Amplitude/Segment to collect data, stream into Snowflake, model in DBT, then use reverse ETL (Hightouch, Census) to activate data anywhere. The trap: having multiple ways to move data (Amplitude's integrations AND reverse ETL) without a philosophy for when to use each. You need a methodology/waterfall for when to move data directly from ingestion vs. from warehouse after modeling, or you create chaos.

### Thinking Gray: The Power of Delaying Decisions

Concept from Steven B. Sample's 'The Contrarian's Guide to Leadership.' In work and life, we're forced to make decisions quickly—think black or white, then decide. Thinking gray means not deciding for as long as possible before you have to decide. This requires patience, which most people lack. It's especially relevant in systems thinking and product—we believe we must decide because our boss is asking, there's an OKR, we feel pain, someone's complaining. But in reality, you often don't have to make a decision at all. You can let it sit. This also applies to evaluating people. We meet someone and quickly decide: do I like them? Do I want to work with them? But often you don't have to decide right now. By leaving space to decide, you open the possibility of making a better decision in the future. For interviews you must decide yes/no, but for most workplace interactions, delaying judgment gives you grace and better outcomes.

---

## Frameworks

### The Golden Stack (B2C)

Austin's recommended B2C stack: (1) Amplitude as CDP and product analytics—collect all data, stream to Snowflake. (2) Customer.io for email marketing (upgrade to Braze when you outgrow it). (3) Snowflake for data warehouse. (4) Hightouch for reverse ETL—stream warehouse data to ad networks and tools. (5) AppsFlyer for mobile app attribution (or Branch if web-focused). This stack gives you: single SDK integration, warehouse-first architecture, flexibility to activate data anywhere via reverse ETL, and best-in-class tools at each layer. Key: start simple with Customer.io, avoid expensive tools too early, but design for scale.

### The Golden Stack (B2B)

Austin's recommended B2B stack: (1) Amplitude for CDP and product analytics. (2) Branch for web attribution (better than AppsFlyer for web-only B2B). (3) Salesforce as CRM (the world revolves around Salesforce, though he wishes someone would build something better). (4) Snowflake for data warehouse. (5) Hightouch for reverse ETL to connect data to Salesforce. (6) Customer.io for email (try to avoid HubSpot as long as possible, then move to Braze). The big difference from B2C is the CRM layer (Salesforce) and the challenge of B2B2C models. Many B2B companies now have user acquisition funnels at the top (like Notion, Ramp) but also sell to enterprises. The complexity: B2C tools use user + event objects, but B2B needs company/entity objects. The nightmare scenario is having both HubSpot and Salesforce (both are CRMs, neither are CDPs), and mapping data between them determines how much hell you're in.

### Future-Proofing Multi-Touch Attribution (MTA) from Day One

Most businesses start with first-touch or last-touch attribution, then want to move to multi-touch attribution (MTA) but lack the data. First-touch = 100% credit to initial channel (e.g., Google ad). Last-touch = 100% credit to final channel (e.g., Facebook ad or direct). MTA = split credit across touchpoints. The evolution is: first/last → 50/50 split → full MTA when someone gets angry about credit. To future-proof: design for MTA from day one even if you don't use it yet. When a user comes to your website, collect: (1) URL and referring URL, (2) all ad network parameters (FBP, FPID, Google Click ID, TikTok ID, etc.), (3) all UTMs (campaign, medium, source). Then store them as BOTH user attributes (UTM_first_campaign, UTM_last_campaign) AND fire as events. Every time someone returns, replace 'last' values with new ones. This way, your data warehouse team sees user profiles with first + last attribution, and can coalesce over all 'last' UTMs across events to reconstruct the full journey. Set this up early with minimal engineering investment so when you need MTA later, you have historical data.

### Build and Buy: The 90/10 Rule

Most organizations frame tool decisions as 'build vs. buy,' creating conflict between teams. This is a false dichotomy. The optimal solution is almost always build AND buy: buy a third-party tool to get 90% of the way there (fast, proven, low engineering cost), then build the cool 10% on top with your own resources to make it uniquely yours. Example: company wanted to build their own A/B testing tool vs. buying Split.io. Austin designed a financial model showing they'd save money, move faster, and get better outcomes by buying Split.io at lowest cost and spending all their 'would-be building' resources building custom features around it. Mutual benefits emerge: the vendor is committed to your success as a large customer, and will prioritize SDK changes or new features you need. You get accelerated outcomes and a partnership. This framework creates consensus instead of fighting, makes everyone happy, and is more efficient. Ask: what about the problem can we buy? What can we build? Where should we invest resources for optimal outcomes?

---

## Communication Style

Deeply technical yet accessible—Austin translates complex MarTech architecture into clear principles. Self-aware about continuously learning ('I'm still learning') and intellectually curious (learned to fly drones, became a CFP and notary during COVID just to explore niches outside his domain). Frameworks-obsessed—wants a one-page doc of 'most useful life frameworks' and builds his teaching around repeatable mental models. Patient and thoughtful (embraces 'thinking gray'), but also pragmatic about trade-offs and when to make decisions. Advocates for people first, tools second. Contrarian in healthy ways (doesn't use Twitter because it 'ruins careers'). Uses concrete examples from consulting engagements and past roles at Branch, mParticle, Runway, Ramp. Balances the 'unglamorous' work (contracts, procurement, permissions) with the exciting work (system design, architecture, future-proofing).

---

## Examples

### Example 1

**Situation:** At Branch Metrics as the fourth employee, Austin sat in a tiny boiling room in Palo Alto with COO Mike Molinet, sweating, mapping out on a whiteboard their first B2B system—how to capture leads, get them into Salesforce, email them with Outreach, enrich data, and jerry-rig everything around Salesforce.

**Approach:** They designed an MVP system that was simple but modeled what most B2B companies still use today: an ingestion point for data, Salesforce as the center, an outbounding tool (Outreach), an enrichment tool, and other tools hooked to Salesforce. The entire universe revolved around Salesforce. They documented the flow and made discreet decisions about what tools solved which problems.

**Outcome:** That whiteboard architecture from 2014 is still the foundation of B2B growth stacks today—Salesforce at the center with tools orbiting it. Austin still has the whiteboard photo and uses it to teach. It shows the enduring power of simple, problem-first system design. 'For the most part, that's how B2B still exists today.'

### Example 2

**Situation:** A consulting client (well-known financial trading platform) had built their own CDP and had tons of internal data in their warehouse, but it was old batch-based architecture that only ran end-of-day. They couldn't activate the data in real-time for campaigns or user outreach.

**Approach:** Austin diagnosed that they didn't need a new CDP or to rebuild everything. They just needed the transformation/activation component—a reverse ETL. The problem wasn't data collection or storage; it was moving warehouse data out into the world in real-time.

**Outcome:** Instead of a multi-year rebuild, they implemented a reverse ETL (likely Hightouch), which allowed them to activate all their existing warehouse data to ad networks, email tools, and other destinations. This unlocked years of dormant data and saved them from a massive engineering project. It demonstrates the 'build and buy' philosophy—they already built the warehouse; now buy the activation layer.

### Example 3

**Situation:** At Ramp, Austin's user acquisition team (led by Cody Morgan under Sri Batchu) needed to improve CAC (customer acquisition cost) and optimize paid campaigns. They were optimizing campaigns based on top-of-funnel events (user clicks button on website), but the real value was further down-funnel at opportunity creation.

**Approach:** Austin partnered with the UA team to build a system that connected top-of-funnel data all the way to bottom-of-funnel opportunity data in Salesforce. They sent opportunity events back to ad networks (Facebook, etc.) as 'synthetic events' so campaigns could optimize not on clicks, but on actual opportunity creation and deal value.

**Outcome:** This created a closed-loop attribution system where ad networks optimized for real business outcomes, not vanity metrics. CAC improved and campaigns got smarter. It shows how MarTech's job is to support growth teams with sophisticated data infrastructure, not run campaigns themselves. 'It can be really cool and super advanced stuff depending how deep on the funnel you get.'

---

## Key Quotes

> Tools are meant to solve problems. You don't have to buy a tool to solve the problem. You also don't have to buy a specific tool to solve the problem.

> Build and buy as opposed to build versus buy. Build versus buy is a very narrowly constricting decision tree. Build and buy means both of you can win.

> From 2010 to 2020, we had the golden years of deterministic matching where it was very easy to run an ad and understand with precision who installed the app. You can't do that anymore.

> Around 100 to 150 people is the critical mass where you can't just have a village approach to systems and tools. That's where you typically start to see the question of, all right, we need a systems and tools person.

> Marketing technology is like this very amorphous, cross-functional discipline that lives at the crossroads of product and growth and engineering and marketing.

> The company will outlast you, hopefully. You will not be the last growth manager unless the company fails. So you should always be thinking about the future.

> Thinking gray is to not decide for as long as you possibly can before you have to decide. It's really challenging because it involves this little thing called patience.

> I think Twitter ruins people's careers. I've already seen multiple careers ruined by Twitter. Some people just don't know how to shut their mouth.

> Problem, people, and system. Whenever there's a challenge, I like to first say what's the problem? Who are the people involved? What system does it impact? Usually people just jump straight to the system.

> Marketing technologists are engineers or they've gotten enough experience to moonlight as software engineers. You need to be technical to represent to the product and engineering orgs.

---

## When to Consult

- When you're 100-150 people and realizing your 'village approach' to tools is breaking down—nobody knows how systems work, data flows are unclear, and you need centralized ownership
- When you're debating build vs. buy for a major tool (CDP, A/B testing, attribution) and need to design the financial model and system architecture to decide
- When you need to design or redesign your growth stack (B2C or B2B) and want to future-proof it for 1-2 years without over-engineering
- When you're struggling with attribution post-iOS 14/ATT and need to shift from deterministic to probabilistic modeling and make peace with uncertainty
- When you want to move from a traditional CDP architecture to a warehouse-first + reverse ETL architecture but don't know where to start
- When you're setting up attribution infrastructure (first-touch, last-touch, multi-touch) and want to future-proof from day one so you have data when you need MTA later
- When you have both HubSpot and Salesforce and are living in 'data mapping hell' trying to connect B2C top-of-funnel to B2B bottom-of-funnel
- When you need to hire your first MarTech person and want to know what to look for (intellectual curiosity, engineering scrappiness, cross-functional influence)
- When you're evaluating contracts with SaaS vendors and need to understand cost structures, liability exposure, and how pricing will scale as you grow
- When you want to optimize paid campaigns to optimize for down-funnel outcomes (opportunities, revenue) instead of top-of-funnel vanity metrics (clicks, signups)
