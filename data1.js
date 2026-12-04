window.PARTS = [
  {id:1, name:`Foundation`, blurb:`What AI really is, how it works, and where it fails.`},
  {id:2, name:`Prompt Engineering`, blurb:`The core skill: getting the exact output you want.`},
  {id:3, name:`AI in Action`, blurb:`Writing, research, coding, design, automation and reverse engineering.`},
  {id:4, name:`Making Money`, blurb:`Every realistic income path, with honest odds.`},
  {id:5, name:`30-Day Plan`, blurb:`A day-by-day roadmap to your first paid result.`}
];

window.MODULES = [

/* ───────── MODULE 1 ───────── */
{n:1, part:1, mins:25, title:`What Is AI?`, tag:`The simplest explanation you will ever hear.`,
 goal:`Explain AI to anyone in plain words, and know the main kinds of AI tools you will use.`,
 can:`Explain what AI is in plain words and name its main tool families.`,
 lessons:[
  {t:`AI in one sentence`,
   explain:[
    `<b>Artificial Intelligence (AI)</b> is computer software that learns from examples instead of following instructions a human typed out line by line.`,
    `Old software works like a recipe: "If the email contains the word FREE, mark it spam." A person had to think of every rule. AI works like a student. You show it a million spam emails and a million normal ones, and it works out the pattern by itself.`,
    `That one idea explains almost everything about AI. It is excellent where patterns exist, and it can be wrong in ways a recipe-style program never would be.`],
   terms:[[`Software`,`A set of instructions that tells a computer what to do. Every app is software.`],[`Pattern`,`Something that repeats often enough to be predictable, such as "emails with lots of exclamation marks are often spam".`],[`Rule-based program`,`Software that only does exactly what a human wrote as a rule.`]],
   ex:`Your phone's photo app can find every picture of a dog. Nobody wrote rules about dog ears or tails. The AI studied millions of labelled dog photos and learned what dogs tend to look like.`,
   prompt:`I know nothing about AI. Explain what AI is in 5 short sentences using a cooking example. Then list 3 apps on a normal phone that use AI and say what pattern each one learned.`,
   task:`Write down 5 things you did this week that used AI without you noticing (maps, spam filter, video recommendations, face unlock, autocorrect).`},
  {t:`Meet your new tool: the chatbot`,
   explain:[
    `The AI you will use most is a <b>chatbot</b>: a website or app where you type a message and the AI types back. ChatGPT, Claude and Gemini are examples. All of them have free versions.`,
    `Chatbots run on a <b>Large Language Model (LLM)</b>. That is an AI trained on a huge amount of text so it can write, summarize, translate, explain and answer questions.`,
    `What you type is called a <b>prompt</b>. Your main skill in this course is writing better prompts.`],
   terms:[[`Chatbot`,`An app where you chat with an AI in plain language.`],[`Large Language Model (LLM)`,`The AI engine behind a chatbot, trained on huge amounts of text.`],[`Prompt`,`The message or instruction you give the AI.`],[`Output`,`What the AI gives back.`]],
   ex:`You type: "Give me 3 name ideas for a dog-walking business." The chatbot replies with three names. Your message is the prompt. Its reply is the output.`,
   prompt:`I am a complete beginner. Tell me 5 things you are genuinely good at and 5 things you are bad at or often get wrong. Give one honest example for each.`,
   task:`Create a free account on one chatbot and run the prompt above. Save the answer in a notes file so you can compare it later.`},
  {t:`The five families of AI tools`,
   explain:[
    `AI tools come in families: <b>text</b> (chatbots), <b>images</b> (pictures from words), <b>audio and video</b> (voices, music, clips), <b>code</b> (helps write programs) and <b>agents</b> (AI that carries out several steps on its own, such as researching a topic).`,
    `New tools launch every month. Do not memorize brand names. Learn the families and what each is good for, and you can pick up any new tool in an hour.`],
   terms:[[`Image generator`,`An AI that creates pictures from a written description.`],[`Agent`,`An AI that can plan and carry out several steps by itself, using tools like web search.`]],
   ex:`A small business owner uses a chatbot for emails, an image tool for Instagram posts, and an agent to research competitors. Three families, one person, one afternoon.`,
   prompt:`List the 5 families of AI tools (text, image, audio/video, code, agents). For each, name one popular tool, what it is best used for, and whether it has a free plan. Tell me if your information might be out of date.`,
   task:`Pick tools from two different families and spend 10 minutes trying each.`}
 ],
 check:{q:`Which sentence best describes modern AI?`,
  o:[`A robot with feelings that thinks like a human`,`Software that learns patterns from large amounts of examples`,`A giant database that looks up the one correct answer`,`A program where programmers wrote a rule for everything`],
  a:1, why:`AI learns patterns from examples. It does not have feelings, it does not look up a single right answer, and nobody hand-wrote every rule.`}
},

/* ───────── MODULE 2 ───────── */
{n:2, part:1, mins:30, title:`How AI "Thinks"`, tag:`Patterns and predictions, not magic.`,
 goal:`Understand why AI is brilliant and why it sometimes confidently lies, so you can use it safely.`,
 can:`Explain how AI produces answers, why it hallucinates, and how to protect yourself.`,
 lessons:[
  {t:`It predicts the next word`,
   explain:[
    `An LLM does one trick extremely well. It predicts which word (or word piece) should come next, over and over, until the answer is finished.`,
    `Your phone keyboard suggests the next word. An LLM is the same idea, trained on far more text and with far more skill.`,
    `This is why your wording matters. Different words in your prompt send the prediction down different paths.`],
   terms:[[`Training`,`Showing an AI huge amounts of examples so it learns patterns.`],[`Model`,`The finished "brain" that training produces. It makes the predictions.`],[`Token`,`A small chunk of text, often part of a word, that the AI reads and writes.`]],
   ex:`Type "Once upon a" on your phone and it suggests "time". An LLM does this thousands of times in a row to write a whole paragraph.`,
   prompt:`Complete this sentence in 5 different ways, from most likely to most surprising, and explain why each one fits: "The coffee shop was quiet until..."`,
   task:`Run the prompt twice. Notice the answers differ. That variety is prediction, not memory.`},
  {t:`Why AI makes things up`,
   explain:[
    `Because AI predicts likely-sounding text, it can write something that sounds perfect and is false. This is called a <b>hallucination</b>.`,
    `It happens most with obscure facts, exact numbers, quotes, links and sources. The AI does not feel unsure, so it will not warn you unless you ask it to.`,
    `The fix is a technique you can use today: give it permission to say "I don't know", and verify anything important.`],
   terms:[[`Hallucination`,`When an AI states something false in a confident, believable way.`],[`Source`,`The original place a fact comes from, like a study, a book or an official website.`]],
   bad:`Give me 5 studies proving that cold showers boost productivity.`,
   good:`What does research say about cold showers and productivity? Only mention studies you are confident exist. For each, say how sure you are (high, medium, low). If the evidence is weak or you are unsure, say so plainly.`,
   ex:`A student asked an AI for sources and got 5 real-looking paper titles. Three did not exist. The bad prompt demanded proof, so the AI supplied some. The good prompt allows doubt.`,
   prompt:`Tell me about the history of the paperclip. After your answer, list which facts you are most confident about and which ones I should double-check.`,
   task:`Ask a chatbot about a topic you know very well. Mark each claim right or wrong. How many were wrong?`},
  {t:`Memory and the context window`,
   explain:[
    `A chatbot only "sees" the text in the current conversation. That limit is its <b>context window</b>. A brand-new chat starts blank.`,
    `In a very long chat, early details can fall out of view. When answers start to drift, open a new chat and paste a short summary.`,
    `Some tools offer a "memory" setting that saves notes about you between chats. It is optional and you control it.`],
   terms:[[`Context window`,`The amount of text the AI can keep in view at one time.`],[`Chat`,`One conversation thread with the AI.`]],
   ex:`You spend an hour planning a trip in one chat, then ask about "the hotel". The AI may mix up which hotel. A fresh chat with a 5-line summary fixes it.`,
   prompt:`Here are 3 facts: (1) My shop sells candles. (2) My customers are mostly students. (3) My budget is $100 a month. Using ONLY these facts, suggest 3 marketing ideas. Do not invent other details.`,
   task:`Open a brand-new chat and ask "What did I tell you about my shop?" Notice it knows nothing. That is the context window at work.`}
 ],
 check:{q:`Why do AI chatbots sometimes state false things with total confidence?`,
  o:[`They are lying on purpose`,`They have no internet and no data`,`They predict likely-sounding text instead of checking facts`,`They only repeat whatever the user said`],
  a:2, why:`The model predicts the most likely next words. Likely-sounding and true are not the same thing, which is why you verify important facts.`}
},

/* ───────── MODULE 3 ───────── */
{n:3, part:1, mins:30, title:`What AI Can and Cannot Do`, tag:`Set realistic expectations and never get burned.`,
 goal:`Know exactly where to trust AI, where to double-check, and what you must never share with it.`,
 can:`Know where to trust AI, where to double-check, and what never to share.`,
 lessons:[
  {t:`Where AI is excellent`,
   explain:[
    `AI shines at tasks with clear patterns: <b>drafting, rewriting, summarizing, translating, brainstorming, explaining, organizing and writing code</b>.`,
    `Think of it as an extremely fast assistant who has read a huge library. It is at its best when you hand it the material and a clear job.`],
   terms:[[`Draft`,`A first version that is meant to be improved.`],[`Brainstorm`,`Generating many ideas quickly, without judging them yet.`]],
   ex:`You paste a messy two-page meeting transcript and ask for a 5-bullet summary with action items. It takes 10 seconds, and you only need to check it.`,
   prompt:`I will paste meeting notes. Summarize them in 5 bullets, then list action items as "Who - What - By when". If anything is unclear, put it under "Questions".\n\nNotes: [paste any notes here]`,
   task:`Paste in any long text you have (an article, a long email) and get a 5-bullet summary.`},
  {t:`Where AI is weak`,
   explain:[
    `Be careful with exact facts and numbers, anything recent (unless the tool can search the web), complex math, legal or medical decisions, and anything that needs real-world experience.`,
    `AI also copies <b>bias</b> from the data it learned from, and it tends to be overly agreeable. Ask "Is my idea good?" and you will usually hear "Yes!".`,
    `Never paste passwords, bank details, or private information about other people into a chatbot.`],
   terms:[[`Bias`,`An unfair tilt in answers, caused by unbalanced data the AI learned from.`],[`Web search mode`,`A setting that lets a chatbot look things up online instead of relying only on what it learned in training.`]],
   bad:`Is my business idea good?`,
   good:`Act as a skeptical investor. Here is my business idea: [idea]. List the 5 biggest reasons it could fail, the assumptions I should test first, and what evidence would change your mind. Do not flatter me.`,
   ex:`Asked "Is my idea good?", most chatbots give praise. Asked to play a skeptical investor, they reveal real weaknesses you can fix.`,
   prompt:`Act as a skeptical investor. My idea: [describe an idea]. List the 5 biggest reasons it could fail and the cheapest way to test each one. Do not flatter me.`,
   task:`Ask the AI about a piece of news from this week. Does it admit it may be out of date, or does it search the web?`},
  {t:`The smart-intern rule`,
   explain:[
    `Treat AI like a smart, fast, sometimes careless intern. You give clear instructions, it does the first 80%, and you check the important 20%.`,
    `You stay responsible for whatever you publish or send. Checking is a skill you can sell, because people pay for AI work that is correct, not just fast.`,
    `Before you use any output, run this checklist: facts verified, tone fits, no private data, nothing copied from someone else.`],
   terms:[[`Verify`,`Check that something is true by looking at a trustworthy source.`]],
   ex:`A freelancer uses AI to write product descriptions in 5 minutes, then spends 5 more minutes checking sizes and materials against the supplier sheet. Clients get speed and accuracy.`,
   prompt:`Act as a careful fact-checker. Below is a text. List every claim that could be wrong or that I should verify, ranked by risk, and tell me how to check each one.\n\nText: [paste text]`,
   task:`Write your own 4-item "before I use AI output" checklist and keep it where you work.`}
 ],
 check:{q:`What is the safest way to treat AI output?`,
  o:[`Trust it fully because it is a computer`,`Never use it for real work`,`Use it as a fast first draft and verify important facts yourself`,`Only use it for images`],
  a:2, why:`The smart-intern rule: let AI do the heavy first pass, then you check what matters before it goes out.`}
},

/* ───────── MODULE 4 ───────── */
{n:4, part:2, mins:35, title:`Your First Real Prompt`, tag:`Talk to AI so it gives you what you actually meant.`,
 goal:`Turn a vague idea into a clear prompt, and refine the result with follow-ups.`,
 can:`Turn a vague idea into a clear prompt and refine it in follow-ups.`,
 lessons:[
  {t:`Vague in, vague out`,
   explain:[
    `AI cannot read your mind. When you say little, it fills the gaps with the most average guess.`,
    `A good prompt answers four questions: <b>What do you want? For whom? In what format? In what tone and length?</b>`],
   terms:[[`Format`,`The shape of the answer: a list, a table, an email, a paragraph, code.`],[`Tone`,`The attitude of the writing: friendly, formal, funny, serious.`]],
   bad:`Write about dogs.`,
   good:`Write a 100-word friendly paragraph for first-time dog owners explaining why puppies chew things and 3 ways to stop it. Use simple words.`,
   ex:`The bad prompt gives a generic encyclopedia entry. The good prompt gives something you can post today.`,
   prompt:`Write a 100-word friendly paragraph for [audience] explaining [topic] with 3 practical tips. Use simple words and no jargon.`,
   task:`Replace the brackets with a topic you care about and run it. Then run the same topic as just "Write about [topic]" and compare.`},
  {t:`Add the five specifics`,
   explain:[
    `Most weak prompts are missing one of five things: <b>audience, length, tone, format and goal</b>.`,
    `You do not need long prompts. You need complete ones. Two precise sentences beat a vague paragraph.`],
   terms:[[`Audience`,`The people who will read or use the output.`],[`Goal`,`What the output should achieve, like "get comments" or "book a call".`]],
   bad:`Make a post for my bakery.`,
   good:`Write an Instagram caption for my small family bakery announcing our new cinnamon rolls. Tone: warm and a little funny. Length: under 50 words. End with a question to get comments, then add 3 hashtags.`,
   ex:`The good prompt contains all five specifics. The AI makes no guesses, so the first draft is usually close to final.`,
   prompt:`Write a [platform] post for [business] announcing [thing]. Tone: [tone]. Length: under [number] words. End with one question. Give me 3 versions.`,
   task:`Write the prompt for a real post you could publish this week and run it.`},
  {t:`Talk back: iterate`,
   explain:[
    `The first answer is a <b>draft</b>, not a verdict. The real skill is the follow-up.`,
    `Good follow-ups are specific: "shorter", "warmer", "keep paragraph one and rewrite the rest", "give me 3 options". You are steering, not starting over.`],
   terms:[[`Iterate`,`Improve something in small repeated rounds.`]],
   bad:`That's bad. Do it again.`,
   good:`Keep the structure, but make it shorter (under 80 words), warmer, and remove the exclamation marks.`,
   ex:`"Do it again" makes the AI guess what was wrong. A precise follow-up changes only what you want changed.`,
   prompt:`Here is my draft: [paste a draft]. Improve it in three steps: first fix clarity, then make it 20% shorter, then give me 3 alternative opening lines.`,
   task:`Take any AI output and refine it with 3 follow-ups. Save the final version next to the first one.`}
 ],
 check:{q:`A prompt gives you bad results. What should you do first?`,
  o:[`Switch to a different AI tool`,`Type the same prompt again in capital letters`,`Add specifics (audience, format, length, tone) and refine with follow-ups`,`Make the prompt as short as possible`],
  a:2, why:`Better results nearly always come from clearer instructions, not a different tool. Then you steer with follow-ups.`}
},

/* ───────── MODULE 5 ───────── */
{n:5, part:2, mins:40, title:`The 5-Part Prompt Formula`, tag:`One repeatable structure for almost any task.`,
 goal:`Write a complete, professional prompt in under two minutes using Role, Task, Context, Format and Rules.`,
 can:`Write a complete 5-part prompt in under two minutes.`,
 lessons:[
  {t:`Role and Task`,
   explain:[
    `The formula has five parts: <b>Role, Task, Context, Format, Rules</b>. We will learn two per lesson.`,
    `<b>Role</b> tells the AI who to be, which sets its level of expertise and voice. <b>Task</b> is the single job you want done. Use a strong verb: write, compare, rewrite, plan, list.`],
   terms:[[`Role`,`A job or personality you assign, like "hiring manager" or "patient teacher".`],[`Task`,`The one specific job the AI must do.`]],
   bad:`Help me with my resume.`,
   good:`You are a hiring manager with 10 years in marketing. Task: review the resume bullet points below and rewrite the weakest 3 to show results with numbers.\n\n[paste bullets]`,
   ex:`With a role, the AI judges the resume like a real hiring manager would, instead of giving generic advice about fonts.`,
   prompt:`You are a [role with experience]. Task: [one clear verb + what you want].\n\n[paste any material here]`,
   task:`Try the same task with 3 different roles (teacher, lawyer, comedian) and see how the voice changes.`},
  {t:`Context and Format`,
   explain:[
    `<b>Context</b> is the background the AI cannot know: who you are, your situation, your limits. <b>Format</b> is exactly how the answer should look.`,
    `If you only add one thing to a weak prompt, add context. It is the biggest quality jump.`],
   terms:[[`Context`,`Background facts that help the AI give a relevant answer.`],[`Table`,`Information arranged in rows and columns.`]],
   bad:`Plan my week.`,
   good:`Context: I work 9 to 5, have a 2-hour commute, and want to learn Spanish and exercise 3 times this week. Task: plan my week. Format: a table with days as rows and "morning", "evening" as columns. Keep each cell under 8 words.`,
   ex:`Without context, you get a generic schedule that ignores your commute. With it, the plan actually fits your life.`,
   prompt:`Context: [your situation and limits].\nTask: [what you want done].\nFormat: [table / bullets / email / steps], [max length].`,
   task:`Plan something real for tomorrow using Context, Task and Format.`},
  {t:`Rules and examples`,
   explain:[
    `<b>Rules</b> are the guardrails: what to include, what to avoid, length limits, words to ban.`,
    `Adding an <b>example</b> of the style you want is the strongest rule of all. Showing two or three examples is called <b>few-shot prompting</b>.`],
   terms:[[`Rule (constraint)`,`A limit or requirement the output must follow.`],[`Few-shot prompting`,`Giving the AI a few examples so it copies the pattern.`]],
   bad:`Write product titles.`,
   good:`Write 5 product titles for a stainless steel water bottle. Rules: under 60 characters, no ALL CAPS, include one benefit. Match the style of these examples:\n"Keeps Drinks Ice Cold for 24 Hours"\n"Leakproof Bottle for Gym and Commute"`,
   ex:`The examples teach style faster than any description. The rules stop the usual problems before they happen.`,
   prompt:`ROLE: You are a [role].\nTASK: [task].\nCONTEXT: [background].\nFORMAT: [format and length].\nRULES: [do this], [never do that].\nEXAMPLE OF THE STYLE I WANT: [paste example]`,
   task:`Save the five-line template above in your notes as "Master prompt". You will use it all course.`}
 ],
 check:{q:`Which part of the formula tells the AI how the answer should look (table, bullets, word count)?`,
  o:[`Role`,`Task`,`Format`,`Context`],
  a:2, why:`Format controls the shape of the answer. Role sets the voice, Task is the job, and Context is the background.`}
},

/* ───────── MODULE 6 ───────── */
{n:6, part:2, mins:40, title:`Advanced Prompting`, tag:`Chains, reasoning, interviews and self-improving loops.`,
 goal:`Handle big or complex jobs by breaking them down, making the AI reason, and making it improve its own work.`,
 can:`Break big jobs into chains, make AI interview you, and have it improve its own work.`,
 lessons:[
  {t:`Make it think step by step`,
   explain:[
    `For anything involving logic, comparison or numbers, tell the AI to <b>show its steps</b> before the final answer. Reasoning on the page leads to fewer mistakes.`,
    `Ask for assumptions too. Hidden assumptions are where wrong answers hide.`],
   terms:[[`Assumption`,`Something taken as true without proof, such as "the car costs $20,000".`],[`Reasoning`,`The step-by-step thinking that leads to an answer.`]],
   bad:`Is it cheaper to rent or buy a car for 3 years?`,
   good:`Compare renting and buying a car for 3 years. First list the costs to consider. Then calculate each option using example numbers I can change. Then recommend one. Show your steps and list every assumption.`,
   ex:`The bad prompt gets a confident one-liner. The good prompt gives a calculation you can check and adjust with your own numbers.`,
   prompt:`I need to decide: [your decision]. First list the factors that matter. Then compare the options factor by factor in a table. Then recommend one, and list the assumptions that would change your recommendation.`,
   task:`Run the prompt on a real decision you are facing. Change one assumption and ask it to redo the comparison.`},
  {t:`Prompt chaining`,
   explain:[
    `One giant prompt for a giant job usually gives a shallow result. Instead, <b>chain</b> small prompts where each step feeds the next.`,
    `Example chain for a guide: (1) define the reader, (2) outline, (3) write one section at a time, (4) edit the whole. You check each step before moving on.`],
   terms:[[`Prompt chain`,`A series of prompts where each output becomes the input for the next.`],[`Outline`,`A skeleton of headings showing the structure of a piece of writing.`]],
   bad:`Write me a complete 30-page guide on saving money.`,
   good:`Step 1 of 4. I am writing a guide on saving money for university students. Define the reader: their top 5 money problems, what they already know, and what they want to achieve. Keep it to one page. Wait for my approval before step 2 (outline).`,
   ex:`Splitting the job keeps every answer focused. If step 1 is wrong you fix it in 30 seconds instead of rewriting 30 pages.`,
   prompt:`We will build a [type of document] in 4 steps: (1) define the reader, (2) outline, (3) write one section at a time, (4) edit. Do ONLY step 1 now. Topic: [topic]. Ask me up to 3 questions first if you need more information.`,
   task:`Run all four steps for a short 1-page guide on any topic. Paste each approved output into the next prompt.`},
  {t:`Let the AI interview you`,
   explain:[
    `Often you do not know what to put in the prompt. So flip it: <b>make the AI ask you the questions.</b>`,
    `This pulls the exact context out of your head, and the final result is far more personal than anything you could write in one go.`],
   terms:[[`Business plan`,`A document describing what you will sell, to whom, and how you will make money.`]],
   bad:`Write my business plan.`,
   good:`I want to create a simple one-page plan for a small side business. Before writing anything, interview me. Ask one question at a time, up to 7 questions, covering my skills, time, budget and target customers. After my last answer, write the plan.`,
   ex:`The bad prompt forces the AI to invent your life. The interview gets real details first.`,
   prompt:`I want to [goal]. Before you write anything, interview me. Ask ONE question at a time, up to 7 questions, about anything you need to know. After my final answer, produce [the output].`,
   task:`Let the AI interview you about a goal you actually have. Save the result.`},
  {t:`The self-critique loop`,
   explain:[
    `Ask the AI to write, then <b>criticize its own work against criteria you set</b>, then rewrite. The second draft is usually much better.`,
    `Give it a scoring rubric (for example clarity, specificity, originality, each out of 10). That turns vague "make it better" into measurable improvement.`],
   terms:[[`Rubric`,`A list of criteria used to judge quality.`],[`Critique`,`A careful evaluation that points out weaknesses.`]],
   bad:`Make it better.`,
   good:`Score the text below out of 10 for clarity, specificity and originality, and explain each score. Then rewrite it so every score is at least 9. Show the rewritten version only.\n\n[paste text]`,
   ex:`"Make it better" is a guess. A rubric tells the AI exactly what "better" means.`,
   prompt:`Here is my text: [paste]. Step 1: critique it against these criteria: [clarity, specificity, originality]. Score each 1 to 10. Step 2: rewrite it to fix every weakness. Step 3: tell me what you changed in 3 bullets.`,
   task:`Run one of your own drafts through this loop twice. Compare version 1 with version 3.`}
 ],
 check:{q:`Which technique helps most when a task is too big for one prompt?`,
  o:[`Typing in capital letters`,`Asking for a longer answer`,`Using fewer words`,`Prompt chaining`],
  a:3, why:`Chaining breaks a big job into checked steps, so each answer stays focused and errors are caught early.`}
},

/* ───────── MODULE 7 ───────── */
{n:7, part:2, mins:30, title:`Prompt Debugging`, tag:`When the AI gives you garbage, here is how to fix it.`,
 goal:`Diagnose why a prompt failed and fix it fast, then store winning prompts in your own library.`,
 can:`Fix a failing prompt in minutes and keep a personal library of prompts that work.`,
 lessons:[
  {t:`Diagnose the five common failures`,
   explain:[
    `Bad outputs follow a small number of patterns. Name the pattern, apply the fix, and you will rarely be stuck.`,
    `When you give feedback, list the exact problems and say what to keep. "Fix only these three things" prevents the AI from rewriting parts you liked.`],
   table:{head:[`The problem`,`The cause`,`The fix`],rows:[
     [`Too generic`,`Missing context and examples`,`Add your situation, audience, and one example of what good looks like`],
     [`Wrong format`,`Format never stated`,`Say exactly: "a table with 3 columns" or "5 bullets under 12 words each"`],
     [`Wrong length`,`No number given`,`Give a number and ask it to count: "exactly 120 words"`],
     [`Made-up facts`,`AI guessed to fill a gap`,`Paste the source text, say "use only this", and allow "unknown"`],
     [`Ignored instruction`,`Too many tasks or rule buried in the middle`,`One task per prompt. Put the key rule at the end and repeat it`]]},
   terms:[[`Debug`,`Find out why something is not working and fix it.`]],
   bad:`This is wrong, fix it.`,
   good:`Three problems: (1) it is too formal, (2) it is 300 words and I need 100, (3) it is missing the price ($49). Fix only those three and keep everything else the same.`,
   ex:`Naming the problems makes the AI's second try hit the target. "Fix it" makes it guess again.`,
   prompt:`The output you gave me has these problems: [list the problems]. Keep these parts exactly as they are: [what you liked]. Rewrite it fixing only the problems. Before you answer, count the words and confirm the limit of [number] words.`,
   task:`Find an old AI output you were not happy with. Diagnose it using the table and rewrite your feedback.`},
  {t:`Build your prompt library`,
   explain:[
    `Every prompt that works is an asset. Save it as a <b>template</b> with [BRACKETS] for the parts that change.`,
    `Keep a simple document or spreadsheet with three columns: name, when to use it, template. In a few weeks you will have 20 to 30 prompts that make you faster than most beginners, and later you can sell this skill.`],
   terms:[[`Template`,`A reusable pattern with blanks you fill in each time.`],[`Placeholder`,`A marked blank like [TOPIC] that you replace.`]],
   bad:`(Searching old chats every time you need a prompt that worked.)`,
   good:`Name: Weekly planner. When to use: planning any week with fixed commitments. Template: Context: [my commitments]. Task: plan my week. Format: table, days by morning/evening. Rules: max 8 words per cell.`,
   ex:`A freelancer with a prompt library starts every client job from a proven template instead of a blank page, and delivers faster.`,
   prompt:`Turn the prompt below into a reusable template. Replace anything specific with [BRACKET] placeholders, then add a one-line note on when to use it and one example of filled-in values.\n\nPrompt that worked: [paste a prompt]`,
   task:`Create your library document today and add your first 5 prompts from this course.`}
 ],
 check:{q:`The AI keeps ignoring your word limit. What is the best fix?`,
  o:[`Ask for a longer answer`,`State the exact limit clearly at the end and ask it to count the words`,`Delete the chat and give up`,`Add more roles`],
  a:1, why:`Put the exact number in plain words near the end, and ask the AI to verify its own count. Specific, measurable rules get followed.`}
}

];
