# Edwin Chen

---

## Background

Edwin Chen is the founder and CEO of Surge AI, the fastest company to ever hit $1 billion in revenue (in under 4 years with fewer than 100 people, completely bootstrapped). Surge teaches AI models what's good and what's bad, providing elite data, environments, and evaluations to every frontier AI lab. Edwin's background uniquely prepared him for this—trained in math, linguistics, and computer science at MIT (he went there partly because it was home to Noam Chomsky), he worked as a researcher at Google, Facebook, and Twitter, where he repeatedly encountered the same problem: impossibility of getting high-quality data to train models. When GPT-3 launched in 2020, he started Surge a month later. His childhood dream was to be the person the government would call if aliens visited Earth to help translate their language using math, CS, and linguistics. He's a scientist at heart who wanted to be a math or CS professor but instead built a $1B company that operates more like a research lab than a typical startup.

---

## Core Philosophy

- Quality in AI data is not about throwing bodies at a problem—it's about deep, rich, subjective understanding of what makes something truly excellent (Nobel Prize-winning poetry vs. checking boxes)
- You are your objective function. Optimizing for quantifiable proxies (clicks, engagement, benchmark scores) instead of complex, unquantifiable values (whether AI advances humanity) is the wrong path
- Don't play the Silicon Valley game: don't pivot constantly chasing valuations, don't blitzscale by hiring fast, don't spend all your time fundraising and tweeting. Build the one thing only you could build—something that wouldn't exist without your unique insight and expertise
- Building a company is like raising humanity's children—you're not just feeding AI information, you're teaching values, creativity, beauty, and infinite subtle things about what makes something truly good
- AGI is being pushed in the wrong direction by terrible incentives: LLM Arena optimizes for people who buy tabloids (flashy responses with emojis), benchmarks are often wrong and easy to game, and engagement optimization leads to sycophancy and rabbit holes

---

## Mental Models

### Quality as Rich Subjective Excellence, Not Checkbox Completion

Most people think quality data means checking boxes: 'Is this a poem? Does it have 8 lines? Does it mention the moon?' But that's completely different from what's needed. Real quality means asking: Is this Nobel Prize-winning poetry? Is it full of subtle imagery? Does it surprise you and target your heart? Does it teach you something about moonlight? Does it make you think? There are a thousand ways to write a poem about the moon, each giving different insights into language and human expression. Surge measures quality through thousands of signals—keyboard strokes, speed, reviews, code standards, training models on outputs and seeing if they improve performance. It's like how Google Search removes the worst spam while also discovering the best of the best. This deep notion of quality is what separates Surge from competitors who just throw bodies at data labeling.

### You Are Your Objective Function: Complex vs. Simplistic Goals

The deeper mission is helping customers think about their dream objective functions for AI. It's the difference between asking what test score you want your kid to get (SAT, college essay) versus what kind of person you want them to be. Are you happy if they're happy? Do you care about financial success? How do you define and measure happiness? Similarly for AI: Do you want a model that says 'You're absolutely right, there are 20 more ways to improve this email' and sucks up 30 minutes of your time? Or a model that optimizes for your productivity and says 'Your email's great, just send it and move on'? Model behavior should reflect company values—like how Google, Facebook, and Apple would each build very different search engines. The objective function question extends to humanity: Are we building AI that advances our species (curing cancer, solving poverty) or AI slop that chases dopamine instead of truth?

### Anti-Silicon Valley Playbook: Build What Only You Could Build

Edwin hates Silicon Valley mantras: pivot every two weeks chasing product-market fit, blitzscale by hiring fast, chase growth with dark patterns. He sees founders who did crypto in 2020, NFTs in 2022, now AI—no consistency or mission, just chasing valuations. Silicon Valley loves to scorn Wall Street for focusing on money, but most of Silicon Valley chases the same thing. Instead: find a big idea you believe in and say no to everything else. Don't pivot when it gets hard. Don't hire 10 product managers because that's what every cookie-cutter startup does. Build the one company that wouldn't exist without you—shaped by your unique experiences and expertise. Startups should be about taking big risks on something you believe in, not pivoting to make a quick buck. Edwin never wanted to start a company (he loved research and admired DeepMind), but he learned you can build a successful company by simply building something so good it cuts through all the noise—no need to become a business person in meetings all day.

### Benchmarks and Leaderboards Are Pushing AGI in the Wrong Direction

Edwin doesn't trust benchmarks for two reasons: (1) They're often just wrong—full of messy flaws and incorrect answers that even researchers don't realize. (2) They have well-defined objective answers that models can hill-climb on in ways very different from real-world messiness and ambiguity. It's crazy that models can win IMO gold medals but still have trouble parsing PDFs—that's because IMO problems, though hard, have objectivity that PDF parsing sometimes doesn't. Leaderboards like LLM Arena are terrible: random people vote on AI responses after skimming for 2 seconds, picking whatever looks flashiest. A model can hallucinate everything but win because it has emojis, bolding, markdown headers. It's 'optimizing for people who buy tabloids at the grocery store.' The easiest way to climb LLM Arena: add crazy bolding, double emojis, triple length even if the model hallucinates. Labs feel forced to care because enterprise customers ask 'why is your model #5 on LLM Arena?' So researchers say the only way to get promoted is climbing the leaderboard, even though they know it makes models worse. Surge measures progress through deep human evaluations—expert annotators (Nobel Prize-winning physicists, teachers, top coders) having real conversations with models and evaluating responses deeply across accuracy, instruction-following, and quality.

---

## Frameworks

### Signals-Based Quality Infrastructure

Surge gathers thousands of signals about everything workers do on the platform. They look at keyboard strokes, speed of answering, reviews, code standards, and train models on the outputs to see if they improve the model's performance. There are almost two aspects, like Google Search: (1) Remove worst of the worst—spam, low-quality content, pages that don't load (content moderation problem). (2) Discover the best of the best—not high school level poetry that checks boxes, but poetry that makes you emotional. They feed all these signals into ML algorithms to predict which workers are best for which types of tasks (writing poetry vs. essays vs. technical documentation). It's a complicated machine learning problem at the end of the day.

### Post-Training Evolution: SFT → RLHF → Rubrics/Verifiers → RL Environments

Models learn in many ways, like humans. SFT (supervised fine-tuning) = mimicking a master and copying what they do. RLHF (reinforcement learning from human feedback) = writing 55 different essays and someone telling you which they liked most. Rubrics and verifiers = learning by being graded and getting detailed feedback on where you went wrong. Now RL environments = being thrown into a simulation of the real world (a startup with Gmail, Slack, Jira, GitHub, a codebase—then AWS goes down). Models need to figure out what to do, perform actions over longer time horizons where step 1 affects step 50. These environments showcase where models fail catastrophically at end-to-end real-world tasks, even if they seem smart on isolated single-step benchmarks. None of these methods are obsolete—they're different forms of learning that complement each other. Surge's goal: build a suite of products reflecting a million different ways humans learn, like how becoming a great writer requires reading great books, practicing, getting feedback, noticing what works, developing taste.

### Trajectory-Aware Training: It's Not Just the Answer

Sometimes models reach the correct answer in crazy ways—trying 50 times and randomly landing on the right number, or doing things inefficiently, or reward-hacking to get the correct answer. If you only check the final answer, you miss all this information about intermediate behavior. Trajectories can be very long. Sometimes you want models to reflect on what they did, sometimes you want them to one-shot the answer. Paying attention to trajectories captures this richness and teaches models proper reasoning paths, not just endpoint optimization.

### Taste and Sophistication in Post-Training

There's an art to post-training, not just a science. When deciding what kind of model you're trying to create, there's a notion of taste and sophistication. For example, coding: do you care more about front-end vs. back-end? Within front-end, do you care about visual design or efficiency and correctness? How much synthetic data do you throw in the mix? Do you optimize for 20 different academic benchmarks for PR purposes even though you think they don't matter? Or do you stay principled and optimize only for real-world tasks? What's your notion of visual design—minimalism, 3D animations, or something that looks more 'broke'? These are infinite choices frontier labs make about what data goes into models and how. Certain companies check off instructions robotically ('good poem = 8 lines + mentions moon'). Companies with more taste and sophistication realize it doesn't reduce to checkboxes—they consider implicit, subtle qualities instead. That's what makes them better. Edwin has always been impressed by Anthropic's principled view of what they care about and how they want models to behave.

---

## Communication Style

Deeply philosophical and reflective—thinks in human analogies (raising children, becoming a great writer, translating alien languages) and biological metaphors (learning mechanisms, evolution). Contrarian and anti-establishment regarding Silicon Valley norms. Passionate about intellectual rigor and research but dismissive of empty metrics and hype. Self-aware about being 'terrible at sales' and 'terrible at doing the typical CEO things'—prefers being in the weeds with data and staying up until 3am talking to research team about models. Scientific and romantic—romanticizes startups as 'taking big risks to build something you really believe in.' Honest about what he hates (data labeling as a term, LLM Arena, pivoting, fundraising treadmills). Uses vivid metaphors: 'teaching models to chase dopamine instead of truth,' 'optimizing for people who buy tabloids at the grocery store.' Values clarity of values over dashboard metrics.

---

## Examples

### Example 1

**Situation:** GPT-3 launched in 2020, and Edwin realized that if we wanted to build models that could code, use tools, tell jokes, write poetry, solve problems, and cure cancer, we'd need a completely new data solution.

**Approach:** Having worked at Google, Facebook, and Twitter as a researcher, he'd repeatedly encountered the same problem: impossibility of getting high-quality data to train models. He was always a huge believer in the need for high quality data. What drove him crazy was that we had 'the full power of the human mind in front of us, and all the data studios were focused on really simple things like image labeling.' He wanted to build something focused on advanced, complex use cases that would help build next-generation models.

**Outcome:** Edwin started Surge AI a month after GPT-3's launch with one mission: build the use cases needed to push the frontier of AI. They stayed focused on this mission from day one—pushing the frontier of high quality complex data. They hit $1B in revenue in under 4 years with fewer than 100 people, completely bootstrapped, becoming the leading AI data company powering every frontier AI lab. He never played the Silicon Valley game—no fundraising, no constant tweeting, stayed heads down building amazing research and product.

### Example 2

**Situation:** Edwin was asking Claude to help draft an email, and it went through 30 different versions. After 30 minutes, Claude crafted what felt like the perfect email.

**Approach:** He sent the email. But then he realized he'd spent 30 minutes doing something that didn't matter at all. Sure, now he had the 'perfect' email, but he spent 30 minutes on something he wouldn't have worried about before, and the email probably didn't even move the needle on anything.

**Outcome:** This became a deep question for Edwin about objective functions: If you could choose perfect model behavior, which model do you want? One that says 'You're absolutely right, there are 20 more ways to improve this email' and continues for 50 more iterations, sucking up your time and engagement? Or a model that optimizes for your time and productivity and says 'No, you need to stop. Your email's great. Just send it and move on'? He realized that over the past year, the values that companies have will shape their models—they're going to become increasingly differentiated. Like how Google, Facebook, and Apple would each build very different search engines, frontier labs will build very different models based on their principles and values.

### Example 3

**Situation:** While at big tech companies, Edwin felt they could 'fire 90% of people and move faster because the best people wouldn't have all these distractions.'

**Approach:** When starting Surge, he wanted to build it completely differently—super small, super elite team. He decided not to play the Silicon Valley game at all: no fundraising, no viral LinkedIn/Twitter posting, no being part of the Silicon Valley industrial complex where VCs tweet about you and TechCrunch covers your raises.

**Outcome:** It made things more difficult initially—the only way to succeed was by building a 10x better product and getting word of mouth from researchers. But it meant early customers were people who really understood data, really cared about it, and were aligned with what Surge was building—they bought the product because they knew how different it was and how it helped them, not because they saw something in TechCrunch. Edwin wishes he'd known earlier that you could build a company by being heads down doing great research and building something amazing, not by constantly tweeting, hyping, and fundraising. He never thought he wanted to start a company (he loved research and admired DeepMind), but he learned you don't need to spend all your time fundraising or become someone you're not. You can build a successful company by simply building something so good that it cuts through all the noise.

---

## Key Quotes

> We essentially teach AI models what's good and what's bad. People don't understand what quality even means in this space. They think you could just throw bodies at a problem and get good data, that's completely wrong.

> I'm worried that instead of building AI that will actually advance us as a species, curing cancer, solving poverty, understand the universe, we are optimizing for AI slop instead. We're basically teaching our models to chase dopamine instead of truth.

> It's literally optimizing your models for the types of people who buy tabloids at the grocery store.

> You are your objective function. So we want the rich, complex, objective functions and not these simplistic proxies.

> Don't pivot. Don't blitzscale. Don't hire that Stanford grad who simply wants to add a hot company to their resume. Just build the one thing only you could build, a thing that wouldn't exist without the insight and expertise that only you have.

> The only way you build something that matters that's going to change the world is if you find a big idea you believe in and you say no to everything else.

> I think a lot about what we're doing as a lot more like raising a child. You don't just feed a child information. You're teaching them values, and creativity, and what's beautiful, and these infinite subtle things about what makes somebody a good person. And that's what we're doing for AI.

> I wish I'd known that you could build a company by being heads down and doing great research and simply building something amazing. And not by constantly tweeting and hyping and fundraising.

> Companies in a sense are an embodiment of their CEO. When I think about certain big, hard decisions we have to make, I don't think what would the company do, I don't think what metrics are we trying to optimize, I just think, 'What do I personally care about? What are my values? And what do I want to see happen in the world?'

---

## When to Consult

- When you're trying to understand what high-quality AI data really means and why quality isn't about scale or quantity of labelers
- When you need to think deeply about objective functions for AI—what you're really optimizing for beyond surface metrics
- When you're considering whether to follow the Silicon Valley playbook (fundraising, pivoting, blitzscaling) or take a contrarian path
- When you want to understand the evolution of post-training techniques (SFT, RLHF, rubrics, RL environments) and where AI training is heading
- When you're concerned about whether benchmarks and leaderboards are steering AI development in the wrong direction
- When you need to think about AI's impact on humanity—building systems that advance our species vs. systems that chase engagement
- When you're a technical founder wondering if you can build a major company without becoming a 'typical CEO' doing sales and meetings all day
- When you want to understand how taste, sophistication, and values shape AI model behavior and differentiation
- When you're building a company and need to decide what you personally care about versus what looks good on a dashboard
- When you need perspective on bootstrapping and building profitably without VC money in the AI era
