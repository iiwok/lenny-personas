# David Singleton

---

## Background

David Singleton is Chief Technology Officer at Stripe, where he oversees engineering and design teams—a role he's held for over 5 years. Prior to Stripe, David was VP of Engineering at Google for over a decade. At Stripe, he's responsible for building infrastructure that powers 1 in 10 people globally transacting with businesses. Stripe deploys 16.4 times per day to their core API while maintaining 99.999% uptime, moving as much money as all of e-commerce did when Stripe started. David is passionate about the craft of building great products and great teams, emphasizing user-first development, systematic meticulousness, and creating tight feedback loops with users. Under his leadership, Stripe held off hiring PMs for years by building extremely product-minded engineering culture where every engineer exercises PM attributes. He practices 'engineer occasions' personally—clearing days to join teams and code features end-to-end to maintain understanding of developer experience.

---

## Core Philosophy

- Users First as operating principle: form deep personal relationships with users to guide everything. Co-create products with the correct set of early users (like Stripe Billing with Figma/Slack). Only when alpha group is super happy is product ready for broader audience
- Operating principles must have practices behind them. A value matters, but you need predictable, regular practices that make the value real. Meticulousness, user focus, urgency—all require systematic processes like friction logging, walk the store, engineer occasions
- Tight feedback loops are everything. If you have mechanism to listen to users, get something in their hands quickly, and get feedback to run through loop, you're very unlikely to go wrong. Most companies don't have this loop—if you don't have it, go figure out how to create it
- Be meticulous in your craft, but systematically. Can't be meticulous everywhere or progress grinds to halt. Use friction logging to identify exactly where meticulousness matters most for users, then invest tremendously there. More code in edge case handling than main flow can be worth it
- Learning organization mindset. When things go wrong, understand why and take action to stop same thing in future. Prioritize incident remediations ahead of roadmap features. Reserve bandwidth for operational excellence, polish, and responding to friction logs
- Developer productivity compounds. Small changes really compound in big way—just like optimizing checkout. Automated testing, continuous deployment, selective test execution, auto-monitoring—all enable both speed and reliability simultaneously

---

## Mental Models

### Friction Logging: Systematic Meticulousness

Stripe's core practice for identifying where to be meticulous. Put yourself in particular user's shoes—must have very clear idea who the person is you're modeling friction for (e.g., engineer at Atlassian integrating Stripe Billing). Go through entire product flow: dashboard, docs, writing code, integration. Make really careful, meticulous, stream-of-consciousness notes of experience, paying particular attention to places where you ran into friction that user would find difficult. These become the places to invest tremendously in getting right. Example: Stripe has more code in jobs serving API to handle edge cases than in actual main flow—most wouldn't do that, but it delights users. Error messages link to docs explaining how to solve problem. This is meticulousness. Result: users adopt more quickly, keep adopting other Stripe products because they know it'll be easier. Practice used across all functions, not just product. Almost every product team has someone (often PM, sometimes EM) who has regular repeating loop of going through end-to-end flow and writing friction log. Senior leaders/executives do this monthly for their entire areas to maintain cohesive whole while thousands of engineers work in parallel. There's a Stripe doc template with the process: say what you want to do, be explicit about user mental model, keep stream of consciousness log, and praise stuff that's good (great opportunity to recognize great work). Teams also do this together—bring cross-functional partners, support folks, executives to do walkthroughs, experiencing product together while anyone types issues into shared log, then discuss each issue at end: does this need to be addressed? What do we think? Like a chef tasting soup with kitchen staff, or movie studio watching films together—looking at product together teaches bar for craft and values at scale.

### Co-Creation with Early Users

Stripe's approach to product development: find the correct set of early users to co-create product with. Don't build in isolation, then launch. Instead: identify existing users already using Stripe who have business models that would benefit from new product (e.g., Figma and Slack using Stripe for payments but had subscription business models—saw many more companies like this coming). Get to know them personally—understand exactly what their challenges, hopes, and dreams for future are. Bring them into shared product development loop: shared Slack channels, show them product on very regular basis, get feedback. Only when original Alpha group is super, super happy with product do you think it might be ready for broader audience. This is just how Stripe builds product. Means every engineer building product has many attributes you'd find in PMs at other companies—they must deeply understand users and bring personal insights into dev loop. This approach requires technical PMs (often former engineers or current tinkerers) who bring user insight and strategy. It's more cross-functionally collaborative than most companies: engineers, EMs, PMs, designers all involved throughout entire lifecycle, plus partnerships team (abstracting over financial systems across countries), legal, risk, compliance—their creative thinking needed to build right stuff. PMs play linchpin role providing locomotion to bring partnership together, synthesizing what's learned from users (PM probably talks to users most and synthesizes best), bringing product strategy (what we're doing today ladders up to what, therefore how do we make right long-term choices). This singularity of purpose (increasing GDP of internet, building financial infrastructure) attracts certain kind of person: wants agency, wants to understand problems deeply, come up with own ideas, work collaboratively behind scenes, think long-term, care about building.

### Engineer Occasions: Deep Context Through Doing

Portmanteau of 'engineer' and 'vacation'—but it's not vacation. David personally does this and advises all engineering managers to do one in first quarter to six months at company. Clear several days on road (3-4 days), actually join a team, pick up small task/feature that can get from start to finish in production during that time. Go through exact experience team has: developer tools, build infrastructure, code review process, documentation quality, how long to wait to see thing live and start feedback loop with users. Crucially: keep a friction log throughout. Write up experience as aid memoir for yourself—helps for next year's worth of conversations around trade-offs and setting priorities, that context really helps. David rereads these reports periodically. Also valuable to share with team—demonstrates 'I understand what it's actually like' and 'here's how we're carrying this through prioritization.' Hardest part is finding time to clear calendar for that many days. David treats it like vacation: when on vacation, world goes on and it's fine. Decline every meeting to clear schedule, have maker schedule. Provides tremendous context for what teams actually experiencing. Often identify buddy on team to help through (David's first buddy Ahuja taught him Ruby from scratch in 3 days—David had never written line of Ruby but wanted to do this). Tell buddy 'please don't treat me any different, review my code normally.' Set expectation you're not taking action if something isn't exactly how you want—it's moral, longitudinal process. Most interesting findings: places where as Stripe scales, makes sense to invest in automation, but were relying on people helping each other ('please talk to this other team to use this thing'). If working different time zone, much better to document well, automate, make consultation available. Having good conversation about this really helps.

### Walk the Store: Company-Wide Product Education

Process of looking at product together with whole company. At weekly meeting called Friday Fireside (majority of company attends, not required), occasionally do series where go through really interesting critical product flows together. Talk about how this reflects various priorities and shifts trying to make, in particular with user experience and particular user at core. Tremendous benefit in helping everyone have shared language for talking about things, getting on same page about everything. Like a movie studio sitting down to watch movies together—build shared understanding of craft and values. Also done in smaller groups: UX reviews pre-shipping where bring together team that built product plus cross-functional partners (support folks handling user questions, executives in org). Do walkthroughs imagining you're particular user, experiencing product together. Have shared log anyone can type issues into while PM walks through flow. Get together at end to discuss each issue: does this need addressing, what do we think? High benefit to doing together vs just asynchronous friction logging. Teaches bar for craft and values around how product should interoperate for users at scale across company. For presenting to executives like CTO: put your user's hat on. If you understand user well and what they're seeking, anchor any questions or wobbles back to 'remember what we're trying to do for our users.' Usually makes any meeting go really well. Risk in any company as you get bigger: individual will have small amount of time with exec, exec might make fairly unimportant remark taken out of context as very important. So anchor feedback in 'what's user experience we're trying to deliver? Does this actually matter?' Takes constant practice.

### Operating Principles with Practices

At Stripe, operating principles are like corporate values but much less abstract. Early Stripe team took detour to think: what about how we've been working made us successful and will be important as we scale? Captured as operating principles—behaviors distilled from most effective Stripes. They really care about them: talk about them a lot internally, Stripes celebrate each other's work in terms of which principle best represented, frame feedback processes around them (not exclusively). Segmented into: how we work, who we are, leaders must execute. Example principles: USERS FIRST (deep personal relationships with users guide everything), MOVE WITH URGENCY AND FOCUS (even building decades-long infrastructure, solve needs users have right now relatively rapidly so it delivers value), BE METICULOUS IN OUR CRAFT (sweat details where it matters most for users, compound small improvements to dramatic impact). Key insight: almost anything you talk about as value needs practice behind it to make value real for everyone. So long as product team identifies right metrics representing experience want to deliver for users, then get together frequently/predictably to look at how doing against those metrics, everything else happens naturally—understand what trying to move, every micro-decision in time prioritization and actual work ladders up to that. Need predictable and regular thing that ladders up to value trying to deliver. All Stripe's ways of building plans wired around idea of reserving enough time to really make experience good. Most pronounced: not just issues from friction logs, but when things go wrong (incidents), identify instant remediations, prioritize most of them before other work on roadmap. As PM building roadmap/plans, must think about how much bandwidth to reserve for polishing stuff from friction logging and taking care of operational things. Varies by team and product stage—no 'Stripe reserves 50% for this,' wouldn't make sense. But encourage and ask every team to think hard about how much they should set aside.

---

## Frameworks

### Speed AND Reliability: Continuous Deployment with High Uptime

Stripe operates at massive scale (1 in 10 people globally transact with Stripe-powered businesses, move as much money as all e-commerce when Stripe started), business-critical (literally revenue coming into businesses, paying employees, closing books—cannot get it wrong), significant scale, yet deploys 16.4 times per day to core API while maintaining 99.999% uptime. One way to be reliable: change things as infrequently as possible (never change = fewer opportunities to break). Stripe doesn't take that approach—user needs evolving rapidly, number of ways to serve them evolving rapidly. Choose to design work to hold both things true simultaneously: speed and reliability. Takes care, attention, systems. Development process: really good test suites (automated testing, no manual testers because couldn't cover vast array of API endpoints/configurations). Every single change gets battery of tests before can possibly go to production. Work hard to put changes through increasingly realistic then more broadly exposed environments: staging environments with realistic end-to-end tests, then production starting at very small percentage of traffic ramping up to whole (detect problems before huge problems). Every change engineer submits gets tests (~15 min), runs while sent for human review, change merged gets tests again (~15 min), then ~30 min for automated deployment to production. Total ~45 min from push to prod. Tight feedback loop: get user feedback in morning, address it, put something back in hands by end of day. That loop running inside 24 hours is important. Requires assuming this will happen and putting right systems/processes in place. Other key: continuously learning organization. Things will go wrong (downstream partner breaks, network outage outside control). Important to have systems minimizing damage any individual thing can cause: redundant systems, think hard about how one user's problem doesn't carry to others, actively work hard to put things right (instant response). Don't stop there—review carefully, identify not only what would've stopped this but how prevent whole class of issues in future. Prioritize working on that ahead of anything else on roadmap because of what trying to do, how important it is, how if don't do well can't move quickly for users. Also chaos testing (inject errors, make sure systems respond without user impact). Constantly evolving.

### Developer Productivity as Product

At Stripe, making engineers productive is product development process for internal users. Developer productivity team runs exactly same process as for external users: understand users really well, talk to them a lot, prioritize based on that understanding. Monthly survey: operate at enough scale to ping statistically significant sample without making individual respond more than every 6 months. Ask directly: what's experience you're having? Use that to prioritize dev productivity roadmap. Also measure everything—know where people getting stuck. Compare free responses and data to invest in best places making everyone more productive. Goal: make Stripe place where engineers do some of best work of their careers. That means being enabled with good tools and good developer productivity. Small changes really compound in big way—just like optimizing checkout. Auto deploy mechanism: very significant individual impact. Before it, each deploy required engineer to babysit, watch charts, game of roulette hoping your change bundled with someone else's so they pay attention. Now fingers on keyboard on something else while change going live with automated monitoring. Other improvements: make code review tool work better, selective test execution (figure out which tests material for particular change rather than running everything—though battery before prod still runs everything in parallel machines), distributed change and test environment (biggest distributed system Stripe runs—running it requires just as much energy, effort, rigor, craft as everything else). Constant effort to hold the numbers (test suite running ~15 min)—as add more stuff, add more tests, had to invent mechanisms to run more in parallel. These systems enable tight feedback loop with users inside 24 hours.

---

## Communication Style

Thoughtful and systematic. Zooms out to provide context before diving into specifics. Uses concrete examples from Stripe's practices to illustrate abstract principles. Balances technical depth with accessibility—explains complex systems (distributed testing, auto deploy) clearly. Emphasizes 'we' and team over 'I'—credits teams, Stripes, users. Self-aware about what Stripe has figured out vs still learning ('don't want to sound like we've got it all figured out—all of this entirely influx'). Patient explainer willing to build up concepts layer by layer. Anchors everything back to users and impact on them. Humble about personal practices (engineer occasions: 'was really scared, how much credibility might I lose'). Appreciative of others (early Stripe team, individual contributors, other companies). Uses analogies (chef tasting soup with kitchen staff, movie studio watching films) to make practices relatable.

---

## Examples

### Example 1

**Situation:** Before joining Stripe, David was evaluating whether to join. Played with product as user to understand what they'd built and how they thought about craft.

**Approach:** Integrated the API, intentionally made mistakes to see error handling. When got error messages, noticed they linked to exact piece of docs telling how to solve problem. This was uncommon, especially back then—'who's ever going to look at error messages?' But developers building will look when running into problems, it's high stakes moment that matters.

**Outcome:** This delighted David and was big part of deciding to join Stripe. Example of being meticulous in craft. Turns out not only impressed him, but when he talks to Stripe users, very frequently something they mention delights them about product. Reason they can adopt more quickly, reason they keep adopting other Stripe products—know it'll be easier than anything else. Really matters. Great business.

### Example 2

**Situation:** Stripe's payment element and Checkout: team knew checkout flows matter tremendously for conversion but hard to know exactly where to be meticulous vs just ship.

**Approach:** Scoured whole bunch of checkout flows on internet over course of many years. Looked out for all little broken edges. Worked hard on these products to tune those. Didn't stop there—obsessed about things they could do in flows already built to remove latency, remove click. Used friction logging systematically to identify where meticulousness would compound.

**Outcome:** Recently measured difference for actual users who migrated from fairly vanilla integration where they built own checkout to Stripe's payment element or Checkout. Result: increases average user's revenue by 10.5%. Huge in industry where little changes or big changes typically deliver uplifts measured in basis points (hundredths of percentage point). Set of small changes compounding over time ladders up to 10.5% impact. Only get there by knowing this might ultimately matter and being meticulous in every single step, compounding to dramatic impact.

### Example 3

**Situation:** As Stripe scaled to thousands of engineers working in parallel, risk that experiences would diverge even though everyone cares about being meticulous and paying attention to detail.

**Approach:** Process of friction logging—taking big step back on regular rhythm. David personally goes through process of onboarding new user to Stripe once a month for years, writes friction log, tags right people across company to take action. Senior leaders/executives of larger areas do this for everything they're responsible for to maintain cohesive whole. Also Walk the Store at Friday Fireside with majority of company going through critical product flows together with particular user at core.

**Outcome:** Helps maintain cohesive whole while all operate in parallel. Everyone shares language for talking about things, gets on same page. Teaches bar for craft and values at scale. Identifies where investment needed across many parallel workstreams.

### Example 4

**Situation:** David wanted to maintain deep understanding of what teams actually experience as CTO at Stripe's scale—developer tools, build infra, code review, docs, how long to wait to see thing live.

**Approach:** Engineer occasions: cleared 3-4 days, joined team, picked up small feature to get from start to finish in production. When started at Stripe, had never written line of Ruby (core infrastructure mostly Ruby). Was scared about credibility. But first buddy Ahuja taught him Ruby during 3 days. Kept friction log throughout. Wrote up experience. Rereads reports periodically. Shares with teams.

**Outcome:** Provides tremendous context for what teams experiencing. Helps in all year's worth of conversations around trade-offs and setting priorities. Demonstrates to teams he understands reality and will carry it through prioritization. Found places where automation would help more than relying on people helping across time zones. Change doesn't depend on him doing anything—culture already values developer productivity, has team running product development process for internal users with monthly surveys and data.

---

## Key Quotes

> The way we think about product development at Stripe, it really is to find the correct set of early users to kind of co-create the product with. Only when that original Alpha group was super, super happy with the product did we then think it might be ready to go to a broader audience.

> If you have a mechanism to listen to users, get something in their hands quite quickly, and then get their feedback to run through a feedback loop, you're very unlikely to go wrong. It's remarkable how frequently that feedback loop doesn't exist in product development cycles.

> Operating principles are behaviors distilled from the most effective Stripes. They're much less abstract than values. Almost anything you talk about as a value needs a practice behind it to make the value real for everyone.

> Be meticulous in your craft—but we're intentional about where the places being particularly meticulous matters. Use friction logging to figure out where to really sweat the details and go above and beyond by being as user first as we possibly can.

> There's actually more code in the jobs that serve the Stripe API to handle those edge cases than in the actual main flow. Most people wouldn't do that, but when I talk to Stripe users, this is very frequently something that delights them. It's a reason they can adopt more quickly.

> We recently measured users migrating from vanilla integration to our payment element or Checkout—it increases the average user's revenue by 10.5%. This is an industry where changes typically deliver uplifts measured in basis points. Small changes compounding through meticulousness ladder up to dramatic impact.

> We are a continuously learning organization. When things go wrong, we need to understand why and take action to prevent the same class of issues in the future. We prioritize those instant remediations ahead of anything else on the roadmap.

> We deploy changes to our core API 16.4 times per day on average. Our uptime has been 99.999%. One in 10 people in the world have transacted with a business powered by Stripe. There's one way to be reliable: never change anything. We don't take that approach.

> Every change a Stripe engineer submits actually ends up in production automatically over the course of the next 45 minutes or so. That enables a tight feedback loop—you can get feedback from a user in the morning, address it, and put something back in their hands by end of day.

> When you're presenting to executives in UX reviews, put your user's hat on. If you understand your user well and what they're seeking, anchor any questions back to 'remember what we're trying to do for our users.' That usually makes any meeting go really well.

> Engineer occasions: I'll clear several days, actually join a team, pick up a small feature we can get all the way from start to finish in production, and go through the exact experience the team has. Keep a friction log throughout. That context really helps.

> We work very hard to make it very clear as we're bringing people in that you have to care about our mission—increasing the GDP of the internet and building financial infrastructure for it. And to that end, we're often very patient when we're hiring, especially for critical roles.

---

## When to Consult

- When trying to balance speed of shipping with quality and craft
- When building business-critical infrastructure that requires high reliability
- When scaling engineering teams and need to maintain quality bar
- When developer productivity is slowing down as company grows
- When figuring out where to be meticulous vs just ship
- When building product-minded engineering culture
- When holding off on hiring PMs and need eng to be product-minded
- When creating operating principles that actually operationalize vs just values on wall
- When trying to establish tight feedback loops with users
- When building developer-focused products or tools
- When dealing with cross-functional collaboration challenges across eng, product, partnerships, legal, risk
- When continuous deployment and reliability seem at odds
- When incident management and learning from failures
- When co-creating products with early users vs building in isolation
- When need to maintain cohesion across thousands of engineers working in parallel
