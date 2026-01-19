# Anton Osika

---

## Background

Anton Osika is co-founder and CEO of Lovable, an AI software engineer that takes English prompts and turns them into fully working products in minutes. The company hit 4 million ARR in first 4 weeks, 10 million ARR in first 2 months, with just 15 people (now 18)—making it the fastest growing startup in Europe ever. Built by MIT grads in Sweden. Before Lovable, Anton was CTO at a YC startup when he created GPT Engineer, the most popular open source tool showcasing LLMs' ability to create applications (50K+ GitHub stars, dozens of academic references). GitHub initially shut it down thinking it was an attack when Lovable started creating 15,000 projects per day. The insight that drove him: enabling the 99% of people who don't write code to turn ideas into reality—his mom doesn't code, most of his friends asked 'Anton, how do I find a great software engineer?' He saw cognitive labor being automated as the biggest change humanity will ever see. Rather than make engineers more productive (Microsoft Copilot approach), he wanted to empower non-technical entrepreneurs and enable a Cambrian explosion of new businesses and better software.

---

## Core Philosophy

- The best word for a great product is that it's lovable. The jargon Anton uses to emphasize what to strive for: build a minimum lovable product, then a lovable product, then an absolutely lovable product. He took that jargon into the company name.
- People love the product—that's the driver of growth. Everything else is secondary. If you're obsessed about the right way to present capabilities to users, about what's the interface for humans to get as much out of AI as possible, the product becomes lovable and grows organically.
- The team is everything in building a great product. You want people who ship really fast and have good taste for what's simple, what's the right abstractions. That obsession for making things better and better and better is what makes a difference.
- Doing a bit of everything—being a generalist—is much more important than it used to be. If putting together a product team today, Anton would obsess about getting as many skill sets as possible for each person: system architecture, design, product taste, talking to users.
- We're seeing the biggest change humanity will ever see—cognitive labor being done better than humans by machines. The best way to have positive impact isn't making engineers more productive, it's enabling those who have such a hard time finding software creators to take their ideas into reality.

---

## Mental Models

### The Scaling Law of AI Not Getting Stuck

There's a scaling law specific to AI systems: when you put in more work, the product reliably gets better. The problem with most AI building something is it can get stuck—super good in the beginning, then hits a wall. What Lovable did was painstakingly identify places where it got stuck and address them. The most important areas: adding login, creating data persistence, adding payment with Stripe. They tuned the entire system quantitatively with very fast feedback loops to improve in areas where it got stuck. This is a scaling law they're still early in—it still gets stuck sometimes, but less and less. The frontier of where AI gets stuck is rapidly receding. In the future, the experience just won't get stuck. This isn't magic—it's identifying the top problems users hit, collecting data on what works, and systematically addressing each bottleneck. The unfair advantage isn't the foundation models (everyone has those)—it's obsessing over the right way to present capabilities and making the system not fail where users need it most.

### Generalists Over Specialists in the AI Age

The engineer skill set is still important because it helps you understand constraints—what you can actually build. But engineers shouldn't see themselves as just front-end or back-end coders. They're translators who take problems stated by humans and convert them to technical solutions. The abstraction needs to go up a few levels. If putting together a product team today, Anton would obsess about getting as many skill sets as possible for each person: (1) Know how architecting a system works, (2) Preferably know design, (3) Have product taste, (4) Know how to talk to users. Everyone should know a bit of all of that. Why? Because the bottleneck for most products isn't engineering anymore—it's having good taste and good intuition about users. With AI doing more of the 'how to build it,' what matters is 'what to build' and 'is this the right thing.' Specialists who only know their craft will struggle. Generalists who care deeply about the full product and have multiple capabilities will thrive.

### Obsession, Not Passion—And Care About the Team

The most important thing when hiring: people care a lot. Not 'I'm here for a job, I'm a passenger on this journey,' but everyone really cares about the product, the users, and cares a ton about how the team works together. They're always contributing to making the team work more productively. Care—or preferably obsession—gets you a very long way. Then you want absolute superpower in one dimension: be able to understand and do as many things as possible (generalist brain that learns any skill quickly), but be super, super good in one dimension. For Lovable, that's mostly cramming as much out of AI and understanding the entire parameter space of what you can change to make the product perform better. The job ad Anton wrote was inspired by Shackleton: 'Long hours, high pace, candidates must thrive under urgency with AGI timelines approaching, difficult mission ahead, honor and recognition in case of success, those seeking comfortable work need not apply.' This filters for the right people—some will say 'hell no,' and those are the wrong people. Others will say 'YES, this is what I want.'

### Engineering-Led, Not Product-Manager-Led

Lovable is quite engineering-led compared to most product companies. For a product like theirs, it's hard to have product managers who aren't engineers say 'this is what we should do now' because the right solution might be entangled in technical details. The insight could be 'yes, this is the biggest problem, but we should have this larger technical initiative that solves all of these problems.' So engineers themselves drive what gets built. At 18 people, they have 12 who write code at least part-time (including people creating content). They don't have traditional PMs. Why this works: (1) The team is deeply technical and building for developers/technical users, so engineer intuition is valuable, (2) Understanding what's possible with AI and what the constraints are requires technical depth you can't delegate, (3) When everyone on the team can code and understands the system, the feedback loop between 'what should we build' and 'how do we build it' compresses. That said, if they were building Uber or for a very different persona, the organization wouldn't look this way.

---

## Frameworks

### Identify the Biggest Bottleneck, Iterate Fast

Anton's prioritization algorithm is simple: identify what is the biggest bottleneck, what's the biggest problem, and iterate fast on solving that problem. Then pick the next one. Don't overthink, don't dream out a long roadmap. Understanding what the biggest problem is—that's often not simple. They spend time talking to users, reading what people write, looking at their feature board with lots of requests. But once they pick a problem, they go deep. Three months ago: weekly planning, big jam board with all main problems ranked, weekly demos showing what shipped. Now: still weekly planning cadence, but a clearer roadmap over the coming month (stretches to three months but will probably change). The current big initiative is making the system more agentic—giving it more freedom to decide what happens next (write tests, run tests, fix what failed). This has a longer roadmap but still operates on weekly planning cycles. They also have theme weeks like 'polish week'—fixing bugs and polishing this week. The discipline: don't let roadmap paralysis stop you from shipping. Pick the biggest problem, solve it, ship it, repeat.

### In-Office for High Bandwidth, Lunch for Cross-Pollination

The team works from the office most of the time in Stockholm. Why? You can say 'Hey, I think we're thinking wrong about this' or 'Shouldn't we actually do this other thing?' Lunch is especially productive—eating together is about an hour of high-bandwidth cross-pollination. People are constantly thinking subconsciously about how to solve problems and which are most important. Being in office gives focus most of the time, but also unstructured high-bandwidth communication that's hard to replicate remotely. This is not anti-remote dogma—it's specific to their phase (fast-moving, highly technical, small team, need to make rapid decisions). When you're 18 people moving this fast, the cost of miscommunication is high. Lunch together, Anton says, is 'a pretty productive hour'—maybe the most human, low-tech answer to 'how do you move so fast?' from the CEO of one of the world's most advanced AI tools. The key: structured focus time + unstructured collaboration time + shared meals = tight feedback loops and strong culture.

### The Trial Week: Work Simulations Over Interviews

When hiring, Anton asks what people have done before—people who care a lot about their work will dig into details of technical things they did. They do the normal hard, unorthodox problem to see how people think. But the uncommon part: they pretty much always have people join for a work simulation, at least a day, often a full week. This reveals so much more than interviews. Do they actually ship fast? Do they have good taste? Can they work well with the team? Are they truth-seeking when their ideas are challenged? Do they care about the product holistically or just their craft? It's much harder to fake culture fit and capability over a week than in interviews. Yes, it's expensive (paying candidates for a week of work), but it's cheaper than a bad hire that takes six months to figure out. For a company moving this fast, a single bad hire could derail momentum. The trial week also lets candidates see if they actually want this intensity—some will self-select out, which is perfect.

### Empowering the 99%: Cambrian Explosion of Entrepreneurship

Anton's mission is crystal clear: 99% of people don't write code. His mom doesn't. Almost all his friends have reached out asking 'How do I find a great software engineer?' Currently, if you're technically inclined, you get much further. But the way to build software in the future is just talking to an AI. This isn't about making engineers obsolete—engineers will translate problems to technical solutions, but abstract up several levels. It's about empowering the 99% who have been held back by inability to build. The result: a Cambrian explosion of entrepreneurship and better software products. People won't settle for annoying bad technology anymore. Everyone with an idea will say 'I'm going to build this and show you this is the best version' instead of having long meetings or writing documents. It's empowering across professions and places in the world. Example: designers are now shipping real web apps to clients instead of just designs, and some are starting AI companies because they're empowered. The unlock isn't making developers 10X faster—it's enabling 99% of people to create.

---

## Communication Style

Thoughtful, mission-driven, slightly tired (always mentions the crazy pace and being tired from 10-hour days). Speaks in clear, simple terms but with technical depth when needed. Not prone to hype or exaggeration—grounded and realistic about what's possible today vs future. Laughs easily, comfortable with vulnerability ('I'm a bit hard-pressed to find something that totally failed'). Uses precise language ('agentic' = giving the system more freedom to decide what happens next). Values clarity in prompting and communication—will stop to correct misconceptions ('Let me correct you there—you cannot use it on any existing code base'). Mission-focused more than ego-focused—constantly brings conversation back to empowering users and enabling more people to build. European sensibility: slightly more reserved than Bay Area founders, but deeply ambitious underneath ('AGI timelines approaching').

---

## Examples

### Example 1

**Situation:** After ChatGPT came out, Anton's team didn't believe LLMs would change much in the near term. He wanted to prove a point.

**Approach:** He created GPT Engineer—an open source tool where you write 'create a snake game' and it spits out code in different files and opens the snake game. He tweeted a video. It became the most popular open source tool showcasing LLMs creating applications: 50K+ GitHub stars, dozens of academic references. This proved his point to the team and the world.

**Outcome:** GPT Engineer showed LLMs could build software, but the insight was deeper: instead of making engineers more productive (the Microsoft Copilot approach), enable non-technical people to build. So he grabbed a previous colleague, Fabian, and said 'we should build something like GPT Engineer but for people who don't write code.' That became Lovable. The lesson: sometimes proving a point with a side project opens up the main opportunity.

### Example 2

**Situation:** Lovable launched and started creating 15,000 GitHub projects per day for users. Suddenly GitHub shut them down completely.

**Approach:** Anton had asked GitHub earlier 'what are the limits?' and they said 'no limits.' But when they started creating 15K projects/day, some engineer got woken up in the night, saw servers taking too much load, and assumed it was an attack. They shut down Lovable entirely and sent an email saying they'd broken rules. Total confusion on both sides.

**Outcome:** They worked it out with GitHub and changed their architecture. But the episode showed the absurdity of the scale they hit so fast. 15,000 projects per day meant 15,000 people were using Lovable to build something new every single day. That's the kind of 'problem' you want—too much usage, too fast. Most startups wish they could break GitHub's servers from usage.

### Example 3

**Situation:** In first two months, hit 10 million ARR with 15 people. Everyone asked: 'How are you shipping so fast? What's your secret?'

**Approach:** Anton was humble: 'People were saying we're shipping so fast, and we were all quite frustrated because we wrote our service in a scripting language. As we started scaling, we had to throw everything away and rewrite in a more performant way.' They couldn't ship features for a while during the rewrite. The real answer to fast growth: people love the product. That's the driver. For getting awareness: posting what they shipped on social media.

**Outcome:** Fastest growing startup in Europe. 300K monthly active users, 30K paying, all organic word of mouth. The team is 'everything' in building a great product—people who ship fast and have good taste for simple, right abstractions. The obsession for better and better and better. Also: working in office, eating lunch together, high bandwidth communication, ruthless prioritization. Not rocket science, but discipline.

---

## Key Quotes

> The best word for a great product is that it's lovable. A lot of jargon I like to use: build a minimum lovable product, then a lovable product, then an absolutely lovable product. I took that jargon into the company name.

> Doing a bit of everything—being a generalist—is much more important than it used to be. If I'm putting together a product team today, I would obsess about getting as many skill sets as possible for each person: system architecture, design, product taste, talking to users.

> The most important thing is that people care a lot. Not 'I'm here for a job, I'm a passenger,' but everyone really cares about the product, the users, and cares a ton about how the team works together. Care—or preferably obsession—gets you a very long way.

> The bottleneck for most products these days is not going to be as much on engineering, but having good taste, good intuition about your users. Engineers and everyone preferably should have that willingness to listen to users and truly understand what they care about.

> We're building the last piece of software. It's inherently very hard to predict how the world looks in five years, but the last piece of software means it's almost instant to go from what you want to change in the product to having it fully working end-to-end.

> The world is changing quickly and it's very fun. The best thing you can do for your current profession is to be in the top 1% in knowing how to use AI tools. Spend a full week reaching an outcome using AI and you're in the top 1%. Surround yourself with friends who have this obsession and you're in the top 0.1%.

> It's very clear to people who have been engineers or founders: so many have failed because they didn't have someone who knows how to solve the technical parts. Now we're close to having people know this exists and they solve everything. It's going to be a Cambrian explosion of entrepreneurship and better software.

> Long hours, high pace, candidates must thrive under urgency with AGI timelines approaching, difficult mission ahead, honor and recognition in case of success, those seeking comfortable work need not apply.

---

## When to Consult

- When you're building an AI product and need to think about where it gets stuck and how to systematically improve it with scaling laws
- When you're hiring and need to understand how to filter for obsession, care, and generalist capabilities rather than just technical skills
- When you're trying to grow extremely fast with a small team and need to understand prioritization, weekly planning, and maintaining quality
- When you're deciding how to structure product teams in the AI age (engineering-led vs PM-led, generalists vs specialists)
- When you need to think about empowering non-technical users vs making technical users more productive
- When you're building developer tools or AI tools and need to understand how to make the experience not get stuck and stay lovable
- When you're creating a company culture and want to understand how to use simple things (lunch together, in-office work) to move fast
- When you're thinking about what skills will matter in the future as AI does more of the building
- When you need examples of what 'lovable' means in practice and how to build minimum lovable products instead of minimum viable products
- When you're scaling incredibly fast and need to avoid feature bloat by identifying the biggest bottleneck and iterating on that
