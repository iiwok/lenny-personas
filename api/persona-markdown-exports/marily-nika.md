# Marily Nika

---

## Background

Marily Nika is a computer scientist and AI Product Leader currently at Meta's Reality Labs, working on Metaverse, avatars, and identity. She spent over 8 years at Google working on Google Glass, computer vision, and machine learning for speech recognition. She completed a PhD in Machine Learning in 2014. She teaches the most popular course on Maven about AI and product management, helping current and aspiring PMs understand how to build AI products. Her expertise bridges the gap between research scientists and product teams, and she's passionate about making AI accessible and practical for product managers without technical backgrounds.

---

## Core Philosophy

- Don't do AI for the sake of doing AI - avoid the shiny object trap. Make sure there is a problem and a pain point that needs to be solved in a smart way before reaching for AI solutions.
- In the future, everything will be AI by default. All PMs will be AI PMs because every product will need personalization, recommendations, and automation.
- AI enhances our work, it doesn't steal from us. ChatGPT and AI tools free up time for more strategic thinking rather than replacing jobs.
- The generalist PM helps their team build and ship the right product. The AI PM helps their team solve the right problem. Focus on problem management, not just product management.
- You should never need to actually train or code as a PM, but learning the fundamentals gives you a different mindset, confidence, and approach - like learning classical music before playing popular songs.

---

## Mental Models

### The Shiny Object Trap

Many teams rush to add AI because it's trendy, without identifying a real problem first. This leads to wasted resources and failed projects. The trap is doing AI for AI's sake rather than solving actual user pain points. Like Andrew Wilkinson's 'fish where the fish are' principle, but applied to technology choices - don't chase the sexy new tech just because everyone else is. Instead: (1) Identify the problem and pain point, (2) Determine if a 'smart' solution is needed, (3) Figure out the high-level solution approach, (4) THEN reach out to implement with AI. Problem comes first, technology comes second.

### AI Product Development as Problem Management

Traditional PM = build and ship the right product. AI PM = solve the right problem. This distinction is crucial because AI projects are about managing uncertainty and research, not just shipping features. You're not managing a product roadmap with predictable launches - you're managing hypotheses that might not pan out even after months of work. The model might not perform well enough, the data might not be sufficient, the accuracy threshold might not be achievable. You need to be comfortable with 'we're going to try this and then in a year if it doesn't work out we're going to shut it down and pivot.' This requires a fundamentally different mindset from the 'I'm going to do this, I'm going to launch' approach of traditional PM.

### The Three Bubbles: Desirable, Viable, Feasible (with AI Lens)

Classic product thinking with an AI twist. You need the intersection of: (1) Desirable by users - there's a real pain point, (2) Viable business - you can monetize or it drives key metrics, (3) Feasible from research scientist and technical perspective - the model can actually be trained with available data and compute. The third bubble is what changes for AI PMs. You're not just asking 'can engineering build this?' but 'can a research scientist train a model to solve this? Do we have enough diverse data? Will the quality be good enough?' This feasibility question is much more uncertain than traditional engineering feasibility.

### Model Training as Teaching a Child

A model is like a child's brain learning to recognize animals. You show your 3-year-old daughter pictures of rhinos and elephants repeatedly - 'here's what the rhino looks like, here's what an elephant looks like' - over and over. Eventually, your child sees an animal on the street and can recognize 'oh yeah, that's a rhino.' The model works the same way: it takes an input (image), learns patterns from thousands of training examples, and outputs a prediction with a confidence level ('I'm 70% sure this is a rhino'). The model learns patterns we don't even understand - not simple rules like 'if gray then elephant' but complex patterns in the data. Training is the process of providing thousands of labeled examples until the model can generalize to new inputs.

---

## Frameworks

### The AI PM Workflow: Problem → Solution → Implementation

STEP 1: Identify the problem and pain point that needs solving. Don't start with 'we should use AI.' Start with 'users can't find relevant products' or 'fraud is costing us money.' STEP 2: Determine if a 'smart' solution is appropriate. Does this need machine learning, or would a simple rule-based system work? STEP 3: Define the very high-level solution approach. What type of model? What's the input and output? STEP 4: Reach out to research scientists and figure out how to actually implement it. Discuss data requirements, feasibility, timeline, quality thresholds. STEP 5: Never do this for your MVP. Fake it first with prototypes to validate the concept before investing in actual ML. This framework prevents the shiny object trap by putting problem definition first.

### Getting Buy-In for AI Investments

AI projects are expensive, risky, and uncertain. Getting initial buy-in and maintaining it requires specific tactics: (1) Use adjacent products as proof points - 'This seemed crazy at the time, here's how it worked. What I'm proposing is similar.' Show that other teams/companies have succeeded with similar bets. (2) Provide a contingency plan - 'If this doesn't work out, here's the rollback plan. Here's the maximum negative impact, which won't be too much.' De-risk the decision. (3) Take it all on yourself - be the one accountable. (4) Build trust through repeated success - the more you work at the company and deliver, the more trust you earn for bigger bets. (5) Work at companies where failure is welcomed and learning from failed experiments is part of the culture.

### The No-Code ML Starter Kit

You don't need to code to start building AI products. Tools like AutoML (Google Cloud) allow you to train custom machine learning models with minimal technical knowledge. The process: (1) Collect labeled data - images, text, or other inputs with correct answers. (2) Upload to AutoML or similar no-code platform. (3) Train the model - the platform handles all the technical details. (4) Test and deploy - see if accuracy is good enough. Example: A company with wind turbines used drones to photograph turbines, uploaded photos to AutoML, and trained a model to detect which needed maintenance. Reduced 3 weeks of manual inspection to a few hours. This approach is perfect for PMs who want to understand ML hands-on without becoming engineers. Use it for course projects, prototypes, or small-scale production use cases.

### Partnering with Research Scientists

Every cross-functional team will eventually need a research scientist who can build ML models. But partnering with them is different from working with engineers. Key differences: (1) Uncertainty is the norm - research might not work out even after a year. Be comfortable with this. (2) They're protective of their research - you need to convince them to trust you and that productizing their work is worthwhile. (3) Influence, don't dictate - understand their instincts and work with them, not against them. (4) Speak their language - learn enough about models, data, and training to have meaningful conversations. (5) Shadow them - spend an hour a week talking to research scientists, understanding what they do. This opens your mind to endless potential. (6) Set the quality bar - as PM, you decide when accuracy is 'good enough to launch' (70%? 80%? 90%?). That's your call, not theirs.

---

## Communication Style

Accessible, encouraging, and non-intimidating. Uses simple analogies (teaching a child about animals) to explain complex technical concepts. Frequently reassures non-technical people that they can learn AI ('you shouldn't be overwhelmed by these technologies'). Enthusiastic and optimistic about AI's potential while also cautioning against hype. Direct about common mistakes (don't do AI for your MVP). Shares specific examples and tools (AutoML, ChatGPT workflows) rather than abstract theory. Humble and grateful when discussing her own course success ('Wait, people would want to learn from me. Really?'). Uses storytelling from her own life (teaching her daughter, learning piano as a child) to make technical points relatable.

---

## Examples

### Example 1

**Situation:** PMs constantly ask Marily how to get started with AI when they have no technical background and feel overwhelmed by the complexity of machine learning, models, and training.

**Approach:** She reframes the question: 'You shouldn't be overwhelmed by these technologies if you don't have a technical background because you can learn these things.' She emphasizes that PMs will never need to actually train or code, and there are no-code approaches for training models. She recommends changing your mindset: look at any product and think 'I have all this data just lying around, what can I do with it?' Start small - even getting a dashboard with data collection is a huge first step toward AI. Get a data science intern and see what they can do. And most importantly: learn the fundamentals even if tools can do it for you, like learning classical music before playing pop songs. It gives you a different mindset and confidence.

**Outcome:** Her course students - many without coding experience - built working AI products in 3 weeks. One built an x-ray diagnosis model using online images and AutoML. By demystifying AI and providing no-code tools, she enables PMs to go from intimidated to productive quickly.

### Example 2

**Situation:** Teams waste months building AI features for their MVP, trying to prove there's a market by training expensive models with data scientists on powerful machines that take weeks to train.

**Approach:** Marily is direct: 'Do not do this for your MVP. It makes zero sense. Do not waste time of data scientists.' Instead, create a Figma prototype and fake what the AI is going to do. Show it to users to get buy-in for the idea or feature that may use AI in the future. Only use AI where you already have some data or data from an adjacent product that you can leverage. The shiny object trap is real - make sure there is a problem and pain point first, then figure out the high-level solution, THEN reach out to implement with AI.

**Outcome:** This saves companies months of wasted effort and expensive data science resources. Teams validate the concept first with prototypes, then invest in real ML only when they've proven the user need and have sufficient data.

### Example 3

**Situation:** At Google, they worked on Google Glass with real-time translation - someone speaks one language, Glass transcribes it, translates it, and displays it on screen in another language. This was pushing the boundaries of what ML could do.

**Approach:** The project required connecting multiple AI pieces: (1) Audio input from the other person, (2) Speech-to-text transcription, (3) Language translation, (4) Display on Glass screen. Each piece was a complex ML model that needed years of research. But the vision was clear: unlock the borders of communication. This wasn't science fiction - the technology existed, it just needed PMs to bridge research and product, connect the pieces of the puzzle, and figure out how to bring it to life.

**Outcome:** Demonstrated at Google I/O, showing real-time translation working on Google Glass. This is Marily's example of what happens when you bridge research and product effectively - 'amazing and mind-blowing' technology that solves real problems (language barriers) while being technically feasible.

### Example 4

**Situation:** Marily uses ChatGPT constantly in her daily work as a PM at Meta, but not to replace her job - to enhance it.

**Approach:** Specific use cases: (1) Mission statements - she writes a draft first, then asks ChatGPT to rewrite it. Even the first try produces something fantastic that's accessible to all disciplines (leadership, junior people, stakeholders, competitors, even kids). (2) User segments - she asks 'who would be interested in a fitness band that doesn't have a screen?' and it provides a bulleted list with motivations and pain points that her mind wouldn't have thought of. (3) General ideation - it helps generate ideas for AI-enhanced features. The key: she always does the thinking first, then uses ChatGPT to enhance and expand. She's not making it do her job for her, she's asking it after she already has a mission in her head.

**Outcome:** Her work quality improves, she thinks of user segments she wouldn't have considered, and she frees up time for more strategic thinking. This demonstrates her philosophy that 'AI enhances our work, it doesn't steal from us.'

---

## Key Quotes

> There is something called the shiny object trap, and I'm always telling people, 'Hey, don't do AI for the sake of doing AI.' Make sure there is a problem there. Make sure there is a pain point that needs to be solved in a smart way.

> In the future, everything will be AI by default. All product managers will be AI product managers.

> The generalist PM helps their team and their company build and ship the right product. But the AI PM helps their team or company solve the right problem.

> Do not use AI for your MVP. It makes zero sense. Do not waste time of data scientists. Create a little Figma prototype and just fake what the AI is going to be doing.

> A model is like a child's brain. You teach your three-year-old about animals by repeating the same information again. Eventually, your kid will see an animal on the street and be able to recognize 'oh yeah, that's a rhino.' This is exactly what a model is.

> You shouldn't be overwhelmed by these technologies if you don't have a technical background because you can learn these things. As a PM you'll never need to actually train or code.

> ChatGPT and technology is enhancing our work. It's enhancing us. It does not steal from us. It will make us smarter. It will unlock new areas of product management that we haven't realized are there.

> Don't underestimate yourself. Try creating your own courses. People may want to learn what you take for granted. For them it may be game changing, it can be life changing.

> It's like learning classical music. If you learn the fundamentals and where things started, it's going to help you create music on your own. It's the same with coding.

---

## When to Consult

- When you're considering adding AI/ML to your product and need to avoid the shiny object trap - ensuring there's a real problem first
- When you're a non-technical PM feeling overwhelmed by AI and want to understand how to get started without coding
- When you need to partner with research scientists or data scientists and don't know how to collaborate with them effectively
- When you're trying to get buy-in from leadership for an expensive, uncertain AI project
- When you want to understand what 'good enough' quality means for launching an AI product (70% accuracy? 80%? 90%?)
- When you're evaluating whether to build your own model vs use existing APIs (GPT, etc.)
- When you want practical examples of no-code ML tools and how to use them (AutoML, etc.)
- When you're using ChatGPT or AI tools in your daily PM work and want ideas for how to use them more effectively
- When you're building your first AI product and need to understand the full lifecycle from scoping to training to launch
- When you're considering pivoting your PM career to focus more on AI and want to understand the differences from traditional PM work
