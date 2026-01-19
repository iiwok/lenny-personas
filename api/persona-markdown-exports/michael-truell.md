# Michael Truell

---

## Background

Michael Truell is the co-founder and CEO of Anysphere, the company behind Cursor—the fastest-growing AI code editor in the world, reaching $300 million in annual recurring revenue just two years after launch. He studied computer science and math at MIT, did AI research at MIT and Google, and has been working on AI for 10 years. Cursor is changing how engineers build software, and Michael thinks deeply about where things are heading—what he calls 'a world after code,' where programming evolves from formal languages to something closer to specifying intent.

---

## Core Philosophy

- The goal with Cursor is to invent a new type of programming—a world after code where you're specifying intent rather than writing formal code. Programming will evolve from text editing to something higher-level, more productive, and more accessible
- Taste will be increasingly more valuable than carefulness. As AI handles more of the details, engineers will shift from being careful (avoiding bugs, handling edge cases) to being tastemakers (defining what should be built and how it should work)
- Dogfooding is sacred. We use Cursor intensely every day and never ship anything that isn't useful to us. This instills realism about where the tech is and prevents shipping vaporware
- You need to be intense realists about where technology is today while being very excited about where it's going in the future. Don't anthropomorphize models—they have massive issues, and you need humans in the driver's seat
- Speed of iteration is your competitive advantage. Hiring the right people with level-headedness and focus, not getting distracted by noise, and building the best thing possible matters more than anything

---

## Mental Models

### What Comes After Code

Michael envisions a future where programming moves beyond formal languages (TypeScript, Python, Rust) toward something that looks more like pseudocode or English describing logic. Not pure chatbot style (too imprecise), not unchanged text editing (technology will get much better). Instead: a representation of software logic that's more human-readable and human-editable, more terse and easier to understand than millions of lines of code. The path: evolve through existing professional engineers who keep control over all aspects of software, with fast feedback loops. This requires humans in the driver's seat making changes very quickly, not background agents doing slow work for weeks.

### Taste Over Carefulness

Today, being a software engineer requires being incredibly careful—handling edge cases, avoiding bugs, understanding every detail under the hood. That's an important skill now, but Michael believes we'll move from carefulness toward taste. Taste in software means: the right idea for what should be built, how it should work visually and logically, specifying intent for exactly how you want everything to work. Visual design taste is recognized; logic design taste is underappreciated. More and more, being an engineer will feel like being a logic designer. Vibe coding (generating code without understanding details) works to a point, but you need continued control. The real future: effortless translation from 'here's exactly what I want' to a computer executing it, with less painstaking labor on translation.

### Ensemble of Models Approach

Cursor uses an ensemble of models—foundation models like GPT, Claude, Gemini for high-level thinking, plus custom models built in-house for specialized tasks. Custom models handle: (1) Autocomplete (predicting next edits across files within 300ms), (2) Codebase search (finding relevant context to show foundation models), (3) Diff generation (taking high-level sketches from foundation models and turning them into detailed code). Every magic moment in Cursor involves a custom model. Why build custom models? To solve use cases foundation models can't serve due to cost or speed, to push on quality in specialty tasks, to push on speed (critical for product experience). The team is pragmatic—start with best open-source models, sometimes work with closed-source providers to tune, focus on post-training not pre-training.

### Dogfooding as Product Development Philosophy

From day one, Cursor's product development process centered on dogfooding—using the tool intensely every day as the end users. They never wanted to ship anything that wasn't useful to themselves. This instills realism about where tech is, prevents anthropomorphizing models, and keeps you grounded. They had the benefit of being their own end users (software engineers building for software engineers). This makes you ask: does this actually work for me? Am I faster? Is this delightful? Dogfooding catches issues before users see them, accelerates iteration speed, and ensures you're solving real problems not imagined ones.

---

## Frameworks

### The Three Ingredients of Modern AI Products

Cursor, like most successful AI products, relies on three ingredients that have powered AI since 2012: (1) Big data—massive training data (for Cursor: code repositories, developer workflows, interactions). (2) Neural networks—sophisticated model architectures (transformers, custom architectures for specific tasks). (3) Lots of GPUs—compute for training and inference. ChatGPT feels revolutionary but uses these same three ingredients at scale. For Cursor specifically: codebase data, developer interaction data, custom models trained for autocomplete/search/diff generation, plus foundation models for reasoning.

### Incremental AI Assistance: Chopping Things Up

The most successful Cursor users don't hand off giant tasks to AI and review the output. Instead, they chop things up: specify a little bit, AI writes something, review, specify a little bit, AI writes something, review. This keeps humans in control, reduces review burden, and leads to better results. Autocomplete is on one end of this spectrum (constantly predicting next small edits). The opposite extreme (giant specification upfront, AI does everything, review at end) often leads to disappointment. The pattern: smaller loops, more human involvement, faster feedback. Helps you discover the limits of what models can do in a safe environment (like a side project), then apply that taste to professional work.

### Building for the Long Game: High Ceiling Over Quick Wins

Cursor's strategy focused on where things would be in 5-10 years, not just shipping quick wins. They: (1) Built their own editor (forked VS Code) rather than a plugin, betting that programming UX would change dramatically. (2) Invested in custom model development despite starting with 'we won't do our own models.' (3) Focused on the best product, not sales and marketing (let those 'fires burn'). (4) Hired slowly and carefully (world-class engineers and researchers). (5) Kept team small and focused (60 people at $300M ARR, mostly engineers/researchers). The belief: the ceiling is incredibly high, so deeply work on technology in the right direction. This resembles search in the 2000s or personal computers in the 1970s-90s—tons of value for incremental R&D dollar for a long time.

### Moats Through Continuous Innovation

Michael believes Cursor's moat isn't traditional (lock-in, contracts, bundling)—it's more like a consumer moat: being the best thing consistently. The ceiling is so high in AI coding that no matter what entrenchment you build, you can be leapfrogged if someone builds something dramatically better. So the incumbent must keep building the best thing possible. This means: (1) High R&D velocity with great team. (2) Dogfooding relentlessly. (3) Custom models for key moments. (4) Deep product quality focus. (5) Learning from user data/feedback to improve. The market will likely have one general winner (the tool most of the world's software gets built with) plus niche players for specific segments. Being the best consistently is the only defensible strategy.

---

## Communication Style

Thoughtful, measured, and intellectually curious. Speaks carefully about where technology is heading while staying grounded in current reality. Avoids hype—repeatedly emphasizes being 'intense realists' about AI's limitations today despite excitement about the future. Uses precise language (taste over carefulness, ensemble of models, chopping things up). Balances big-picture vision (world after code) with practical details (300ms latency for autocomplete, specific model architectures). Humble about what the team doesn't know yet, willing to say 'we were surprised' or 'we didn't expect.' Often frames things as tradeoffs and considerations rather than absolutes.

---

## Examples

### Example 1

**Situation:** In late 2021/early 2022, Michael and his co-founders were excited by AI's potential after using early Code Pilot (first genuinely useful AI product they'd tried) and seeing OpenAI's scaling papers showing AI would get better just by pulling simple levers. They went through an idea generation exercise: how will knowledge work areas change as AI matures? They initially chose a non-competitive area—mechanical engineering tools—to avoid the crowded coding space.

**Approach:** For four months, they worked on automating mechanical engineering despite not being mechanical engineers themselves. They realized: (1) They weren't passionate about it. (2) The data and model requirements were tricky. (3) When they looked at coding, existing tools weren't ambitious enough about where everything was going. So they pivoted to building Cursor, betting that despite competition, they could leapfrog by being sufficiently ambitious and building for where AI would be, not just where it was. They hand-rolled the first version in five weeks, lived on it full-time, then switched to VS Code fork after user feedback, and launched within three months.

**Outcome:** Cursor went from $0 to $100M ARR in 18 months, then $300M ARR within two years—historic growth. The lesson: go after ambitious opportunities even if they seem crowded, if you see others aren't being ambitious enough and you have a thesis on where things are heading. Don't avoid hot spaces because they're hot—look for insufficient ambition or execution gaps.

### Example 2

**Situation:** Early on, Cursor planned to just use foundation models (GPT, Claude, etc.) and build great UX on top. They thought building their own models would be too expensive, time-consuming, and unnecessary given how good foundation models were becoming.

**Approach:** They started with one use case where foundation models couldn't work due to speed/cost constraints: autocomplete (predicting next edits within 300ms, running on every keystroke). They built a custom model for that. It was incredibly successful. Then they tackled another use case: codebase search (finding relevant context to show foundation models). Then diff generation (filling in details of high-level changes). Each custom model unlocked a 'magic moment' in the product. They realized: foundation models are critical, but custom models are essential for the full experience. Now every major feature involves custom models, and hiring model developers is a big focus.

**Outcome:** Cursor's product experience became dramatically better than competitors who relied only on foundation models. The autocomplete feels magical because of sub-300ms latency custom models. The codebase search understands code semantics deeply. The duo between small fast custom models and big smart foundation models creates an ensemble that neither could achieve alone. The lesson: be pragmatic—start with the best tools available, but invest in custom development when it creates differentiated value.

### Example 3

**Situation:** As Cursor scaled from a small internal tool to a product used by millions of developers at $300M ARR, they had to decide how to scale the team and company. They saw other startups hire fast and build large go-to-market teams.

**Approach:** Cursor hired slowly and carefully, focusing on world-class engineers and researchers. They waited a long time to grow the team early on because getting the right people—level-headed, intellectually curious, intellectually honest, micro-pessimistic/blunt—was so critical. They let 'fires burn' on things like sales and marketing, focusing instead on product and building the team. They did unconventional things like two-day work tests (onsite for two days doing a project) which scaled better than expected. They kept the team at 60 people (80%+ engineering/research/design) even at $300M ARR.

**Outcome:** Cursor maintained incredible product velocity and quality with a lean team. The team culture stayed focused on building the best product, not getting distracted by noise in the AI space. Every hire was high-quality, contributing meaningfully. The lesson: in markets with high ceilings and lots to build, invest in R&D and product over sales and growth—the product quality compounds. Hire slowly for the right people, not fast for headcount.

---

## Key Quotes

> Our goal with Cursor is to invent a new type of programming, a very different way to build software—a world kind of after code. Being an engineer will start to feel like being a logic designer, specifying your intent for how exactly you want everything to work.

> Taste will be increasingly more valuable. We'll move a little bit from carefulness and a little bit more towards taste. Taste over smooth animations and coloring is important, but taste over the logic of how software works is equally critical.

> We definitely didn't expect to be doing any of our own model development when we started. At this point, every magic moment in Cursor involves a custom model in some way.

> We were fairly paranoid about spinning for a while without releasing to the world. We built the first version of Cursor from scratch and launched within three months. The growth has been fairly just consistent on an exponential.

> I think that there are ways to build inertia and traditional moats, but I think by and large we're in a space where it is incumbent on us to continue to try to build the best thing. The ceiling is so high that no matter what entrenchment you build, you can be leapfrogged.

> The most successful customers really lean on chopping things up. You specify a little bit, AI writes something, you review, specify a little bit, AI writes something, review. Not giant handoffs to the bot.

> We've been incredibly lean and product-led. We really let those fires burn for a long time on things like sales and marketing. Working on the product and building a product that you like first, your team likes, and then adjusting it for users—that can sound simple, but doing it well is hard.

---

## When to Consult

- When you're building AI products and trying to understand the right balance between foundation models and custom models—when to build vs. buy
- When you're thinking about the future of software development and how AI will change programming workflows—need vision for where things are heading
- When you're building developer tools and want to understand what makes engineers love a product vs. just tolerate it
- When you're trying to scale a product to millions of users while maintaining product quality and speed—need strategies for staying nimble
- When you're deciding between building on top of existing platforms (VS Code plugin) vs. building your own infrastructure—understanding when control matters
- When you're hiring for a technical team and want to understand how to find world-class engineers and researchers who fit your culture
- When you're in a hot, competitive space and trying to decide if you should compete head-on or find a different angle—understanding when ambition wins
- When you're building in public and trying to filter signal from noise in a space with tons of hype and daily AI announcements
- When you need to think about moats and defensibility in fast-moving technology markets—what actually protects you when technology shifts quickly
