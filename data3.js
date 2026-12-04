window.MODULES.push(

/* ───────── MODULE 14 ───────── */
{n:14, part:4, mins:50, title:`Freelancing with AI`, tag:`Sell results, not "AI", starting with zero money and zero audience.`,
 goal:`Pick one service, build samples, pitch confidently, and deliver quality work to your first paying clients.`,
 can:`Pick a service, build samples, pitch confidently and deliver quality work.`,
 lessons:[
  {t:`What clients actually pay for`,
   explain:[
    `Clients do not pay for "AI". They pay for <b>results</b>: time saved, more customers, polished work delivered on time. AI is just how you deliver faster.`,
    `Pick services with a clear buyer and a small first deliverable. Below are beginner-friendly ones. Choose one service and one type of customer, not ten.`],
   table:{head:[`Service`,`Who buys it`,`A small first project`],rows:[
     [`Product descriptions`,`Small online shops`,`Rewrite 10 product descriptions`],
     [`Social media content packs`,`Local businesses`,`30 days of posts with captions`],
     [`Resume and LinkedIn rewrites`,`Job seekers`,`One resume plus a LinkedIn summary`],
     [`Newsletter drafting`,`Coaches, small brands`,`One issue per week from their notes`],
     [`Meeting notes into reports`,`Busy managers`,`Turn recordings into clean summaries`],
     [`Data and spreadsheet cleanup`,`Small offices`,`Clean and organize one messy sheet`],
     [`One-page websites`,`Local businesses without a site`,`A simple page with contact details`]]},
   terms:[[`Freelancing`,`Selling your skills to clients project by project, without being an employee.`],[`Deliverable`,`The finished thing you hand to the client.`]],
   bad:`What can I sell?`,
   good:`I have [skills and interests] and [hours per week]. Suggest 8 services I could sell using AI. For each: who would buy it, what a first small paid project looks like, and a realistic beginner price range. Rank them by how fast I could land a first client. Say if any are already crowded.`,
   ex:`A student who writes well offers "Instagram captions for local cafes". The service is narrow, the customer is easy to find, and the first sample takes one evening.`,
   prompt:`I have these skills and interests: [list]. I can work [number] hours a week. Suggest 8 services I could sell using AI. For each: who would buy it, what a first small paid project looks like, and a realistic beginner price range. Rank them by how fast I could land a first client, and say which are already crowded.`,
   task:`Choose ONE service and ONE type of customer. Write them in a single sentence: "I help [customer] with [result]."`},
  {t:`Start with $0 and no audience`,
   explain:[
    `You do not need followers, a website or a brand. You need <b>samples</b> and <b>conversations</b>. Follow these steps in order.`,
    `Platforms like Fiverr and Upwork can work but are crowded for beginners. Direct messages to specific people usually get your first client faster.`],
   steps:[`Pick one service and one customer type (from the last lesson).`,`Make 3 finished sample deliverables. They are free and live in a folder, no client needed.`,`Put the samples on one page (a free page in Notion, Google Docs or Canva is fine).`,`Message 10 specific people or local businesses who need it. Friends of friends count.`,`Deliver the first jobs at a low "starter" price in exchange for a testimonial.`,`Raise your price after every 2 or 3 happy clients.`],
   terms:[[`Portfolio`,`A small collection of your best work that proves you can do the job.`],[`Testimonial`,`A short quote from a happy client.`]],
   bad:`Make a sample for me.`,
   good:`Act as a freelancer who sells [service] to [customer type]. Create 3 realistic sample deliverables for a portfolio, each for a different made-up business. Make each one fully finished and ready to show. Label them "Sample".`,
   ex:`Three clearly labelled samples for a fictional cafe, gym and bakery show a client exactly what they would get, without anyone having hired you yet.`,
   prompt:`Act as a freelancer who sells [service] to [customer type]. Create 3 realistic sample deliverables for a portfolio, each for a different made-up business. Make each fully finished and ready to show. Label each one "Sample".`,
   task:`Create your 3 samples and save them in one folder. That is your first portfolio.`},
  {t:`Pitch, price and deliver`,
   explain:[
    `A good first message has four parts: <b>a specific observation, a short proof, a small free offer, and an easy question</b>. No hype, no long story.`,
    `Price per project at first, not per hour. Deliver a little early, and check every fact (smart-intern rule). Be open about using AI if the client or the platform asks. Many allow it, some require disclosure.`],
   terms:[[`Outreach`,`Contacting people you have not worked with to offer your service.`],[`Scope`,`Exactly what the job includes and does not include.`]],
   bad:`Hi, I use AI. Please hire me.`,
   good:`Write a short, friendly outreach message (under 90 words) to [type of business] offering [service]. Mention this specific observation about their business: [observation]. Offer one free sample. End with one easy yes/no question. No hype, no buzzwords.`,
   ex:`"I noticed your last 3 posts got few comments. I wrote a sample caption for your next one. Want me to send it?" That gets replies. "I use AI, hire me" does not.`,
   prompt:`Write a short, friendly outreach message (under 90 words) to [type of business] offering [service]. Mention this specific observation about their business: [observation]. Offer one free sample. End with one easy yes/no question. No hype, no buzzwords. Give me 2 versions.`,
   task:`Send 10 personalized messages this week. Track every reply in a simple sheet.`}
 ],
 check:{q:`What is the best way to land your first freelance client with no audience?`,
  o:[`Wait for people to find you`,`Buy followers`,`Make free samples and message specific people who need that service`,`Copy another freelancer's website`],
  a:2, why:`Samples prove you can deliver, and direct messages reach people who actually need it. Waiting or faking popularity does not work.`}
},

/* ───────── MODULE 15 ───────── */
{n:15, part:4, mins:45, title:`Digital Products`, tag:`Make something once, sell it many times, but validate first.`,
 goal:`Choose a product people actually want, build it with AI, and sell it to your first customers.`,
 can:`Validate, build and launch a niche digital product.`,
 lessons:[
  {t:`Ideas that sell, and how to validate them`,
   explain:[
    `A <b>digital product</b> is a file or tool you make once and sell repeatedly: templates, checklists, prompt packs for a specific job, planners, mini-guides, small courses.`,
    `Honest warning: generic products like "1,000 ChatGPT prompts" are everywhere and rarely sell. What sells is <b>specific</b>: a solution for one type of person with one clear problem.`,
    `Validate before you build. Find 10 real people who have the problem, or pre-sell the idea. Weeks of work on something nobody asked for is the most common failure.`],
   terms:[[`Digital product`,`A product delivered as a file or online access, with no shipping.`],[`Validate`,`Prove people want something before you spend weeks making it.`],[`Niche`,`A small, specific group of customers.`]],
   bad:`What digital product should I make?`,
   good:`Audience: wedding photographers. Suggest 10 digital products that save them time (templates, checklists, prompt packs). For each: the pain it solves, the format, a suggested price, and how I could test demand with zero budget in one week.`,
   ex:`"Client email templates for wedding photographers" is narrow, solves a daily annoyance, and the buyers gather in a few online groups where you can ask if they would use it.`,
   prompt:`Audience: [a specific type of worker or business]. Suggest 10 digital products that save them time or money (templates, checklists, prompt packs, trackers). For each: the pain it solves, format, suggested price, and how I could test demand with zero budget in one week. Be honest about which are crowded.`,
   task:`Choose one audience you can reach. Ask 5 people from it what they waste the most time on.`},
  {t:`Build it with AI`,
   explain:[
    `Build in four passes: <b>outline, create content, check and polish, package</b>. Test it on three real people before you sell it.`,
    `Good packaging matters. A clean PDF, a Google Sheet template or a Notion page with a short "how to use this" page at the start feels professional.`],
   terms:[[`Package`,`Turn your content into a neat, finished file ready to deliver.`],[`Template`,`A ready-made file the customer fills in.`]],
   bad:`Make me a planner.`,
   good:`Create a pack of 12 email templates for wedding photographers: inquiry reply, quote, contract reminder, booking confirmation, pre-wedding questionnaire, and 7 more you think are essential. Each needs a subject line, [PLACEHOLDERS] for names and dates, and a one-line note on when to use it. Tone: warm and professional.`,
   ex:`The finished pack is a 10-page PDF plus a doc to copy from. It took an afternoon to build with AI and one evening to check and polish.`,
   prompt:`Create a pack of 12 [type of templates] for [audience]. List the 12 most useful ones first and wait for my approval. Then write each with a title, [PLACEHOLDERS], and a one-line "when to use" note. Tone: [tone].`,
   task:`Build a small version (5 templates is enough) and show it to 3 people from your audience for feedback.`},
  {t:`Sell it`,
   explain:[
    `Platforms such as Gumroad, Payhip and Etsy handle payment and file delivery. Check each one's fees and rules first.`,
    `Your first 10 customers rarely come from the platform. They come from you: a <b>free sample</b>, helpful posts in communities where it is allowed, and direct messages to people who told you they had the problem.`],
   terms:[[`Lead magnet`,`A free sample that makes people interested in the paid product.`],[`Sales page`,`The page that explains the product and lets people buy it.`]],
   bad:`Write an ad for my product.`,
   good:`Write a sales page for "Wedding Photographer Email Kit". Sections: headline with one clear promise, the problem, what is inside (12 templates), who it is for and not for, 3 common questions, and a simple call to action. Plain, honest tone. No made-up testimonials or fake numbers.`,
   ex:`A free 3-template sample posted in a photographers' group (where promotion is allowed) leads to the first buyers.`,
   prompt:`Write a sales page for "[product name]". Sections: a headline with one clear promise, the problem, what is inside, who it is for and not for, 3 common questions, and a call to action. Plain, honest tone. Do NOT invent testimonials, statistics or guarantees.`,
   task:`Write your sales page and create a free sample. Share it with 5 people from your audience.`}
 ],
 check:{q:`Before you spend weeks building a digital product, what should you do?`,
  o:[`Validate that real people want it`,`Buy ads`,`Make it as big as possible`,`Hide it until it is perfect`],
  a:0, why:`Validation (asking real people, pre-selling) protects you from building something nobody wants.`}
},

/* ───────── MODULE 16 ───────── */
{n:16, part:4, mins:45, title:`Content and YouTube`, tag:`Build an audience that turns into clients and customers.`,
 goal:`Plan, script and repurpose content with AI, and use it to attract paying clients, which is faster than waiting for ad money.`,
 can:`Plan, script and repurpose content with AI, and use it to attract paying clients.`,
 lessons:[
  {t:`Pick a niche and a promise`,
   explain:[
    `Channels grow when they make <b>one clear promise to one type of viewer</b>. "AI tips" is too vague. "AI tools for real-estate agents" is a promise.`,
    `Honest warning: mass-produced, repetitive AI videos with no real value tend to get ignored and can violate platform rules on low-quality or repetitive content. Check each platform's current policies. Add your own experience, testing, screen recordings or opinions.`],
   terms:[[`Niche`,`A focused topic for a specific audience.`],[`Faceless channel`,`A channel where the creator does not appear on camera.`]],
   bad:`Give me a YouTube channel idea.`,
   good:`Suggest 5 channel ideas at the intersection of [my interest] and [my skill]. For each: the target viewer, what would make it different from existing channels, 10 video titles, and how it could earn money beyond ads.`,
   ex:`A channel that shows real screen recordings of "building a small automation for a dentist's office" has proof and personality that generic AI voiceover videos lack.`,
   prompt:`Suggest 5 channel ideas at the intersection of [my interest] and [my skill]. For each: the target viewer, what would make it different from existing channels, 10 video titles, and how it could earn money beyond ads. Tell me which idea is the most crowded.`,
   task:`Write your channel promise in one sentence: "I help [viewer] [get result] by [method]."`},
  {t:`The AI-assisted workflow`,
   explain:[
    `The pipeline is: <b>idea, title, script, record, edit, publish, review</b>. AI helps most with ideas, titles, script drafts, captions and repurposing. You supply real examples and your own voice.`,
    `The biggest time-saver is <b>repurposing</b>: one video becomes several short clips, a text post and a newsletter.`],
   terms:[[`Retention`,`How long viewers keep watching.`],[`Repurpose`,`Turn one piece of content into several formats.`]],
   bad:`Write a YouTube script.`,
   good:`Write a 5-minute YouTube script on [topic] for [viewer]. Start with a hook in the first 15 seconds that states a surprising result. Structure: the problem, 3 steps, one common mistake, a summary. Spoken, conversational style with short sentences. Mark visuals in [brackets].`,
   ex:`One 5-minute video becomes three 30-second clips, a LinkedIn post and five short tips. One recording session feeds a whole week.`,
   prompt:`Write a 5-minute YouTube script on [topic] for [viewer]. Start with a hook in the first 15 seconds that states a surprising result. Structure: the problem, 3 steps, one common mistake, a summary. Spoken, conversational style with short sentences. Mark visuals in [brackets].`,
   task:`Draft one script. Then ask the AI: "Turn this into three 40-second short-video scripts, one LinkedIn post and five tweet-length tips."`},
  {t:`How content really earns`,
   explain:[
    `The common income sources are: <b>ads</b> (platforms set minimum audience requirements, so check the current ones), <b>affiliate links</b> (always disclose), <b>sponsors</b>, and <b>selling your own service or product</b> to viewers.`,
    `For beginners the last one is the fastest by far. Ad income takes months or years, and many channels never reach it. Use content as a portfolio that proves your skill, and let clients come to you.`],
   terms:[[`Affiliate link`,`A special link that pays you a commission when someone buys through it.`],[`Disclosure`,`Telling your audience when you earn money from a recommendation.`]],
   bad:`How do I get rich from YouTube?`,
   good:`I want to use content to find clients for my [service]. Plan 4 weeks of content: 3 posts per week, each proving a skill or solving a small problem for [customer type], each ending with a soft call to action. Give titles and one-line descriptions.`,
   ex:`A freelancer posts one short "before and after" per week. One viewer replies "can you do this for my business?" That is the real payoff.`,
   prompt:`I want to use content to find clients for my [service]. Plan 4 weeks of content: 3 posts per week, each proving a skill or solving a small problem for [customer type], each ending with a soft call to action. Give titles and one-line descriptions.`,
   task:`Publish your first 3 pieces of content within a week, even if they are imperfect.`}
 ],
 check:{q:`What is usually the fastest way for a new creator to earn from content?`,
  o:[`Waiting for ad revenue`,`Posting 10 random videos a day`,`Using content to attract clients for a service or product`,`Buying subscribers`],
  a:2, why:`Ad income takes a long time. Content that proves your skill attracts clients directly.`}
},

/* ───────── MODULE 17 ───────── */
{n:17, part:4, mins:50, title:`Consulting and Automation Services`, tag:`The highest-earning path: solve a business problem and get paid for the result.`,
 goal:`Find a business pain, package a service, price it by value, and win your first client.`,
 can:`Find, package and sell AI automation as a service.`,
 lessons:[
  {t:`Find the pain`,
   explain:[
    `<b>Consulting</b> means being paid for expert advice or for solving a problem. Small businesses lose hours every week to repetitive work: replying to enquiries, booking, invoicing, reports, social posts.`,
    `Your job is to find one painful, repeated task and remove it. The best question to ask an owner is: <b>"What do you do every week that you hate?"</b>`],
   table:{head:[`Common pain`,`What you could build`,`Result the owner understands`],rows:[
     [`Slow replies to enquiries`,`Auto-sort and drafted replies`,`Respond in minutes, win more jobs`],
     [`Manual booking and reminders`,`Form to calendar to reminder flow`,`Fewer no-shows`],
     [`Invoices and receipts in a mess`,`Auto-save and log to a sheet`,`Hours saved each month`],
     [`Weekly reports built by hand`,`Auto-compiled summary`,`Report ready every Monday`],
     [`Inconsistent social posting`,`Content calendar plus drafts`,`Steady posting with 1 hour a week`]]},
   terms:[[`Consulting`,`Getting paid for expert advice or for solving a specific problem.`],[`Pain point`,`A repeated problem that costs a customer time or money.`]],
   bad:`How can I help businesses with AI?`,
   good:`List 10 repetitive tasks in a [type of business, e.g. dental clinic] that could be automated or sped up with AI. For each: roughly how many hours a week it takes, a tool idea, the main risk, and how I would explain the benefit to the owner in one sentence.`,
   ex:`A dental clinic receptionist spends 8 hours a week confirming appointments by phone. An automated reminder text with a reply option gives that time back.`,
   prompt:`List 10 repetitive tasks in a [type of business] that could be automated or sped up with AI. For each: roughly how many hours a week it takes, a tool idea, the main risk (including privacy), and how I would explain the benefit to the owner in one sentence. Mark the 3 easiest to start with.`,
   task:`Pick one business type. Ask 3 owners (in person or by message) the "What do you hate doing every week?" question.`},
  {t:`Package and price it`,
   explain:[
    `Sell in <b>three simple tiers</b>: (1) a paid <b>audit</b> (a short review that finds the best opportunities), (2) a fixed-price <b>build</b> of one automation, (3) a monthly <b>support</b> plan to keep it working.`,
    `Price by the <b>value you create</b> and a clear scope, not by hours alone. If your build saves the client 5 hours a week, that is worth far more than the hour it took you to set up. Write down what is <b>not</b> included.`],
   terms:[[`Audit`,`A structured review of how a business works, to find what can be improved.`],[`Retainer`,`A fixed monthly fee for ongoing work or support.`],[`Value-based pricing`,`Setting a price from the benefit to the client rather than your time.`]],
   bad:`How much should I charge?`,
   good:`Create a 3-tier service package for an AI automation consultant serving [industry]: (1) a 90-minute audit, (2) a fixed-price build of one automation, (3) a monthly support plan. For each: deliverables, time I need, what is NOT included, and a pricing logic based on value saved. Do not invent specific prices as facts. Explain how I should research local rates.`,
   ex:`An audit is easy to say yes to because it is small. It also shows you the best project to propose next.`,
   prompt:`Create a 3-tier service package for an AI automation consultant serving [industry]: (1) a 90-minute audit, (2) a fixed-price build of one automation, (3) a monthly support plan. For each: deliverables, time I need, what is NOT included, and a pricing logic based on value saved. Do not state specific prices as facts. Explain how I should research local rates.`,
   task:`Write your 3-tier package on one page. Research 3 comparable local or online prices before you set yours.`},
  {t:`Win your first client`,
   explain:[
    `Your first client is usually a <b>free or heavily discounted pilot</b> in exchange for a case study and testimonial. Pick someone you can reach directly: a local business, a friend's company, a former employer.`,
    `Always use a short written proposal with scope, deadline, price, what the client must provide, and how you will handle their data. Be careful with private customer data and with anything that sends messages automatically. This is not legal advice, so for real contracts get a professional to review your template.`],
   terms:[[`Pilot`,`A small first project used to prove the idea works.`],[`Case study`,`A short story of the problem, what you did, and the result.`]],
   bad:`Write a contract for my client.`,
   good:`Write a one-page proposal template for an AI automation project: the problem, the proposed solution, deliverables, timeline, price, what the client must provide, how we handle their data, and the next step. Plain language. Add a note that a lawyer should review any final contract.`,
   ex:`After a free pilot saves a clinic 6 hours a week, the owner writes a testimonial and refers you to two other clinics.`,
   prompt:`Write a one-page proposal template for an AI automation project: the problem, the proposed solution, deliverables, timeline, price, what the client must provide, how we handle their data, and the next step. Plain language. Add a note that a lawyer should review any final contract.`,
   task:`Offer one pilot to one real business this week. Write the proposal using the template.`}
 ],
 check:{q:`Which pricing basis usually makes automation services most profitable?`,
  o:[`Your hours only`,`The lowest price in town`,`Whatever the AI tool costs`,`The value the result creates for the client, with a clear scope`],
  a:3, why:`Clients pay for outcomes. Pricing on value with a clear scope rewards you for results, not for how fast you work.`}
},

/* ───────── MODULE 18 ───────── */
{n:18, part:4, mins:35, title:`Honest Talk: Real Money vs Hype`, tag:`How to spot scams, choose your path, and work ethically.`,
 goal:`Separate real opportunities from hype, choose the best path for your situation, and run your work ethically.`,
 can:`Separate real opportunities from hype and choose your best path with confidence.`,
 lessons:[
  {t:`What is real and what is hype`,
   explain:[
    `Real money comes from <b>solving a problem for someone who will pay</b>. Everything else is noise. Learn to spot the noise.`,
    `A good rule: if a promise skips the work, the skill and the customer, it is not an opportunity. It is a sales pitch, often for a course.`],
   table:{head:[`The claim`,`The reality`],rows:[
     [`"Passive income in a weekend"`,`Products and channels take weeks or months, and most earn little at first.`],
     [`"AI bots that trade for you and make money"`,`Trading is risky, and many such offers are scams. Never hand over money or account access.`],
     [`"Faceless channels earn thousands with zero effort"`,`Low-effort mass content is often ignored or breaks platform rules.`],
     [`"Buy my course to learn how to earn with AI"`,`Be careful when the seller earns mostly from selling the course, not from the method.`],
     [`"Guaranteed income"`,`Nobody can guarantee income. A real service sells effort and skill.`],
     [`"Do client work with no checking"`,`Unchecked AI output damages your reputation and your clients.`]]},
   terms:[[`Passive income`,`Money that comes in with little ongoing work. It usually needs a lot of work first.`],[`Red flag`,`A warning sign that something may be a scam or a bad idea.`]],
   bad:`Show me the fastest way to get rich with AI.`,
   good:`Act as a skeptical consumer advocate. Here is an income offer I saw: [paste description]. List the red flags, what claims are unproven, what I should ask the seller, and the cheapest way to test the real method before paying anything.`,
   ex:`When you paste an offer into the "skeptic" prompt, patterns like "limited spots" and "guaranteed results" show up as red flags immediately.`,
   prompt:`Act as a skeptical consumer advocate. Here is an income offer I saw: [paste the description]. List the red flags, which claims are unproven, what I should ask the seller, and the cheapest way to test the real method before paying anything.`,
   task:`Find one "make money with AI" ad. Run it through the skeptic prompt and write down your verdict.`},
  {t:`Compare your options`,
   explain:[
    `Every path trades off <b>speed to first dollar, effort, income ceiling and risk</b>. The speeds below are typical ranges for motivated beginners, not promises.`,
    `A smart order for most people: start with <b>freelancing or an automation pilot</b> to earn cash and skill, then add <b>content</b> to attract clients, and <b>products</b> to scale what you already know.`],
   table:{head:[`Path`,`Typical time to first income`,`Upfront effort`,`Long-term ceiling`],rows:[
     [`Freelancing`,`Days to a few weeks`,`Low`,`Medium`],
     [`Automation services`,`Weeks`,`Medium (more to learn)`,`High`],
     [`Consulting`,`Weeks, needs some proof`,`Medium`,`High`],
     [`Digital products`,`Weeks to months`,`Medium to high`,`High, but uncertain`],
     [`Content and YouTube`,`Months or longer`,`High, steady effort`,`High, but uncertain`]]},
   terms:[[`Ceiling`,`The most you can realistically earn on a path over time.`]],
   bad:`Which path is best?`,
   good:`Score these 5 income paths for me from 1 to 10 on speed to first dollar, effort, risk, and fit with my skills: freelancing, automation services, digital products, YouTube, consulting. My situation: [hours per week, skills, budget]. Be blunt. Explain your top pick and a backup.`,
   ex:`A person with 5 hours a week and no audience picks freelancing first. After 6 weeks they have clients, samples and a testimonial, which makes every other path easier.`,
   prompt:`Score these 5 income paths for me from 1 to 10 on speed to first dollar, effort, risk, and fit with my skills: freelancing, automation services, digital products, YouTube, consulting. My situation: [hours per week, skills, budget]. Be blunt. Explain your top pick and a backup.`,
   task:`Run the prompt with your real situation. Write your first and second choice at the top of your notes.`},
  {t:`Rules of the road`,
   explain:[
    `Build a business you can be proud of: <b>be honest about using AI, protect client data, never promise results you do not control, and never spam.</b>`,
    `Laws and tax rules for self-employment differ by country. Confirm the basics with a local professional or your government's official website before you take payments.`],
   terms:[[`Client data`,`Private information a client shares with you, which you must protect.`],[`Disclosure`,`Openly saying when and how you used AI.`]],
   bad:`Can I just not tell my client I used AI?`,
   good:`Give me a plain-language checklist for running a small AI-services business ethically: disclosure of AI use, protecting client data, contracts, and taxes. For each item, say what I should confirm with a local professional because rules vary by country.`,
   ex:`A freelancer who says "I use AI to draft and I personally review every line" is trusted more, not less.`,
   prompt:`Give me a plain-language checklist for running a small AI-services business ethically: disclosure of AI use, protecting client data, contracts, and taxes. For each item, say what I should confirm with a local professional because rules vary by country.`,
   task:`Write your own 5-line "How I work" promise. You will put it on your portfolio page later.`}
 ],
 check:{q:`Which of these claims is a red flag?`,
  o:[`"Earn $10,000 a month passively with no skills and no work"`,`"Start by offering one service to five local businesses"`,`"Build three samples before you pitch"`,`"Check every AI output before you deliver it"`],
  a:0, why:`Promises that skip skill, work and customers are the classic sign of hype or a scam. The other three are real, practical steps.`}
},

/* ───────── MODULE 19 ───────── */
{n:19, part:5, mins:60, title:`Days 1 to 10: Learn and Practice`, tag:`Build the skills and your prompt library.`,
 goal:`Finish the first third of your roadmap. By Day 10 you can prompt confidently, write, research, code, make images and map an automation.`,
 can:`Complete 10 days of daily practice and build a personal prompt library.`,
 lessons:[
  {t:`How to use the 30-day plan`,
   explain:[
    `Plan for <b>1 to 2 hours a day</b>. If you only have 30 minutes, do the first step and the check-off. Consistency beats intensity.`,
    `Each day has one task. Tick it off when it is done. If you miss a day, do not restart. Just continue from the next day.`,
    `Use this prompt each morning. It turns the day's task into small steps.`],
   terms:[[`Roadmap`,`A day-by-day plan to reach a goal.`],[`Accountability`,`Having something or someone that keeps you doing what you said you would do.`]],
   bad:`Remind me what to do.`,
   good:`Act as my accountability coach. Today is Day [N] of my 30-day AI plan. Today's task: [paste]. Break it into 3 steps of 20 minutes each, describe what a finished result looks like, and ask me 2 questions at the end to check that I really did it.`,
   ex:`Splitting the day into three 20-minute steps makes it easy to begin, and beginning is the hardest part.`,
   prompt:`Act as my accountability coach. Today is Day [N] of my 30-day AI plan. Today's task: [paste the task]. Break it into 3 steps of 20 minutes each, describe what a finished result looks like, and ask me 2 questions at the end to check that I really did it.`,
   task:`Create a folder called "AI 30 Days" and a notes file called "Prompt library". Use them every day.`,
   days:[
    {d:1,t:`Set up and say hello`,task:`Create a free account on one chatbot. Run the three practice prompts from Module 1. Save the answers.`},
    {d:2,t:`Test the truth`,task:`Ask about a topic you know well. Mark every claim right or wrong. Run the hallucination-safe prompt from Module 2.`},
    {d:3,t:`Rewrite 5 vague prompts`,task:`Take 5 vague prompts you would normally type and rewrite them with the five specifics from Module 4.`},
    {d:4,t:`Master prompt`,task:`Save the 5-part formula as a template. Use it for three different real tasks.`},
    {d:5,t:`Chain a big job`,task:`Use prompt chaining to produce a 1-page guide on any topic: audience, outline, draft, edit.`}]},
  {t:`Days 6 to 10: stack your skills`,
   explain:[
    `This is where the skills from Part 3 start to feel real. Each day produces something you can <b>keep and show</b>.`,
    `Everything you make this week can become a sample in your portfolio later. Keep your files tidy.`],
   terms:[[`Sample`,`A finished piece of work you can show to prove you can do the job.`]],
   bad:`I will just read the lessons again.`,
   good:`Review my work so far. Here are 3 things I made this week: [paste]. For each: what is strong, what is weak, and the one change that would improve it most. Then suggest a project that would stretch my skills a little further.`,
   ex:`Reviewing finished work, not rereading lessons, is what makes the skills stick.`,
   prompt:`Review my work so far. Here are 3 things I made this week: [paste them]. For each: what is strong, what is weak, and the one change that would improve it most. Then suggest a project that would stretch my skills a little further.`,
   task:`At the end of Day 10, run the review prompt on your best three pieces.`,
   days:[
    {d:6,t:`Debug and build your library`,task:`Fix 3 weak outputs using the debugging table from Module 7. Add 10 prompts to your library.`},
    {d:7,t:`Write and review week 1`,task:`Write 3 emails and 1 post in your own voice (build your style guide first). Review your week.`},
    {d:8,t:`Research a niche`,task:`Research one business niche with web search. Open 5 sources and verify 5 claims.`},
    {d:9,t:`Build a webpage or game`,task:`Build the one-page site or the Snake game from Module 10. Add two improvements.`},
    {d:10,t:`Images and automation map`,task:`Create 5 images and one social post design. Map one repetitive task as trigger, steps, result.`}]}
 ],
 check:{q:`What is the goal of Days 1 to 10?`,
  o:[`Earn your first $1,000`,`Build solid prompting skills and a prompt library`,`Quit your job`,`Buy more courses`],
  a:1, why:`The first third builds the skill base and the library you will reuse in every paid job.`}
},

/* ───────── MODULE 20 ───────── */
{n:20, part:5, mins:60, title:`Days 11 to 20: Build Your Offer`, tag:`Choose a path, make samples, and start talking to buyers.`,
 goal:`Choose one income path, create proof of your skill, and start real conversations with potential customers.`,
 can:`Choose a path, build samples and a portfolio, and start outreach.`,
 lessons:[
  {t:`Days 11 to 15: choose and build`,
   explain:[
    `Now you choose <b>one</b> path. Do not spread yourself across five. Start with freelancing or a small automation service for the fastest feedback.`,
    `Everything this week points to one outcome: a clear offer and 3 samples that prove you can deliver it.`],
   terms:[[`Offer`,`A clear description of what you sell, to whom, and for what price.`]],
   bad:`I will decide later which path to take.`,
   good:`Help me decide. My skills: [list]. Time per week: [hours]. Budget: $0. Score freelancing, automation services, digital products, content and consulting for me, then give me one single recommended offer in this exact format: "I help [customer] with [result] by [method], for [starting price]."`,
   ex:`One clear sentence, "I help local cafes get steady Instagram posts in 1 hour a week", is easier to sell than "I do AI stuff".`,
   prompt:`Help me decide. My skills: [list]. Time per week: [hours]. Budget: $0. Score freelancing, automation services, digital products, content and consulting for me. Then give me ONE recommended offer in this exact format: "I help [customer] with [result] by [method], for [starting price]." Explain how to check that price against real market rates.`,
   task:`Write your offer sentence and put it where you can see it every day.`,
   days:[
    {d:11,t:`Map one real workflow`,task:`Build the smallest version of one automation in a free no-code plan, or design one on paper in detail.`},
    {d:12,t:`Reverse engineer 3 winners`,task:`Collect 3 strong examples in your niche. Take them apart and write a template for each.`},
    {d:13,t:`Pick your path`,task:`Run the decision prompt. Write your offer sentence. Tell one person about it.`},
    {d:14,t:`Make 3 samples`,task:`Create 3 clearly labelled sample deliverables for your offer. Check every fact.`},
    {d:15,t:`One-page portfolio`,task:`Put your samples, your offer sentence and your "How I work" promise on one page. Use a free tool.`}]},
  {t:`Days 16 to 20: talk to people`,
   explain:[
    `This week is about <b>conversations</b>. Your goal is not to sell hard. It is to learn what people want and offer one small sample.`,
    `Track every message, reply and follow-up in a simple sheet. After 20 messages the patterns become clear: what gets replies and what gets ignored.`],
   terms:[[`Follow-up`,`A short second message sent politely after no reply.`],[`Conversion`,`The share of people who move to the next step, like replying or paying.`]],
   bad:`I will wait until my portfolio is perfect.`,
   good:`Here are 5 outreach messages I sent and which ones got replies: [paste]. Compare them, tell me what the replied ones have in common, and rewrite the others to follow that pattern. Keep each under 90 words and keep it honest.`,
   ex:`After 20 messages you may learn that short messages with a free sample reply at three times the rate of long introductions.`,
   prompt:`Here are my outreach messages and which got replies: [paste]. Compare them, tell me what the ones with replies have in common, and rewrite the others to follow that pattern. Keep each under 90 words and honest. Also write a polite 2-sentence follow-up message.`,
   task:`Send at least 20 messages by Day 20 and log them in a sheet.`,
   days:[
    {d:16,t:`Write your outreach`,task:`Make a list of 30 target people or businesses. Write the outreach template with the AI.`},
    {d:17,t:`Send 10 messages`,task:`Send 10 personalized messages with one free sample. Log each one.`},
    {d:18,t:`Publish 3 content pieces`,task:`Post 3 short pieces showing your process or a small result for your target customer.`},
    {d:19,t:`Follow up and improve`,task:`Send polite follow-ups. Improve your samples using any feedback you got.`},
    {d:20,t:`Review the numbers`,task:`Count messages, replies, calls. Run the comparison prompt and adjust your approach.`}]}
 ],
 check:{q:`By Day 20 you should have...`,
  o:[`Quit all other plans`,`One clear offer, 3 samples, a one-page portfolio, and real outreach under way`,`A finished 100-video channel`,`A big paid ad budget`],
  a:1, why:`The goal of the middle third is proof and conversations, not perfection.`}
},

/* ───────── MODULE 21 ───────── */
{n:21, part:5, mins:60, title:`Days 21 to 30: Launch and Earn`, tag:`Deliver real work, collect proof, and set your next 90 days.`,
 goal:`Deliver your first real or pilot project, collect proof, and leave with a repeatable system and a 90-day plan.`,
 can:`Deliver real work, collect proof, and run a repeatable 90-day plan.`,
 lessons:[
  {t:`Days 21 to 25: deliver your first results`,
   explain:[
    `The first project matters more than the first payment. Whether it is paid or a pilot, <b>deliver early, check everything, and ask for a testimonial</b>.`,
    `If someone says yes, confirm scope and deadline in writing, deliver, and ask: "Would you be willing to write two sentences about working with me?"`],
   terms:[[`Testimonial`,`A short statement from a client about the work you did.`],[`SOP`,`Standard operating procedure: your written steps for doing a job the same way every time.`]],
   bad:`Do the work and hope they pay.`,
   good:`I agreed to deliver [project] to [client] by [date]. Write: (1) a short confirmation message with scope, deadline and price, (2) a checklist to review the work before delivery, and (3) a polite message asking for a two-sentence testimonial after delivery.`,
   ex:`A confirmation message takes 2 minutes and prevents most misunderstandings about what is and is not included.`,
   prompt:`I agreed to deliver [project] to [client] by [date] for [price, or "free pilot"]. Write: (1) a short confirmation message with scope, deadline and price, (2) a checklist to review the work before delivery, and (3) a polite message asking for a two-sentence testimonial after delivery.`,
   task:`Get at least one yes, even a free pilot. If you have none yet, send 15 more messages first.`,
   days:[
    {d:21,t:`More outreach and applications`,task:`Send 15 more messages. Apply to 5 suitable small jobs on a freelance platform, with a personal note each.`},
    {d:22,t:`Start a pilot`,task:`Agree on a pilot project with one business. Write the scope in a short message.`},
    {d:23,t:`Deliver the pilot`,task:`Complete it, check every fact and detail, and deliver a day early if you can.`},
    {d:24,t:`Collect proof`,task:`Ask for a testimonial. Write a short case study: problem, what you did, result.`},
    {d:25,t:`Launch a small product (optional)`,task:`Package one template or checklist from your work. Publish it with a free sample on a platform of your choice.`}]},
  {t:`Days 26 to 30: systemize and plan`,
   explain:[
    `The last five days turn a lucky month into a <b>system</b>: a written process, a library of prompts, a place for leads, and a plan for the next 90 days.`,
    `Review honestly. What got replies, what was easy, and what did clients value? Do more of that, and drop the rest.`],
   terms:[[`System`,`A repeatable way of working that does not depend on luck or mood.`],[`Scoreboard`,`A short list of numbers you track to see if you are improving.`]],
   bad:`I will see what happens next month.`,
   good:`Here are my 30-day results: [paste messages sent, replies, calls, clients, income, hours]. Act as a blunt business coach. Tell me what is working, what to stop, and the 3 most important actions for the next 30 days. Then build a 90-day plan with weekly goals and a simple scoreboard of 5 numbers to track.`,
   ex:`Tracking five simple numbers each week (messages, replies, calls, clients, income) shows you where to improve.`,
   prompt:`Here are my 30-day results: [messages sent, replies, calls, clients, income, hours]. Act as a blunt business coach. Tell me what is working, what to stop, and the 3 most important actions for the next 30 days. Then build a 90-day plan with weekly goals and a scoreboard of 5 numbers to track.`,
   task:`Write your 90-day plan and the 5 numbers on your scoreboard. Put a date on the first weekly review.`,
   days:[
    {d:26,t:`Conversations week`,task:`Have at least 10 real conversations (messages or calls) with potential customers. Note what they ask for.`},
    {d:27,t:`Deliver and ask for referrals`,task:`Finish any open work. Ask each happy client: "Do you know one person who might need this?"`},
    {d:28,t:`Write your SOP`,task:`Write the exact steps and prompts you use to deliver your service. Add it to your library.`},
    {d:29,t:`Review your price`,task:`Look at your results and the market. Raise your price if you are getting yes more than half the time.`},
    {d:30,t:`Score and plan`,task:`Run the 30-day review prompt. Write your 90-day plan. Celebrate and take the Mastery page.`}]}
 ],
 check:{q:`What is the most important number to track in your first 30 days?`,
  o:[`The number of real conversations you have with potential customers`,`The number of AI tools you tried`,`Your follower count`,`How many courses you bought`],
  a:0, why:`Income follows conversations. Tools and followers matter far less than talking to people who might buy.`}
}

);
