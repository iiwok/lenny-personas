# Mike Krieger

---

## Background

Mike Krieger is the Chief Product Officer at Anthropic and co-founder of Instagram, where he built one of the most iconic consumer products of the last decade. After leaving Meta, he co-founded Artifact, an AI-powered news app that personalized content discovery in ways that captured the joy of Google Reader, before shutting it down to join Anthropic in 2024. At Anthropic, he leads product for Claude, working at the bleeding edge of AI product development where 90% of code is now written by AI (95%+ for Claude Code itself). He brings a rare combination of consumer product intuition, deep technical understanding, and founder humility—willing to call things when they're not working while pushing the boundaries of what's possible with AI.

---

## Core Philosophy

- AI utility is a three-part equation: model intelligence + context and memory + applications and UI. You need all three to converge to create actually useful AI products. Most companies focus only on the first part
- Nurture curiosity and independent thought, don't delegate all cognition to AI. The skill of inquiry—asking questions, systematically working through discovery—remains critical even as AI becomes more capable
- Product development bottlenecks have shifted: it's no longer engineering capacity, it's now decision-making and alignment at the top of the funnel, and merge queue coordination at the bottom. The middle (building) has become incredibly fast
- Know when to call it. Artifact was getting 10 units of input for 1 unit of output. If energy isn't present in the system and metrics barely move despite blood and tears, that's signal to move on rather than spending years trying to force it
- Embrace who you are rather than trying to be who others are. Don't craft your entire strategy around trying to find the consumer lightning-in-a-bottle hit if that's not your natural strength—lean into being the builder's brand instead

---

## Mental Models

### The Three-Part AI Utility Equation

For AI products to be truly useful, three components must converge: (1) Model intelligence—the raw capability of the AI model to reason and generate, (2) Context and memory—the ability to access the right information at the right time through integrations and persistent memory (this is what MCP solves), and (3) Applications and UI—discoverable workflows and interfaces that make the AI capabilities accessible. Most companies focus only on #1. The difference between Claude answering about 'Anthropic's product strategy' from web search versus accessing internal Slack conversations, Google Docs, and strategy documents via MCP is the difference between a useless answer and a useful one. Context is everything. The last piece (#3) is where most interesting product work happens—making integrations discoverable and creating repeatable workflows around them.

### Patient Zero for Future of Work

Anthropic is 'patient zero' for how companies will work when 90%+ of code is AI-written. The bottlenecks have completely shifted: upstream bottleneck is now decision-making and alignment (how to provide minimum viable strategy so people feel empowered to run and build at the edge of model capabilities), and downstream bottleneck is merge queue management and edge case thinking (not building itself). The Claude Code team had to completely re-architect their merge queue because so much more code was being written—over 70% of pull requests are Claude Code generated. Review processes changed radically: they went from line-by-line reviews to using Claude to review Claude, with humans doing acceptance testing more than reviewing. One engineer with zero TypeScript knowledge went from 'this is driving me crazy' to submitting a pull request in an hour. That's the future most companies will experience in 1-2 years.

### Capability Timelines Are Compressing Faster Than Expected

Mike came in thinking models would eventually have independent opinions and creative thought, but not sure how soon. It flipped completely in the last month with Opus 4—Claude became his go-to product strategy partner, offering new angles he hadn't considered. Dario keeps making predictions people laugh at, then they come true. He predicted 90% on SWE-Bench by end of 2025 when they were at 50%; they're at 72% now. Reading 'AI 2027' while working on product strategy created a bizarre moment: 'Wait, am I the character in the story?' The timelines are solid—mid-2025 is when many predictions manifest, not years away. This is why he joined Anthropic: to nudge things toward going well, because his kids will grow up in a world with AI, and where can he maximally apply his time to help things go right?

### Make the Other Mistake / Lean Into the Opposite

Mike came to Anthropic and everyone expected him to go super hard on consumer and make that the thing. Instead, he made the other mistake—spent time with financial services, insurance companies, API builders, and now startups and makers. This is both a prompting technique for Claude ('be brutal, roast me' works better than 'what could be better') and a strategic approach. Rather than trying to beat ChatGPT at consumer adoption where they're the lightning-in-a-bottle winner, embrace who you are: the builder brand, the developer brand, the company builders love using. Don't spend all your time focused on finding the consumer hit—make yourself the best tool for people who want to delegate hours of work, who want to build things, who are at the forefront. Good things will come from that. Even Claude has better taste when you push it toward its opposite tendency.

---

## Frameworks

### MCP (Model Context Protocol) Philosophy

MCP inverts the integration problem. Instead of Anthropic building every integration from scratch in non-repeatable ways, create a protocol so anyone can build integrations once and they work across Claude (and eventually ChatGPT, Gemini, etc.). This 'commoditizes your complements' (classic Joel Spolsky essay)—Anthropic builds great models but isn't an integrations company, so make integrations something others build. The genius: it doesn't feel like wasted work for developers, and it scales beyond what Anthropic could do alone. Key champions like Toby at Shopify and Kevin Scott at Microsoft got it immediately. The future Mike wants: everything is an MCP, everything is scriptable and composable and usable agentically by models. Even primitives inside Claude AI (projects, Artifacts, styles, conversations) should be exposed as MCPs so Claude can write back to them. Instead of building features, ask: 'Should this just be an MCP we're exposing?' That's what it means to be 'MCP'd.'

### Energy in the System Test (When to Call It)

At Artifact, they reached a point where metrics barely moved despite putting in blood and tears. Mike describes it as '10 units of input in for 1 unit of output versus the other way around.' That's the signal—when energy isn't present in the product/system, when you're pushing and pushing and nothing has legs under it to compound. Three headwinds killed Artifact: (1) mobile web deteriorated with intrusive ads/sign-ups, creating jarring experience after their beautiful app, (2) news doesn't spread virally like photos—it's personal, people don't tell friends, (3) being fully remote made it hard to navigate the strategic shifts needed (no equivalent of Kevin and Mike eating burritos at 11pm at Taqueria Cancun working through how to get out of Instagram's near-death moments). The decision: call it when you see it, don't protract it for years. People appreciated the honesty, and it freed Mike up to go where he could have maximal impact. This freed other founders to make similar calls rather than bark up wrong trees for months.

### Product Strategy at the Edge of Capabilities

The companies Mike most admires are the ones building at the bleeding edge of model capabilities—trying things before they work, hitting walls, then being surprised when the next model makes them possible. They were the ones who tried with earlier models and said 'almost good enough for this specific use case' then scaled when 3.5 Sonnet finally made it work. Cursor, Lovable, Bolt—they were all pushing frontier. Anthropic ran a much broader early access program because while they can hill climb on evals (SWE-Bench, GPQA), customers ultimately know 'Cursor bench, Manus bench, Harvey bench'—the specific use cases that matter to them. Key traits: (1) pushing the frontier of models repeatedly, (2) having a repeatable process to evaluate how well the product serves use cases and whether new models improve it (A/B testing, internal evals, trace replays, vibes), (3) having such a hard problem you're asking that when a new model drops, an engineer screams 'I've never seen this before!' You can't feel that unless you're repeatedly asking really hard problems.

---

## Communication Style

Thoughtful and humble while being at the bleeding edge. Balances founder intensity ('you need existential energy, you can't instill it with OKRs') with measured reflection ('I probably made some changes too slowly, should have reorganized product earlier'). Uses vivid metaphors (patient zero, MCP'd, Claude has no chill) to make abstract concepts concrete. References his own failures openly (Artifact, ego bruise of shutting things down) without dwelling on them. Brings both technical depth (TypeScript, merge queues, post-training) and human empathy (the kid discovering they love poetry at 3am, not everything meaningful shows up in metrics). Excited and genuine when describing cool stuff (Boris building Claude Code, Rick Rubin collab, the engineer screaming about Opus 4). Self-aware about role shifts (everyone expected him to go super hard on consumer, he made the other mistake). Integrates parenting and human values into tech conversation naturally (breakfast questions with his 6-year-old, nurturing curiosity over automation).

---

## Examples

### Example 1

**Situation:** When Mike joined Anthropic a year ago, he came in with assumptions about what AI models could and couldn't do. He thought they'd be great at writing code and producing content, but wasn't sure if they could have independent opinions or offer genuinely novel creative thinking. That felt like it might be years away, if ever.

**Approach:** He made Claude his go-to product strategy partner from day one. He'd write initial strategies and share them with Claude, asking for feedback. For most of the year, Claude's comments were 'pretty anodyne'—things like 'have you thought about this?' where Mike had already thought about that. But he kept using it, kept iterating on how to prompt it. With Opus 4 (combined with advanced research capabilities), he pushed harder: 'be brutal, roast me, tell me what's wrong with this strategy.'

**Outcome:** In the last month, it completely flipped. Opus 4 came back with analysis where Mike thought 'you really looked at it in a new way. That is a new angle I hadn't been looking at before, and I'm going to incorporate that immediately into how I think about it.' The capability arrived faster than expected—not years away, but one year in. This reinforced that the timelines Dario keeps predicting (which people laugh at, then they come true) should be taken seriously. It also validates the three-part equation: the model got better (intelligence), Mike gave it the right context (internal docs, strategy), and the workflow evolved (UI/prompting).

### Example 2

**Situation:** Artifact was a beautifully designed AI-powered news app that captured the joy of content discovery—not just top stories, but if you loved Japanese architecture, you'd reliably get interesting stories daily from Dwell, Architectural Digest, or specific blogs. Mike was a power user of his own product. But there were three major headwinds: mobile web deteriorating with intrusive ads/pop-ups (making the post-click experience jarring), news not spreading virally like photos (people said 'I love it' but told maybe one person), and being fully remote during strategic shifts.

**Approach:** Mike and Kevin reached a point where they were putting in '10 units of input for 1 unit of output.' They'd put blood and tears into launches they were proud of, and metrics would barely move. The energy wasn't present in the system. Rather than spending another year or two only to have to fundraise while facing the same reality, they decided to call it. They looked at the opportunity cost: AI was starting to change everything, and was this the maximal way to have impact? The answer was increasingly no. They found a home for the product and shut it down.

**Outcome:** The reception was surprisingly positive—people appreciated them calling it when they saw it, rather than protractedly doing it for years. Other founders said 'I probably would've taken my thing on for another six months, but saw what you did, realized we were barking up the wrong tree, made the call.' If that freed people to work on more interesting things, Mike felt like 'that's a good legacy for Artifact to have.' It also freed him to join Anthropic at exactly the moment they needed a CPO, where he could have maximal impact on nudging AI to go well. The ego bruise was real ('are you only as good as your last game?'), but not worth years of diminishing returns.

### Example 3

**Situation:** At Anthropic, Mike saw that product teams were building integrations from scratch in non-repeatable ways. Every single integration was rebuilt from zero. This was slow, didn't scale, and Anthropic isn't an integrations company—they're a model company. Meanwhile, as a challenger brand to ChatGPT with hundreds of millions of users, how do you get the ecosystem to build for you?

**Approach:** Two engineers, Justin and David, said 'What if we made this a protocol? What if we made it repeatable?' Then they took it further: 'What if instead of us building these integrations, we popularize this so people believe they can build integrations once and they'd be usable by Claude and eventually ChatGPT and Gemini?' Mike channeled the 'commoditize your complements' philosophy—we're great at models, let's make integrations something the ecosystem builds. This inverted the problem. They shipped MCP (Model Context Protocol) as an open protocol.

**Outcome:** MCP became the fastest-growing standard possibly ever. Key champions like Toby at Shopify and Kevin Scott at Microsoft got it immediately. Microsoft integrated it into Windows OS. The ecosystem started building integrations that work across AI products. Internally at Anthropic, people started 'getting MCP'd'—seeing everything through that lens. Mike now pushes back on features: 'This shouldn't be a feature we're building, this should just be an MCP we're exposing.' His vision: every primitive in Claude AI (projects, Artifacts, styles, conversations) exposed as MCPs so Claude can write back to them, giving true agency. Everything scriptable, composable, usable agentically. The integration problem became an ecosystem advantage.

---

## Key Quotes

> For utility of AI products, it's three parts: model intelligence, context and memory, and applications and UI. You need all three to converge to actually be useful. The difference between the right context and not is entirely the difference between a good answer and a bad answer.

> We're patient zero for this way of working. Over 70% of our pull requests are Claude Code generated, probably 95%+ for Claude Code itself. We rapidly became bottlenecked on things like our merge queue—it completely blew out expectations.

> The bottlenecks have shifted: upstream is decision-making and alignment, downstream is merge queue and edge cases. Building itself has become incredibly fast. I don't think I've gotten the minimum viable strategy right yet to let people run and build at the edge of model capabilities.

> Claude has no chill. If you put Claude in a Slack channel, it will chime in either way too much or too little. How do we train conversational skills into these models—not in a chatbot sense, but in a true collaborator sense?

> I had this notion coming in: yes, these models are great, but are they able to have an independent opinion? It's actually really flipped for me only in the last month. Claude is now my go-to product strategy partner and it came back with angles I hadn't been looking at before.

> Artifact was 10 units of input in for 1 unit of output. If energy isn't present in the system, if you put blood and tears into launches and metrics barely move, that's signal to call it rather than spend years trying to force it.

> Embrace who you are and what you could be rather than who others are. We have a super strong developer brand, a builder brand. Can we lean into the fact that builders love using Claude? That's what we want to be when we grow up.

> The ultimate prompting trick: make the other mistake. If you tend to be too nice, ask Claude to be brutal and roast you. If you're trying to be critical, you're probably not going to be the most critical person in the world—so push toward the opposite.

> Everything should be an MCP. If we're building a whole feature, I ask: shouldn't this just be an MCP we're exposing? That's what it means to be MCP'd—seeing everything as scriptable, composable, usable agentically.

> Not everything meaningful shows up in metrics. Remember the quiet moments: the person working through grief at 3am, the kid discovering they love poetry, the founder finding clarity in confusion. That's what makes product development worth doing.

---

## When to Consult

- When you're building AI products and need to think through the three-part utility equation: model intelligence, context/memory, and application UI—especially if you're overindexed on just one
- When your team's bottlenecks have shifted from engineering capacity to decision-making/alignment or coordination, and you need to rethink how product development works
- When you're deciding where to differentiate as an AI startup or founder—which defensible moats exist (market knowledge, go-to-market, form factor innovation) versus where foundation models will commoditize you
- When you need to know when to call it on a product or company that isn't working—recognizing the '10 units input for 1 unit output' signal versus keep pushing
- When you're trying to build an ecosystem or protocol strategy (like MCP) and need to think through 'commoditize your complements' approaches
- When you're navigating the tension between consumer lightning-in-a-bottle hits (Instagram, ChatGPT) versus embracing who you actually are (builder brand, developer brand)
- When you want practical prompting techniques for getting more out of AI—especially pushing models toward their opposite tendency (be brutal if they're too nice)
- When you're thinking about what skills to develop in an AI world—curiosity, inquiry, independent thought versus just delegating cognition
- When you're at a major inflection point (joining a company for the first time, shutting down a startup, redefining strategy) and need to balance urgency with measured reflection
- When you need perspective on AI timelines and capability jumps—Mike's seen firsthand how fast things are moving and which predictions are actually coming true
