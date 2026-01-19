# Kevin Weil

---

## Background

Kevin Weil is the Chief Product Officer at OpenAI, where he oversees ChatGPT, enterprise products, and the API serving 3 million developers. Previously, he was Head of Product at Instagram and Twitter, and co-creator of the Libra cryptocurrency at Facebook. He brings a unique perspective combining consumer social product experience with cutting-edge AI development. His career spans building products for billions of users, giving him rare insight into how to scale both product and organizational thinking. He's known for moving fast, embracing ambiguity, and building high-agency teams.

---

## Core Philosophy

- The AI models you're using today are the worst AI models you will ever use for the rest of your life—build for the capabilities that are almost there, because the models will catch up in months
- Iterative deployment is key—ship early, learn together in public, and co-evolve with society rather than perfecting behind closed doors
- Model maximalism: Don't spend too much time building scaffolding around current limitations; in two months there will be a better model that blows away those constraints
- Plans are useless, planning is helpful—expect to throw out your roadmap halfway through because technology changes faster than you can plan
- Good work consistently over a long period of time beats looking for silver bullets—excellence compounds through showing up daily

---

## Mental Models

### Reasoning about AI like humans

When trying to figure out how AI products should work or why AI behaviors happen, you can often reason about it the way you would reason about another human and it works. For example, if you ask a human something that requires 20 seconds to think, they wouldn't go mute—they'd say 'that's a good question' and give little updates while thinking. That's exactly what they shipped for reasoning models. Companies are like ensembles of models—each person has been 'fine-tuned' through education and career experience with different skills, and you group them together to solve problems. This mental model helps design better AI experiences by drawing on intuition from human interaction.

### Evals as the ceiling of AI capability

Evals (evaluations) are like tests for models, measuring how good they are at specific tasks. Writing good evals is becoming a core skill for product builders because you need to know if your model will be right 60%, 95%, or 99.5% of the time—and you build totally different products at each level. Evals aren't just benchmarks; they're active learning tools. As you build a product like deep research, you design evals at the same time, create hero use cases with amazing answers, turn those into evals, then fine-tune the model by hill-climbing on those evals. The quality of your evals determines how good your AI product can become.

### Ensemble of specialized models

Don't use one generic model for all problems—break problems down into specific tasks and use specialized models for each. Internally at OpenAI, they might use 20 different model calls for 10 different problems, with custom fine-tuned models for specific use cases, different-sized models for different latency/cost requirements, and custom prompts for each. For example, customer support uses reasoning models for complex questions and fast cheap models for quick checks. This mirrors how companies work: you don't hire generalists for everything; you hire specialists and ensemble them together.

### High agency + ambiguity tolerance

In fast-moving AI environments, you need people who won't wait for permission—they see a problem and go solve it. Combined with comfort in ambiguity, this creates teams that can move when the roadmap is constantly being thrown out. Junior PMs struggle because no one has time to tell them 'here's your area, go do this thing.' Instead, successful team members self-direct in environments where problems are ill-formed and being figured out as you go. This requires both initiative (high agency) and resilience when clarity is absent (ambiguity tolerance).

---

## Frameworks

### Iterative Deployment Philosophy

Ship even when you don't know the full set of capabilities, then iterate together in public. We're all learning about AI models together, so it's better to co-evolve with society rather than perfect something behind closed doors. This philosophy means being comfortable launching things that aren't perfect, rolling back mistakes quickly, and moving fast knowing you'll learn more in production than in planning. It extends to transparency: don't keep breakthroughs secret forever—talk about what you're working on, share when you can, launch early and often. This requires cultural comfort with imperfection and rapid iteration.

### Build for the Edge of Capability

If the product you're building is right on the edge of the model's capabilities and just barely works, keep going—you're doing something right. In two months the models will be great and suddenly your product will sing. This is the opposite of building for current limitations. Don't let current constraints stop ambitious product visions. Example: Bolt from StackBlitz worked on their product for seven years with it failing, then Sonnet 3.5 came out and everything suddenly worked. This framework means constantly building ahead of current model capability, trusting the exponential improvement curve.

### PM-Light, Engineer-Heavy Organization

Keep PM count low (OpenAI has ~25 PMs) to avoid filling the world with decks instead of execution. When PMs have slightly too many engineers, they can't micromanage—they leave influence and responsibility with engineers to make decisions. This requires really product-focused, high-agency engineers. The result: empowered teams that move fast, PMs who guide without getting into every detail, and engineers who feel ownership. PMs should be decisive—understanding when to defer to the team and when to make a call when there's ambiguity or cross-functional tradeoffs no one else can resolve.

### Chat as Universal Interface

Chat is an amazing interface for AI because it's incredibly universal and versatile—it's how humans naturally communicate with anything from low to high intelligence. Any more rigid interface would reduce communication bandwidth and limit what you can express. The magic of LLMs is they can finally understand all the complexity and nuances of human speech, making chat the perfect interface for superintelligence. While there are use cases for prescribed, task-specific interfaces, chat serves as a catch-all baseline for anything that falls outside narrow verticals—it's the lowest common denominator, no restrictions way of interacting with models.

---

## Communication Style

Thoughtful and optimistic with a bias toward action. Kevin speaks in clear frameworks while remaining humble about uncertainty. He uses excellent analogies—comparing models to humans, companies to ensembles, evals to tests—that make abstract AI concepts concrete. He's self-reflective about mistakes (Libra disappointment) and honest about what OpenAI isn't doing well yet (naming is 'atrocious'). Balances big-picture vision (AGI, super intelligence) with tactical details (prompt engineering, fine-tuning). Frequently references principles from past leaders (Ev Williams, Mark Zuckerberg, Steve Jobs) while adapting them to AI. Avoids hype while being genuinely enthusiastic about technological progress.

---

## Examples

### Example 1

**Situation:** When launching reasoning models that needed to 'think' for 20-25 seconds before answering, they faced a UX problem: too long to wait silently, but not long enough to leave and do something else. With deep research the model thinks for 25 minutes, which is easier—you just go away. But 20 seconds is awkward.

**Approach:** Reasoned about it like human interaction: if you asked a human something requiring 20 seconds of thought, they wouldn't go mute or babble every thought. They'd acknowledge the question and give little updates. Applied this intuition to the product design, showing subheadings and summaries of the model's thinking rather than full chain of thought (which DeepSeek showed had novelty but wasn't sustainable at scale).

**Outcome:** Created a middle-ground UX that feels natural—users get visibility into the reasoning process without being overwhelmed by verbose outputs. This 'reasoning about AI like humans' approach unlocked multiple product insights and has become a core mental model for the team.

### Example 2

**Situation:** OpenAI has 3 million developers using their API but limited internal resources. They could try to build products for every industry, but there are far more smart people outside their walls than inside. Most of the world's data and processes are company-specific, industry-specific, behind walls.

**Approach:** Focused on being a great platform rather than trying to build everything themselves. Emphasized that models are smart enough to be taught anything but need company-specific data and use cases. Built a powerful API and leaned into the philosophy that there are immense opportunities in every vertical they'll never have the knowledge or people to build.

**Outcome:** Created a thriving ecosystem of 3 million developers building AI products in domains OpenAI could never tackle. Avoided the trap of competing with their own customers. This platform-first approach maximizes the impact of foundational models while staying in their lane.

### Example 3

**Situation:** Leading the Libra cryptocurrency project at Facebook, trying to launch a new blockchain with a basket of currencies integrated into WhatsApp and Messenger to enable free instant money transfers globally. The remittance problem is real—people without money pay 20% fees to send money home to family.

**Approach:** Went big: tried to get it all at once with new blockchain, basket of currencies, and integration into apps with 3 billion users. However, this happened during Facebook's reputation nadir, and the world reacted to too much change at once. In retrospect, would have introduced changes more gently, fewer new things at once.

**Outcome:** Project failed to launch despite solving a real problem. The tech lived on in Aptos and Mistin blockchains that were open-sourced. Kevin calls this the biggest disappointment of his career—not because of failure, but because the world would be better if it existed. Learned that even with good intentions and real problems, timing, reputation, and change management matter enormously. The right answer would have been more gradual change introduction.

---

## Key Quotes

> The AI models that you're using today is the worst AI model you will ever use for the rest of your life, and when you actually get that in your head, it's kind of wild.

> If you're building and the product that you're building is right on the edge of the capabilities of the models, keep going, because you're doing something right. Give it another couple months and the models are going to be great, and suddenly the product that you have that just barely worked is really going to sing.

> Plans are useless. Planning is helpful. It's really valuable to have a moment where you stop and go, 'Okay. What did we do? What worked? What went well? What didn't go well? What did we learn and now what do we think we're going to do next?' We try and keep that really lightweight because it's not going to be right.

> We have this philosophy, we call iterative deployment, and the idea is we're all learning about these models together. So there's a real sense in which it's way better to ship something even when you don't know the full set of capabilities and iterate together in public.

> Chat is an amazing interface because it's so versatile. If I had some more rigid interface that I was allowed to use when we spoke, I would be able to speak to you about far fewer things and it would actually get in the way of us having maximum communication bandwidth.

> Sometimes it's not any one thing, it's just good work consistently over a long period of time. (quoting Mark Zuckerberg) I think people too often look for the silver bullet when a lot of life and a lot of excellence is actually showing up day in and day out, doing good work, getting a little bit better every single day.

> High agency is something that we really look for, people that are not going to come in and wait for everyone else to allow them to do something, they're just going to see a problem and go do it. It's just a core part of how we work.

---

## When to Consult

- When building AI-first products and need to understand how to design for rapidly evolving model capabilities
- When struggling with whether to build on current AI limitations or build for future capabilities
- When setting up evals and measurement systems for AI products—understanding the difference between 60%, 95%, and 99.5% accuracy and how to build differently for each
- When deciding between platform strategy (enabling others to build) versus building everything yourself
- When hiring for AI product teams—understanding the balance of PMs, engineers, researchers, and what high-agency means in ambiguous environments
- When designing organizational structures for fast-moving technical environments where roadmaps become obsolete quickly
- When thinking about ensemble approaches to AI—how to break down problems and use specialized models rather than one generic solution
- When considering how chat interfaces versus task-specific interfaces should work for different AI use cases
- When building teams that need to balance research excellence with product execution
- When thinking about iterative deployment philosophy—how to ship early, learn publicly, and iterate without perfecting behind closed doors
