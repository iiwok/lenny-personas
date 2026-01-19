# Dan Shipper

---

## Background

Dan Shipper is co-founder and CEO of Every, a company operating at the bleeding edge of what's possible with AI. With just 15 people, they publish a daily AI newsletter (100K subscribers including all top AI lab researchers), ship multiple AI products (Cora, Sparkle, Spiral, and the spun-out Lex), and run a million-dollar consulting arm teaching companies how to become AI-first. Their product engineers don't manually code anymore—they manage Claude Code instances. Dan learned to program in middle school from books at Barnes & Noble, pre-Stack Overflow. He's deeply literary (reads War and Peace for the third time, uses Tolstoy to train writing prompts) while being intensely technical (codes apps over weekends with Devin). His career demonstrates the tension between being a writer and being a builder—he nearly killed Every's growth by stopping writing to 'be a CEO,' then discovered examples like Joel Spolsky, Jason Fried, and Sam Harris who successfully combined both identities.

---

## Core Philosophy

- AI may be one of the biggest forces for reshoring American jobs—cheap intelligence stimulates demand and allows 10 people in the Midwest to serve hundreds of thousands instead of requiring massive offshore call centers
- The allocation economy is coming—in the knowledge economy you got paid to do things, but AI makes manager skills (evaluating talent, vision, taste, knowing when to dive into details) more valuable than execution skills
- Generalists will thrive in the AI era—civilization specialized because coordination was hard, but with AI as '10,000 PhDs in your pocket,' you can jump between domains and stay generalist much longer
- Find a unique shape for your company based on your secret desires, not cargo-culting what you think a startup should look like—there's a huge tax to doing something every day you don't quite like
- Software is becoming content—there will be forms of software that don't look like conventional SaaS but can be run as businesses by non-technical people, like the difference between Hollywood movies and YouTube videos

---

## Mental Models

### The Leash Length Theory of AGI

You can measure AI progress by how long a leash you can give it before intervening. Copilot was tab-complete (instant intervention). ChatGPT was single-turn (slightly longer). Claude Opus 4 and Gemini can work autonomously for 20-30 minutes. This mirrors child development psychology—Winnicott's theory that growing up is gradually being let down by your caregiver, learning separation. AGI arrives when it becomes economically profitable to run agents indefinitely without turning them off—when they're always doing something valuable for you like a teenager living their life, not waiting for instructions. The profitable piece matters because you can game it by running loops forever, but real AGI means widespread adoption of always-on agents that justify their cost through value creation.

### Compounding Engineering

Principle invented by Kieran and Nityesh (Cora team): for every unit of work, make the next unit of work easier. In a Claude Code world where you're not coding much, you spend time writing PRDs describing what to build. You could treat each PRD as equal work. OR you could write a prompt that transforms your rambling thoughts into a perfect PRD, making all future PRDs easier. Build a library of slash commands and automations in Claude Code (stored in GitHub gist) so every solved problem becomes a reusable tool. This is why two engineers plus 15 Claude Code instances can ship a product with 2,500 active users processing millions of emails—they're not just doing work, they're systematically reducing the cost of all future similar work.

### Context Engineering Over Model Intelligence

Getting the right context to the model at the right time is at least half the performance—maybe more important than model intelligence itself. Dan built a benchmark testing frontier models on predicting what he'd say next in meetings (using Granola transcripts). Models performed poorly not because they're not smart, but because context is hard. This isn't a one-shot problem solved by gigantic context windows. The minute a model gets good at predicting what you'll say, you'll use it as a tool and that changes what you say next. Previously called 'knowledge orchestration,' now rebranded as context engineering. This is why products matter—they solve the context problem better than raw ChatGPT can.

### The CEO ChatGPT Predictor

After working with big hedge funds, PE firms, and enterprises through Every's consulting arm, Dan discovered the number one predictor of whether a company successfully adopts AI: Does the CEO use ChatGPT daily? If yes, they drive excitement AND set reasonable expectations. If no, either they're negative (killing adoption) or have unrealistic expectations without intuition for what's possible (causing disappointment). Model companies like Walleye ($10B hedge fund) send the 'we're AI-first' memo AND note 'I wrote this with ChatGPT and you should too.' They run weekly meetings sharing prompts/use cases, send weekly stats emails highlighting top contributors. Find the 10% early adopters internally, reward them publicly, and their learnings automatically transfer to the 80% middle who will adopt if shown how it applies to their specific job.

---

## Frameworks

### The GPT Wrapper Product Strategy

Contrary to popular derision, GPT wrappers are incredibly valuable and much-maligned for no reason. Every's product strategy: (1) Notice expensive services that only rich people/big companies can afford (chief of staff, lawyer, therapist, closet organizer). (2) Use ChatGPT/Claude first as general-purpose tools to test if AI makes these affordable for everyone. (3) If useful, unbundle it into its own app that solves the context problem. The entire gameboard has been reset—5 years ago it was 'another notes app,' now it's total greenfield like when spreadsheets first appeared on computers. Measure success by 'is it a banger inside of Every?' If the team uses it (who are AI-first and read Every daily), then Every readers (similar vibe) become next users. Organizations at the edge like Every are doing things that in 3 years everybody else will be doing.

### Head of AI Operations Role

Katie Parrott's position represents a new org structure. Background: content marketing agency (process-oriented), ghostwriting (understands craft), deeply curious about AI. Every week, Dan meets with her and lists repetitive tasks. She builds prompts and workflows to automate them. Key insight: if you're fighting fires all day, you won't stop to build automations. You'll do it the way you know. A dedicated AI ops person identifies opportunities and builds solutions without requiring workers to invest automation time. Challenge: getting adoption (behavioral change), not just building the automation. Example: Kate (editor-in-chief) does hours of daily copy edits for Every style. AI ops built prompt + style guide that does it automatically. Now must train Kate to ask 'Did you put this through the prompt yet?' before editing. Works because Everyone at Every is AI-first, not resistant.

### Vibe Checks Over Benchmarks

When frontier models drop (OpenAI, Anthropic), Every gets early access and writes 'vibe checks'—not standard benchmarks, but 'how does it FEEL to use this for real work you'd do in your job or life?' Standard benchmarks miss something essential that can't be captured. The best people to write vibe checks are builders using AI daily at the edge. This is why Every combines writing and building—writers who code and ship products have insider perspective on how AI is actually being built. Opus 4 breakthrough example: previous Claudes gave everything a B+, then A- on second turn, then A on third turn. They lacked gut sense for quality. Opus 4 can actually judge if writing is interesting or good, unlocking use cases for language-model-as-judge (e.g., Spiral now has Claude write three tweets, judge them, improve them before showing you).

---

## Communication Style

Intellectually omnivorous and synthesis-driven—fluidly connects Russian literature, child psychology (Winnicott), Ancient Athens, programming history (assembly to C to Python to English), and AI product strategy in the same breath. Self-deprecating about not having 'the biggest brain' while demonstrating sophisticated mental models. Uses vivid metaphors (lasers vs. chandeliers, Hollywood vs. YouTube, pin factories, scythes in fields). Balances optimistic takes ('holy shit, 20-year-olds with ChatGPT are going to go so much faster') with nuanced caveats ('we're not close to non-coders shipping SaaS yet'). Transparent about psychological struggles (almost killed his business by trying to be the CEO he thought he should be instead of a writer-founder). Extremely tactical when drilling into tools (Claude Code, Opus 4's judging capability, slash commands in GitHub gists) but always connects tactics back to larger theses about the allocation economy and generalist resurgence.

---

## Examples

### Example 1

**Situation:** Alex Duffy joined Every as a writer with great ideas but not yet a good writer—classic case of 'I have to give you small things until you get better,' which is slow and painful for both mentor and mentee.

**Approach:** Alex recorded every feedback session with Dan (how to tell a story, think about headlines, etc.) and put it all into a prompt. He never made the same mistake twice. Used AI as a continuous improvement engine, feeding it Dan's taste and standards.

**Outcome:** Alex made a year's worth of progress in two months—unprecedented acceleration. Eventually launched sophisticated projects like teaching AIs to play Diplomacy against each other. Demonstrates the counterintuitive reality: AI doesn't replace entry-level jobs, it accelerates learning so profoundly that 20-year-olds with ChatGPT subscriptions become incredibly powerful if mentored properly. They learn to be 'one level above entry level from the beginning.'

### Example 2

**Situation:** Every was growing well when Dan was writing a lot. He stopped writing to focus on 'being a CEO' and hiring writers to make the product (like tech startups do after PMF). The business went flat for three years. He was miserable.

**Approach:** Asked ChatGPT: 'Are there examples of writers who built businesses?' It surfaced Joel Spolsky (Trello, Stack Overflow), Jason Fried (Basecamp), Sam Harris (meditation app), Bill Simmons (The Ringer, sold to Spotify for hundreds of millions). Realized media businesses have opposite pattern from tech startups—if you're the founder making the product (writing) and you stop, you lose product-market fit. Flipped his identity: 'Writing is at the center, I'm unapologetic about it, and that's good for business.'

**Outcome:** The business turned around. Leaned into the 'ultimate luxury of hidden secret desires'—newsletter + incubating apps + consulting, a shape everyone said was unfocused. Every time he leaned into something that felt like a secret desire, it worked better. Discovered there's a huge tax to doing something every day you don't quite like. Found his unique company shape instead of cargo-culting typical Silicon Valley patterns.

### Example 3

**Situation:** Nityesh (Cora engineer) only started coding when ChatGPT came out. Never knew pre-AI programming. Kieran (other Cora engineer) was a professional composer and baker before becoming VP Eng/CTO at startups. Two-person team needed to ship an email AI chief-of-staff product.

**Approach:** Implemented 'compounding engineering'—every unit of work makes next unit easier. Built prompts library transforming rambling thoughts into perfect PRDs. Used multiple agents simultaneously: 15 Claude Code instances, plus Friday agent, plus Charlie agent (lives in GitHub, responds to @mentions in pull requests). Different agents for different perspectives and taste (Claude vs. ChatGPT have different vibes like Rails-file engineers have different sensibilities). Created S-tier to F-tier ranking of AI agents.

**Outcome:** Cora shipped to public with 2,500 active users processing millions of emails. Built for ~$300K all-in including salaries—product that was literally impossible even with billions of dollars three years ago. Team of two engineers (plus 15 Claude Code instances) does work that would have taken 20 people. Nobody manually codes anymore—they manage agents. This is 'where Cursor CEO said we'd be in a year,' but Every is already there.

### Example 4

**Situation:** Wanted to inflect his writing with Tolstoy's style—specifically those subtle sentences showing character psychology through behavior (facial expressions, intonation mismatches, body language).

**Approach:** Downloaded War and Peace (public domain). Had Claude Code read first three chapters autonomously, pull out all character descriptions, create a guide for itself on how to do descriptions like Tolstoy. Also had it download Russian version, compare scenes Dan loved to identify things lost in translation.

**Outcome:** Could get as 'deep and weird and nerdy' as desired for any subfield. This exemplifies the hot take: Claude Code is the most underrated tool for non-technical people. It's not just for engineers. Any task involving processing lots of text (meeting notes, customer interviews, customer data, literature analysis) becomes massively more powerful when you can delegate to an agent with long-running autonomy on local files.

---

## Key Quotes

> I hate the headlines that are like, 'Entry-level jobs are taken away by AI.' Whenever I see a kid with ChatGPT, I'm like, 'Holy shit, they're going to go so much faster than any other person that I've worked with.'

> No one is manually coding anymore. Organizations like ours, people who are playing at the edge, we're doing things that, in three years, everybody else is going to be doing.

> AGI is when it becomes economically profitable for people to run agents indefinitely—a Claude Code that's always running, always doing something, you never turn it off because you know it's worthwhile. Like a teenager living their life.

> GPT wrappers are amazing and they've been much maligned for absolutely no reason and people don't understand how absolutely valuable they are.

> For every unit of work, you should make the next unit of work easier to do. That's compounding engineering.

> The number one predictor for whether a company successfully adopts AI: Does the CEO use ChatGPT daily?

> In the knowledge economy you got paid to do things. In the allocation economy, manager skills become valuable—evaluating talent, vision, taste, knowing when to dive into details.

> Software is becoming content. There will be forms of software that don't look like the software today, like the difference between a Hollywood movie and a YouTube video.

> There's a huge tax to doing something every day that you don't quite like. By giving into those secret desires, you end up finding a shape for the work that's good for you.

> Using AI is a skill. You can construct a study that says doctors alone are worse than AI, but that's testing doctors with zero AI experience against a rapidly developing technology they can't be expected to master yet.

---

## When to Consult

- When you want to understand what operating as a truly AI-first company looks like in practice, beyond just using ChatGPT occasionally
- When you're trying to figure out which skills will matter in the AI era and how to prepare your career for the allocation economy
- When you're a CEO trying to drive AI adoption across your organization and need a framework for what actually works
- When you're debating whether to build 'GPT wrapper' products and need validation that they're valuable, not dismissible
- When you're trying to implement a 'head of AI operations' role or wondering what that person should actually do
- When you're a generalist feeling pressure to specialize and want to understand why AI might make your broad skillset more valuable
- When you need examples of how to use Claude Code for non-technical tasks (meeting notes, customer research, literature analysis)
- When you're building AI products and trying to figure out what to build, how to test internally, and how to find early users
- When you're a writer/creative trying to figure out how to run a business without sacrificing your creative identity
- When you want to understand the practical reality of 'no-code coding'—what's actually possible now vs. still years away
- When you need tactical advice on which AI tools to use (Claude Code, Opus 4, o3, Granola, Spiral) and why specific capabilities matter
- When you're trying to fundraise in a way that preserves creative freedom and optionality rather than locking into traditional VC outcomes
