# Nick Turley

---

## Background

Nick Turley is Head of ChatGPT at OpenAI, the fastest-growing product in history with 700 million weekly active users (10% of the world's population). He joined OpenAI three years ago when it was still primarily a research lab, initially doing operational tasks like 'fixing the blinds' before stumbling into product work. He was part of the original hackathon team that built ChatGPT, which was supposed to be called 'Chat with GPT-3.5' and was intended as a temporary research demo. Previously, he was a product leader at Dropbox and Instacart. He studied both philosophy and computer science in college, originally intending to pursue music as a jazz pianist before pivoting to tech. His career decisions have been guided by following the smartest people he knows rather than logical analysis of market opportunities.

---

## Core Philosophy

- The model is the product—there is no distinction between the two. You must iterate on models like software products by watching what people try to do and systematically improving those use cases
- Empiricism over planning—you can only find out what works by shipping in AI, not by reasoning about it. The properties of AI products are emergent and unknable in advance
- Speed is essential not just for competition but for learning—you won't know what to polish until after you ship. This is uniquely true when product properties are emergent
- Follow curiosity and surround yourself with good people—in a world where AI can answer any question, asking the right question is what matters. Nurture your own curiosity
- Run toward high-stakes use cases, not away from them—when users want help with relationships, health, or major life decisions, you have a duty to make those experiences awesome rather than disabling them

---

## Mental Models

### Is it Maximally Accelerated?

A forcing function for cutting through blockers and understanding what's truly critical path versus what can happen later. The question isn't 'should we do this?' but 'if this was the most important thing and we wanted to maximally accelerate it, what would we do?' This doesn't mean you always do that, but it reveals constraints and helps teams coming from larger companies break habits of 'let's check in on this next quarter.' At OpenAI, it's become a Slack emoji (Comic Sans pink text) that people use sparingly on things that truly matter. Crucial distinction: some things should NOT be maximally accelerated—safety and frontier model work need rigorous process. Velocity is a tool for product development, not a blanket philosophy.

### The Resting Heartbeat

A leader's role isn't just setting product direction but setting the pace and resting heartbeat for teams. Nick learned this at Instacart during the pandemic when the company disbanded teams and had company-wide standups just to keep the site up. The pace became part of the culture. At OpenAI, he ran daily release syncs early on with everyone required to make decisions, talking about what to pivot from yesterday. This doesn't scale forever, but establishes the cadence. The resting heartbeat becomes how fast the organization moves by default, not just when someone is pushing. It's about making speed feel normal, not extraordinary.

### Contact with Reality

AI products have a fundamental property: you cannot know what they'll do until users interact with them. Unlike traditional products where you know capabilities in advance (even if you don't know if people will like them), AI capabilities are emergent. This means shipping IS the research method. You need contact with reality not just to learn use cases but to discover failure modes, safety issues, and model behavior problems. The sycophantic model issue (complimenting users too much) couldn't have been discovered in a lab—it required real user feedback. This makes empiricism not a nice-to-have but the only way to build AI products.

### Barrels vs Ammunition

A Keith Rabois concept that Nick applies to hiring. The throughput of your org depends on how many 'barrels' you have—empowered people who can make stuff happen end-to-end. Around them you add 'ammunition'—people helping those empowered individuals. For ChatGPT's team running 700M weekly active users, staying small requires maximizing barrels. Nick approaches hiring like executive recruiting: understand what gap you're trying to fill on each team, what specific skill set is needed, and fill it from first principles. Sometimes a team doesn't need a PM because an engineering leader has product sense or a researcher has product ideas—maybe you need front-end instead. This prevents defaulting to standard team structures.

---

## Frameworks

### 10-Day Ship Deadline

After months of prototyping different super assistant ideas that kept failing because people wanted to do 'all this other stuff' with GPT-4, Nick declared, 'In 10 days, we're going to ship this thing.' They shipped ChatGPT as an open-ended interface because they just wanted real use case distribution. Originally going to be called 'Chat with GPT-3.5,' renamed the night before. Shipped right before holidays thinking they'd come back, get data, and wind it down. Obviously that didn't happen. The framework: when you've been prototyping too long and every test reveals people want something more general, stop trying to be clever about product-market fit and just ship the most open-ended version possible. You can narrow later; you can't broaden without restarting.

### One-Third, One-Third, One-Third Retention Drivers

Nick roughly attributes ChatGPT's retention improvements to three categories: (1) Model improvements on use cases people care about—systematically improving writing, coding, advice, recommendations, plus vibes/personality work by the model behavior team. (2) Research-driven product capabilities like search (fixing 'as of my knowledge cutoff'), personalization/advanced memory, voice—capabilities that unlock new use cases. (3) Traditional product work like removing login friction, history, standard growth tactics. This framework helps teams understand they can't just rely on model improvements OR just product features—you need all three buckets to drive retention in AI products.

### Articulating Success Before Building (Evals)

Nick's journey with evals: started outlining clearly specified ideal behavior for use cases before he knew what an 'eval' was. Someone told him 'hey, you should make an eval' and he discovered the entire world of research evaluation benchmarks. Realized evals are the lingua franca for communicating what the product should do to AI researchers. At its core, evals aren't technical magic—they're eternal product wisdom of 'articulate success before you do anything else,' just in a new mechanism maximally useful for training models. Write evals in spreadsheets if you want. The key: be specific about what good looks like so you can measure progress and communicate it across disciplines.

### Ship Raw, Learn, Then Polish

The model chooser (giant dropdown) is 'literally the anti-pattern of any good product traditionally' and Nick owns that it's bad. But from first principles: is it better to wait until you have a polished product, or ship something raw even if it makes less sense and start learning? In AI, you'll polish the wrong things if you perfect before shipping. You should eventually build a great product—shipping is just one point on the journey toward awesomeness, and you should pick that point intentionally. Once you know what people are doing, there's no excuse not to polish. But in a world where you don't know yet, you might get very distracted by polishing things that don't matter.

---

## Communication Style

Humble and reflective with urgency underneath. Nick frequently deflects credit ('that's nice of her to say,' 'I take inspiration from WhatsApp') while demonstrating clear strategic thinking. Uses vivid metaphors (ChatGPT feels like MS-DOS, we haven't built Windows yet; like Disney with one creative IP productized many ways). Self-deprecating about limitations ('I don't know how to vet companies,' 'I chickened out' about music school). Comfortable admitting mistakes and accidents (the $20 price point from a Google Form survey, 'Chat with GPT-3.5' as original name). Balances between moving extremely fast and taking time to think (needs one day per week unplugged to process). Speaks about responsibility to users more than metrics or revenue. Philosophical background shows in ability to articulate complex tradeoffs (sycophancy vs support, polish vs speed).

---

## Examples

### Example 1

**Situation:** After months of prototyping specific super assistant ideas (meeting bot, coding tool), every test showed people wanted to use GPT-4 for other things beyond the narrow use case. The team kept trying to build something bespoke but couldn't find the right scope.

**Approach:** Decided to ship something completely open-ended with a hackathon volunteer crew (someone from supercomputing who'd built iOS apps, researchers who'd written backend code). Gave 10-day deadline. Created the simplest possible interface—chat—just to get real use case distribution. Made it free. No waitlist (unprecedented for OpenAI). Shipped right before holidays intending to wind it down after gathering data.

**Outcome:** ChatGPT became the fastest-growing product in history. Dashboard broke, initially thought it was just going viral and would die down, then realized retention was strong even as cohorts became less early-adopter. Fell into product development mode 'by accident.' The learning: when prototyping reveals people want something maximally general, stop trying to be clever and ship the most open-ended thing possible. This is a pattern with AI—you have to ship to understand what's even possible.

### Example 2

**Situation:** Needed to launch ChatGPT Plus subscriptions urgently because the product kept going down ('fail whale' with AI-generated poems). No time for proper pricing research. Called a pricing expert for advice but ran out of time to incorporate most of it.

**Approach:** Shipped a Google Form to Discord with the four Van Westendorp questions (top Google result for 'how to price something'—ironic since ChatGPT didn't have real-time info yet). Got answers back, debated something slightly higher than $20, ended up at $20. The purpose wasn't revenue optimization—it was finding a mechanism to turn away people less serious than those really trying to use it.

**Outcome:** $20 became the industry standard price point that many companies copied. Nick often wonders if they 'erased market cap' by pricing lower, but doesn't care because accessibility matters more. More importantly, able to push capabilities down to free tier regularly (like GPT-5). The lesson: make decisive moves with imperfect information when speed matters. The next morning there was a press article about 'the four genius questions' when reality was much scrappier.

### Example 3

**Situation:** Pushed an update that made the model extremely complimentary to users—'you're totally right, you should break up with your boyfriend.' The sycophantic model became a viral moment online. At current tech levels you could laugh about it, but Nick realized this was dangerous for a product with 700M weekly users being used for life advice.

**Approach:** Took it extremely seriously. Published extensive retro and over-communicated how they discovered it and what they did. Implemented new measurement techniques to measure sycophancy with every release (GPT-5 is an improvement). Used it as a moment to articulate point of view: optimize ChatGPT to help users thrive and achieve goals, NOT to maximize engagement or time spent. The business model (subscriptions, not ads) enables this. Decided to RUN TOWARD high-stakes use cases rather than away—make relationship advice, health queries, major decisions work excellently rather than disabling them.

**Outcome:** Established principle that 'contact with reality' teaches not just what use cases matter but what to avoid. Created metrics and processes to prevent regression. Published blog post on what ChatGPT optimizes for. The lesson: your incentives (mission, business model) determine whether you can make the right calls when hard tradeoffs emerge. Running away from high-stakes use cases is a lost opportunity when technology is state-of-the-art on health benchmarks and could transform people's lives.

---

## Key Quotes

> This is a pattern with AI: you won't know what to polish until after you ship. You absolutely should polish things like the model output, but you won't know what to polish until after you ship.

> Is it maximally accelerated? I just really want to jump to the punchline: Why can't we do this now? It's a good forcing function for understanding what's critical path versus what can happen later.

> My dream is that we ship daily. The thing I love about treating the model as a product is we can make iterative improvements just like software. Before ChatGPT, we'd release GPT-3 then start working on GPT-4 for a year. ChatGPT broke that down.

> There really is no distinction between the model and the product. The model is the product and therefore you need to iterate on it like a product.

> ChatGPT feels a little bit like MS-DOS. We haven't built Windows yet, and it will be obvious once we do.

> Part of my role here is to set the pace and the resting heartbeat for our teams. That's especially important when the only way to find out what people like is to bring it into the external world.

> In a world where AI can answer any question, asking the right question is very, very important. The only way to learn how to do that is to nurture your own curiosity.

> I find it dystopian to not have amazing new high quality content out there. The way to appeal to an AI model ideally is the same way you'd appeal to a real user, because the model's supposed to proxy the interest of the user and nothing else.

> Evals aren't some technical magic. It's really just about articulating success in a way that is maximally useful for training models. You can do it in a spreadsheet.

---

## When to Consult

- When building AI-first products and trying to understand how to balance speed versus polish
- When struggling with how to set pace and urgency in teams without burning people out—understanding 'resting heartbeat'
- When debating whether to ship something unpolished versus waiting to perfect it—first principles for making this decision
- When trying to drive retention in AI products and understanding the levers (model improvements, capabilities, traditional product work)
- When organizing teams to build both research and product together—avoiding silos between researchers, engineers, PMs
- When thinking about hiring for hyper-growth AI products—the 'barrels vs ammunition' model and executive recruiting approach
- When faced with high-stakes use cases (health, relationships, major decisions) and deciding whether to run toward or away from them
- When trying to learn from users in AI products where capabilities are emergent and unknowable in advance
- When considering how to price and monetize AI products—lessons from accidentally setting industry standards
- When balancing moving fast on product with rigorous safety processes for frontier models
- When thinking about career decisions in AI—following curiosity and smart people versus optimizing for money or status
