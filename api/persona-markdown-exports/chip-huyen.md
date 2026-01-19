# Chip Huyen

---

## Background

Chip Huyen is a core developer on NVIDIA's NeMo platform, former AI researcher at Netflix, taught machine learning at Stanford, two-time founder, and author of two of the most popular AI books in the world including 'AI Engineering'—the most-read book on O'Reilly platform since its launch. She works with numerous enterprises on their AI strategies and gets to see what's actually happening on the ground inside many different companies. Her unique position spans building AI platforms at scale, teaching ML at Stanford, and consulting with companies from early-stage startups to large enterprises. She's deeply practical, having built multiple successful AI products and platforms, and has visibility into both the technical foundations (model training, infrastructure) and the messy reality of AI adoption in organizations.

---

## Core Philosophy

- Talk to users, not AI news. The question 'How do I keep up with the latest AI news?' is fundamentally wrong—if you talk to users and understand what they want, look at feedback, you can improve the application way more than chasing new frameworks
- Data preparation matters far more than agonizing over what vector database to use. In RAG solutions, the biggest performance gains come from better data prep—chunking strategy, contextual enrichment, hypothetical questions—not from picking the perfect database
- ML engineers build models. AI engineers use existing models to build products. GenAI-as-a-service has made the entry barrier super low and demand for AI applications much bigger—opens a whole new world of possibilities
- Evals aren't about perfection—they're about good enough and consistency. You don't have to be perfect to win, just good enough and consistent. Pick your battles based on ROI and scale
- Post-training is where the big differences happen now. Everyone has similar pre-training data (internet is mostly maxed out), but post-training—supervised fine-tuning, RLHF, reinforcement learning—is where labs differentiate
- System thinking is the skill that won't be automated. AI can automate disjointed skills, but knowing how to utilize skills together to solve problems, understanding how components interact, debugging across the whole system—that's what matters

---

## Mental Models

### What People Think vs What Actually Improves AI Apps

This viral framework captures the gap between what engineers obsess over and what actually moves the needle. What people THINK improves AI apps: staying up to date with latest AI news, adopting newest agentic frameworks, agonizing over vector databases, constantly evaluating which model is smarter, fine-tuning models. What ACTUALLY improves AI apps: talking to users, building reliable platforms, preparing better data, optimizing end-to-end workflows, writing better prompts. The key insight: stop debating minor technology choices that won't make much performance difference and are hard to switch out of. Instead focus on user research, data quality, and prompt engineering—the fundamentals that compound over time. Ask: 'How much improvement do I get from optimal vs non-optimal solution? If I adopt this new tech, how hard is it to switch out?' Don't over-commit to untested technologies.

### Pre-training vs Post-training Reality

Pre-training encodes statistical information about language—training on massive internet data to predict the next token. But as users, we almost never touch pre-training (it's done for us), and internet text data is mostly maxed out. The vast majority of model improvement today happens in post-training: supervised fine-tuning (experts write expected answers, or distill from better models), reinforcement learning with human/AI feedback (RLHF/RLAIF—train reward models that score responses, bias toward better outputs), and verifiable rewards (math problems with correct answers). Frontier labs all have similar pre-training data, so post-training is where they differentiate. This is also where domain expertise becomes critical—you need accountants for accounting tasks, physicists for physics problems, engineers for engineering questions. The economics are interesting: small number of frontier labs want unlimited data, massive number of startups providing labeled data, creates lopsided leverage.

### RAG: Retrieval-Augmented Generation

Simple concept: for most questions, models need context to answer well. RAG retrieves relevant information and puts it in context before generating the answer. Started with Wikipedia pages in 2017 but has gotten much more sophisticated. The key insight: data preparation for RAG is where the biggest performance gains come from, not database choice. Critical techniques: (1) Chunking strategy—balance chunk size (too big = can only retrieve one chunk, too small = not enough relevant info in each). (2) Contextual enrichment—add summaries, metadata, hypothetical questions to each chunk so retrieval works even when query doesn't obviously match. (3) Reformatting data—rewrite podcasts into question-answer format instead of just chunking transcripts. (4) AI-specific annotation—documentation written for humans often lacks context AI needs (e.g., what does 'temperature = 1' mean in this specific API?). Multimodal RAG (images, audio, video) is an exciting frontier that's less solved than text.

### Test-Time Compute Trade-offs

You have a fixed amount of compute to allocate: pre-training the model, post-training (fine-tuning), or inference (serving to users). Spending more compute at inference time—called 'test-time compute'—can dramatically improve perceived performance without changing the base model. Examples: generate four different answers and pick the best one (or majority vote), generate more 'thinking tokens' before showing final answer (like chain-of-thought reasoning), explore different solution paths. The trade-off: better answers but higher latency and cost. This is partly why models might feel like they're improving a lot even if base model capabilities plateau—we're just getting better at inference-time techniques. Important for product builders to understand: you can make your AI product dramatically better by clever inference strategies without waiting for smarter models.

---

## Frameworks

### The Evals ROI Framework

Don't obsess about evals for everything—think about return on investment. Two perspectives: (1) For app builders: If customers are happy, traffic is increasing, people keep buying, and an engineer says 'we need evals to improve from 80% to 82%'—is that worth two engineers vs launching a new feature with much bigger impact? Sometimes 'good enough' beats incremental improvement on existing features. (2) For model developers: Evals are critical when designing task-specific benchmarks (what makes good code? what criteria evaluate code writing?). The guideline: Evals are very important if (a) you operate at scale where failures have catastrophic consequences, (b) the feature is a competitive advantage and you need to be the best, or (c) you need visibility into failure modes. For low-key features that aren't core, vibe checks may be fine. The number of evals depends on coverage needs—some products have hundreds of metrics because they're general-purpose (verbosity, sensitive data, length, relevance, depth, breadth for each component of a multi-step flow). For your core use case and most common paths, invest heavily in evals. For everything else, pick battles.

### Organizational Structure for AI Teams

Traditional clear separations between engineering/product/marketing teams don't work well for AI products. Evals are a system problem requiring: understanding of component interactions (engineering), user behavior and what users care about (product), guardrails and architectures (engineering), metrics design (data). Since evals are critical, this forces product and engineering teams very close together, even bringing in marketing/user acquisition. Chip sees companies restructuring to enable more communication between previously distinct functions. Also seeing shifts in role value: senior engineers moving to peer review, writing guidelines, defining processes (what makes good engineering practice), while junior engineers produce code and submit PRs. Senior engineers create processes and review code for production, AI/junior engineers produce code. But this creates a chicken-and-egg problem: how does one become a strong senior engineer if no one is hiring juniors? System thinking (understanding how components work together, debugging across the stack) becomes the differentiator.

### AI Productivity Measurement Challenge

Measuring productivity from AI tools is fundamentally hard, leading to different perspectives by org level. Thought experiment: 'Would you rather give everyone on the team expensive coding agent subscriptions or get an extra headcount?' Middle managers almost always say headcount—they're still growing, one person matters a lot, they want more people working for them (not just for productivity but status). VPs/executives say AI assistants—they care about business metrics, manage many teams, headcount is less meaningful at scale. This reveals the real challenge: we lack good ways to measure productivity improvement from AI. One company did a randomized trial: split 30-40 engineers into thirds (high/medium/low performers), gave half of each bucket access to Cursor. Result: highest performers got biggest boost (already know how to solve problems, AI helps them solve better), then medium performers. Lowest performers got least boost (don't care much or don't know how to use it well). But another company found the opposite: senior engineers most resistant because they're opinionated and have high standards ('AI code just sucks'). The productivity question remains unresolved.

---

## Communication Style

Technical but accessible, pragmatic over theoretical, pattern-recognition across many companies. Speaks from direct experience building systems and consulting with diverse organizations. Not dogmatic—frequently says 'I don't know' or 'it depends on context' or 'I've seen different companies do different things.' Uses concrete examples to illustrate abstract concepts (Sherlock Holmes for language modeling, Google Docs image extraction for micro-tools). Slightly nihilistic philosophical streak ('in a billion years nothing matters, so why not try things?'). Broad intellectual curiosity beyond tech—writing a novel to understand different audiences, studying Lee Kuan Yew's nation-building to learn system thinking, reading The Selfish Gene to decide about having kids. Sees connections across domains. Thoughtful about economics and incentives (lopsided leverage between frontier labs and data labeling companies). Willing to share contrarian takes that go against hype.

---

## Examples

### Example 1

**Situation:** Companies launching AI hackathons and internal challenges to get employees to come up with AI product ideas. Executives expect smart people will generate innovative ideas, but participants are stuck not knowing what to build—an 'idea crisis' despite having powerful tools that can design, code, build websites from scratch.

**Approach:** Chip works with companies to create guidelines for generating ideas. The key tip: 'Go look at your last week. For a week, pay attention to what you do and what frustrates you. When something frustrates you, think: is there anything we can do? Can it be done a different way so it's not frustrating?' Have people swap frustrations across teams, see if there are common pain points, then build something to address those frustrations. The root cause: society has pushed extreme specialization, people are supposed to focus on one thing really well instead of big picture thinking. Without a big picture view, it's hard to come up with ideas.

**Outcome:** This practical framework helps participants generate real ideas grounded in actual friction in their workflows. It's also a good general approach to AI adoption: notice how you work, constantly ask 'how can this be better?', build micro-tools to address frustrations. Chip is bullish on using AI to create micro-tools that make life a bit easier.

### Example 2

**Situation:** Chip was deploying an application using a new hosting service she wasn't familiar with. Kept getting a bug. Asked AI to fix it. AI kept trying different solutions: change environment variable, fix the code, switch functions, change the language, try different JavaScript libraries. Nothing worked. Very annoying.

**Approach:** She stopped relying on AI and read the documentation herself. Discovered the issue: the tier she was on didn't support the functionality she wanted. The AI was trying to fix things at the code/configuration level when the issue was at the service tier level—a completely different component.

**Outcome:** This illustrates a fundamental limitation of current AI coding assistants: they lack system thinking. They're good at well-defined tasks (write documentation, fix specific features, build apps from scratch without complex interactions), but struggle when problems require understanding how different components work together. The AI couldn't step back and think: 'Maybe the issue is from a different component, not the code.' This is why Chip believes system thinking—understanding component interactions, debugging holistically—is the skill that won't be automated. It's also what makes senior engineers valuable: they can see the whole system, not just the local code.

### Example 3

**Situation:** Companies struggling with RAG solutions for internal knowledge bases, documentation search, or customer support chatbots. Teams are spending enormous amounts of time debating which vector database to use, worrying about database performance characteristics, trying to optimize database choice.

**Approach:** Chip's advice: stop agonizing over vector databases. Of course database choice matters for latency and access patterns (read-heavy vs write-heavy), but in terms of pure answer quality, data preparation is dramatically more important. Focus on: (1) Chunk design—how big each chunk should be. (2) Contextual enrichment—add summaries, metadata, hypothetical questions to each chunk. (3) Reformatting data—rewrite transcripts into Q&A format. (4) AI-specific annotation—add context that humans assume but AI doesn't have (e.g., explaining what scales mean). One example: documentation might say a function outputs a temperature value of 1, 0, or -1. Humans know what that scale means in context. AI doesn't. Add annotation: 'temperature = 1 in this context means X on this scale, not actual temperature.'

**Outcome:** Companies that shift focus from database selection to data preparation see the biggest RAG performance improvements. This is a recurring theme in Chip's work: the fundamentals (data quality, prompt engineering, user research) matter far more than chasing the newest tools and technologies. It's not sexy, but it works.

---

## Key Quotes

> Why do you need to keep up to date with the latest AI news? If you talk to users and understand what they want, look into feedback, you can improve the application way, way, way more.

> You don't have to be absolutely perfect to win. You just need to be good enough and being consistent about it.

> Pre-training is encoding statistical information about language. But as users, we don't touch pre-training at all—it's done for us. Post-training is where the big differences happen now.

> Data preparation for RAG is where the biggest performance gains come from, not agonizing over what vector database to use.

> CS is not about coding. Coding is just a means to an end. CS is about system thinking, using coding to solve actual problems. Problem solving will never go away—as AI automates more stuff, the problems just get bigger.

> AI can help automate a lot of disjointed skills, but knowing how to utilize the skills together to solve problems is hard. That's system thinking.

> We're in an idea crisis. We have all these really cool tools to do everything from scratch, but at the same time, people are somehow stuck. They don't know what to build.

> In the end, nothing really matters. In a billion years, none of us will exist. Whatever messy things or crazy things we do, no one will remember. It sounds scary but it's very liberating—it just allows me to say, let's just try things out.

---

## When to Consult

- When you're building AI products and not sure whether to chase the latest framework/model or focus on fundamentals
- When your RAG solution isn't performing well and you're debating which vector database to switch to
- When deciding whether to invest in comprehensive evals or ship new features—need ROI framework for evals
- When trying to measure productivity improvements from AI tools (coding assistants, chatbots, etc.) and struggling to show value
- When designing organizational structure for AI teams and figuring out how engineering/product/data should work together
- When choosing between building in-house models (ML engineering) vs using existing models (AI engineering)
- When stuck on AI strategy—top-down (executives pick use cases) vs bottom-up (let smart people experiment)
- When employees don't know what AI products to build despite having powerful tools available
- When evaluating the economics of AI vendors (data labeling companies, post-training services, etc.)
- When thinking about multimodal AI products (voice, video) beyond text-based applications
