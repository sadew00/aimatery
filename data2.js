window.MODULES.push(

/* ───────── MODULE 8 ───────── */
{n:8, part:3, mins:40, title:`AI for Writing`, tag:`Emails, articles, scripts and posts in your own voice.`,
 goal:`Produce clear emails, posts, articles and scripts in minutes, and make them sound like you.`,
 can:`Produce emails, posts, articles and scripts that sound like you, in minutes.`,
 lessons:[
  {t:`Emails and messages`,
   explain:[
    `Emails are the easiest win. They follow a simple shape: <b>purpose, key facts, one clear request</b>.`,
    `Give the AI the facts and the relationship (boss, customer, stranger). It handles the wording and the tone.`],
   terms:[[`Relationship`,`Who the reader is to you. It decides how formal to be.`],[`Call to action`,`The one thing you want the reader to do next.`]],
   bad:`Write an email to my boss about a raise.`,
   good:`Write a polite, confident email to my manager asking for a 10% raise. Facts: 2 years here, led two projects, took on extra duties. Tone: respectful, not pushy. Under 150 words. End by asking for a 15-minute meeting.`,
   ex:`The bad prompt invents facts about you. The good prompt uses only your real facts, so the email is believable and ready to send after a quick read.`,
   prompt:`Write an email to [who, and your relationship to them]. Purpose: [why you are writing]. Facts to include: [list]. Tone: [tone]. Under [number] words. End with this request: [call to action]. Give me 2 subject lines.`,
   task:`Write a real email you need to send this week with this prompt. Read it aloud before sending.`},
  {t:`Articles, scripts and posts`,
   explain:[
    `Long writing works best as a chain: <b>outline, then draft section by section, then edit</b>. Never ask for the finished piece in one go.`,
    `The most valuable step is the first one. A strong outline with a clear reader and one main promise makes everything after it easy.`],
   terms:[[`Hook`,`The opening line that makes someone keep reading or watching.`],[`Script`,`Written words meant to be spoken, such as for a video.`]],
   bad:`Write a blog post about productivity.`,
   good:`Step 1: I am writing a 900-word blog post for freelancers who struggle to focus. Give me 3 possible angles with a hook for each. After I choose one, you will write the outline, then each section, then I will ask you to edit.`,
   ex:`Choosing the angle first avoids the generic "10 productivity tips" post that nobody remembers.`,
   prompt:`I am writing a [post / script / newsletter] for [reader] with one promise: [what they will get]. Give me 3 angles with a strong first line for each. Wait for my choice, then write an outline with 5 headings. Do not write the full text yet.`,
   task:`Run the three steps to create a short post you could publish. Keep the outline in your notes.`},
  {t:`Make it sound like you`,
   explain:[
    `AI writing sounds generic until you teach it your style. Paste <b>2 to 3 samples</b> of your own writing and ask it to describe your style first.`,
    `Save that style description. Paste it at the top of future prompts and every draft will sound more like you.`],
   terms:[[`Style guide`,`A short description of how someone writes: sentence length, words, humor, openings.`],[`Sample`,`A real example of your writing.`]],
   bad:`Write like me.`,
   good:`Here are 3 things I wrote: [paste samples]. Analyze them and describe my writing style in 6 bullets (sentence length, vocabulary, humor, how I open and close). Then write a 120-word post about [topic] in that style.`,
   ex:`When the AI describes your style back to you, you can correct it ("I never use exclamation marks") and lock it in.`,
   prompt:`Here are 3 samples of my writing: [paste 3 samples]. Describe my style in 6 bullets. Then write [what you need] about [topic] in that style. Avoid these words I never use: [list].`,
   task:`Create your personal style guide and save it in your prompt library.`}
 ],
 check:{q:`What is the best workflow for a long article?`,
  o:[`One prompt asking for the finished article`,`Outline first, then draft section by section, then edit`,`Copy an existing article`,`Skip reading it before posting`],
  a:1, why:`Chaining (outline, draft, edit) keeps quality high and lets you fix problems early.`}
},

/* ───────── MODULE 9 ───────── */
{n:9, part:3, mins:40, title:`AI for Research`, tag:`Find answers faster than search, and check them properly.`,
 goal:`Research a market or topic in about an hour, with sources you have personally checked.`,
 can:`Research a market or topic in an hour, with sources you have checked.`,
 lessons:[
  {t:`Research with web-connected AI`,
   explain:[
    `Many chatbots can search the web, and some have a deeper <b>research mode</b> that reads many pages and writes a report. Turn that mode on for current topics.`,
    `Always demand <b>a link next to every claim</b>. Then open at least the three most important links yourself. If a link does not support the claim, throw the claim out.`],
   terms:[[`Research mode`,`A setting where the AI searches many web pages and compiles a report.`],[`Citation`,`A reference to where a fact came from, ideally with a link.`]],
   bad:`Tell me about the electric scooter market.`,
   good:`Research the electric scooter market using web search. Give: market size (with source and year), the top 5 competitors, 3 current trends, and 3 common customer complaints from reviews. Put a link next to every claim and mark anything you could not verify.`,
   ex:`The bad prompt returns a smooth summary with no way to check it. The good prompt returns a checkable fact sheet.`,
   prompt:`Research [topic] using web search. Give me: [3 to 5 specific things you need]. Put a link next to every claim. Mark anything you could not verify as "UNVERIFIED". Finish with the 3 best sources to read in full.`,
   task:`Research a topic related to a job or business you like. Open 3 links and write down whether each one backs up the claim.`},
  {t:`Summarize and compare documents`,
   explain:[
    `When you paste or upload a document, tell the AI to <b>use only that text</b>. This sharply reduces made-up details.`,
    `Ask for structure: a summary, key numbers, risks, and open questions. For two documents, ask for a comparison table.`],
   terms:[[`Upload`,`Sending a file (like a PDF) to the chatbot so it can read it.`],[`Key numbers`,`The figures in a document that matter most to a decision.`]],
   bad:`Summarize this.`,
   good:`Use ONLY the text below. Give a 5-bullet summary, the 3 most important numbers, and 2 things the author implies but does not say. If something is not in the text, write "not stated".\n\n[paste text]`,
   ex:`The phrase "not stated" gives the AI an honest exit, so it does not invent a missing number.`,
   prompt:`Use ONLY the document below. Task: [summarize / compare with the second document / find risks]. Format: [bullets or table]. If something is not in the document, write "not stated".\n\nDocument: [paste or upload]`,
   task:`Take a real document (a contract, a policy, an article) and get a structured summary. Check one number against the original.`},
  {t:`Learn anything fast`,
   explain:[
    `AI is an excellent tutor if you make it <b>teach, then quiz you</b>. Passive reading feels easy but you forget it. Being asked questions makes it stick.`,
    `Use a ladder: simple explanation, then example, then quiz, then a small project. This is how you will learn every tool in the rest of this course.`],
   terms:[[`Tutor`,`A teacher who guides you step by step.`],[`Active recall`,`Learning by answering questions from memory instead of rereading.`]],
   bad:`Teach me accounting.`,
   good:`Teach me bookkeeping basics in 5 short lessons for a complete beginner. After each lesson, ask me 3 questions, wait for my answers, and correct me before moving on. Start with lesson 1.`,
   ex:`Waiting for your answers turns the chatbot from a lecture into a lesson. You will know quickly where you are weak.`,
   prompt:`Teach me [skill] in 5 short lessons for a complete beginner. For each lesson: explain simply, give a real example, then ask me 3 questions. Wait for my answers and correct me before the next lesson. Begin with lesson 1.`,
   task:`Pick a skill you want (for example Excel basics) and complete lesson 1 right now.`}
 ],
 check:{q:`You asked AI for market statistics. What must you do before using them?`,
  o:[`Nothing, AI is accurate`,`Open the cited sources and confirm the numbers`,`Ask the same AI if it agrees`,`Round the numbers up`],
  a:1, why:`Statistics are exactly where hallucinations hide. Open the source and confirm before you repeat a number to anyone.`}
},

/* ───────── MODULE 10 ───────── */
{n:10, part:3, mins:60, title:`AI for Coding`, tag:`Build a webpage and a game without being a programmer.`,
 goal:`Build a working webpage and a simple game using only plain-English instructions.`,
 can:`Build a working webpage and a simple game using only plain-English instructions.`,
 lessons:[
  {t:`Code in plain words: your first webpage`,
   explain:[
    `<b>Code</b> is just instructions a computer can follow. You do not need to learn it first. You describe what you want, the AI writes it, you run it, and you report what is wrong.`,
    `The easiest place to start is a single file called an HTML file. Double-click it and it opens in your browser, no installation needed.`],
   terms:[[`Code`,`Written instructions for a computer.`],[`HTML`,`The language that describes the content and layout of a webpage.`],[`CSS`,`The language that styles a page: colors, fonts, spacing.`],[`JavaScript`,`The language that makes a page interactive.`],[`Browser`,`The program you use to view websites, like Chrome or Safari.`]],
   bad:`Make me a website.`,
   good:`Create a single-file HTML page for a dog-walking business called Happy Paws. Sections: a hero with a call-to-action button, 3 services with prices, 2 testimonials, and a contact form. Clean modern style, mobile friendly. Give me the full code in one block, then explain in 3 steps how to save and open it.`,
   ex:`Saving the code as index.html and double-clicking it opens a real page in minutes. You can then keep asking for changes: "make the button green", "add a pricing table".`,
   prompt:`Create a single-file HTML page for [business name], a [type of business]. Sections: [list]. Style: [clean, modern, playful]. Mobile friendly. Give me the full code in one block and explain in 3 simple steps how to save it and open it in my browser.`,
   task:`Create the file, open it, then ask for 3 changes. Congratulations, you just built a website.`},
  {t:`Build a simple game`,
   explain:[
    `A game is a great first project because you instantly see whether it works. Start small, get it running, then add features one at a time.`,
    `Steps: (1) ask for the game in a single HTML file, (2) save it as game.html, (3) open it, (4) play it, (5) ask for one improvement at a time.`],
   terms:[[`Canvas`,`A drawing area on a webpage where graphics and games are drawn.`],[`Feature`,`One capability you add, like a score counter.`]],
   bad:`Make a game.`,
   good:`Build the classic Snake game as one HTML file using JavaScript and the canvas. Arrow keys to move, a score display, a game-over screen with a Restart button, and speed that increases every 5 points. Add short comments in plain English explaining each part for a beginner.`,
   ex:`After it works, upgrade it one step at a time: "save the high score in the browser", "add sound on eating", "add a pause key". Never ask for five things at once.`,
   steps:[`Paste the good prompt into your chatbot and copy the code it gives you.`,`Save it as <b>game.html</b> using any plain text editor (Notepad on Windows, TextEdit in plain-text mode on Mac).`,`Double-click the file to open it in your browser and play.`,`Ask for one improvement and replace the code with the new version.`],
   prompt:`Build the classic Snake game as one HTML file using JavaScript and the canvas. Arrow keys to move, a score display, a game-over screen with a Restart button, and speed that increases every 5 points. Add short comments in plain English explaining each part for a beginner. Then tell me how to save and run it.`,
   task:`Build it, play it, then add one improvement of your own choosing.`},
  {t:`Fix problems with AI (debugging)`,
   explain:[
    `The first version often has a bug. A <b>bug</b> is a mistake in the code. The fix is a three-part report: <b>what you expected, what actually happened, and the exact error message</b>.`,
    `Paste the full code and ask for the corrected full file. Pieces of code are easy to paste into the wrong place.`,
    `Safety note: only run code in a browser page like this. Never run code you do not understand that asks to change files, install programs or access your accounts.`],
   terms:[[`Bug`,`A mistake in code that makes it behave wrongly.`],[`Error message`,`A note from the computer explaining what went wrong.`],[`Console`,`A hidden browser panel (press F12) that shows error messages.`]],
   bad:`It doesn't work.`,
   good:`I ran your code. Expected: the snake moves when I press the arrow keys. Actual: nothing moves. The browser console shows: [paste error]. Here is the full code: [paste]. Explain the cause in simple words, then give me the corrected full file.`,
   ex:`With all three parts of the report the AI usually fixes the bug on the first try. With "it doesn't work" it has to guess.`,
   prompt:`I ran your code. Expected: [what should happen]. Actual: [what really happens]. Browser console error (press F12 to see it): [paste, or write "none"]. Here is the full code: [paste]. Explain the cause in simple words, then give me the corrected full file.`,
   task:`Deliberately break your game (delete one line), then fix it using the debugging prompt.`}
 ],
 check:{q:`Your AI-written code fails. What is the best next step?`,
  o:[`Start over with a different AI tool`,`Say "it doesn't work"`,`Paste the exact error plus what you expected and what happened`,`Learn all of programming first`],
  a:2, why:`A bug report with expected result, actual result and the exact error lets the AI find the cause quickly.`}
},

/* ───────── MODULE 11 ───────── */
{n:11, part:3, mins:40, title:`AI for Images and Design`, tag:`Create visuals without design skills, and sell them legally.`,
 goal:`Create on-brand images and designs, and know the rules for using them commercially.`,
 can:`Create on-brand images and designs, and know the rules for using them commercially.`,
 lessons:[
  {t:`The image prompt formula`,
   explain:[
    `Image prompts work best with six parts: <b>subject, style, setting and lighting, composition, details, and shape</b> (the aspect ratio, like square or wide).`,
    `Be honest about the limits. Text inside AI images is often misspelled, and hands, logos and small details can be wrong. Add text yourself in a design tool.`],
   terms:[[`Aspect ratio`,`The shape of an image, like square (1:1) or wide (16:9).`],[`Composition`,`How things are arranged inside the picture.`],[`Vector style`,`Clean flat shapes, good for logos.`]],
   bad:`A cool logo.`,
   good:`Minimal flat logo for a coffee roastery called Ember Bean: a single coffee bean with a small flame shape, warm orange and charcoal, plain white background, vector style, centered, no text.`,
   ex:`Telling the AI "no text" and "white background" saves you from the two most common problems and gives you a clean file to edit.`,
   prompt:`[Subject: what is in the picture], [style: flat, watercolor, photo, 3D], [setting and lighting], [composition: close-up, centered, wide], [colors], [aspect ratio: 1:1], no text.`,
   task:`Create 4 versions of an image for a make-believe brand. Change only the style each time and compare.`},
  {t:`Design real things`,
   explain:[
    `Real design means putting AI images, text and layout together. Free tools like Canva let you add text, resize for each platform and export.`,
    `Let your chatbot write a <b>design brief</b> first. A brief is a short plan of the headline, colors, fonts and layout, so you are not staring at a blank canvas.`],
   terms:[[`Design brief`,`A short plan describing what a design must contain and how it should look.`],[`Hex code`,`A short code for an exact color, like #0D6A4B.`]],
   bad:`Make a YouTube thumbnail.`,
   good:`Write a design brief for a YouTube thumbnail for a video titled "I Built a Game with AI in 10 Minutes". Include: the main focal element, a 3-to-5-word headline, a color palette with hex codes, a font style, and 3 layout options described in words.`,
   ex:`With the brief in hand, you build the thumbnail in a design tool in 10 minutes instead of an hour.`,
   prompt:`Write a design brief for a [thumbnail / Instagram post / poster] for [topic or business]. Include: main focal element, a short headline (under 6 words), a color palette with hex codes, a font style, and 3 layout options described in words.`,
   task:`Build one real post or thumbnail from the brief in a free design tool.`},
  {t:`Rights and honesty`,
   explain:[
    `If you sell or publish AI visuals, check <b>each tool's own terms</b> for commercial use. Rules differ between tools and change over time.`,
    `Do not copy living artists, famous characters or other brands. If you could not sell it without permission as a hand drawing, you cannot sell the AI version either.`,
    `Some platforms and clients require you to say when something is AI-made. Say so. Trust is worth more than a hidden shortcut. This is not legal advice, so check the rules where you live.`],
   terms:[[`Commercial use`,`Using something to make money.`],[`Terms of use`,`The rules a tool's company sets for how its output may be used.`]],
   bad:`Draw my favorite cartoon character so I can sell stickers.`,
   good:`Create an original cartoon fox mascot with a friendly personality, round shapes, and a warm orange and cream palette. It must not resemble any existing character or brand.`,
   ex:`An original mascot is yours to build a brand on. A copied character can get your shop shut down.`,
   prompt:`List 5 things I should check before selling images or designs made with AI tools. Use plain language. Remind me to read each tool's own terms of use, and note that this is not legal advice.`,
   task:`Open the terms of the image tool you use. Find the section on commercial use and write one sentence summarizing it.`}
 ],
 check:{q:`What should you check before selling AI-made images?`,
  o:[`Nothing, AI owns them`,`The tool's commercial-use terms, and that you are not copying protected characters`,`Only the file size`,`The background color`],
  a:1, why:`Terms vary by tool and copying protected work causes real trouble. Check the rules first, and be open about AI use when required.`}
},

/* ───────── MODULE 12 ───────── */
{n:12, part:3, mins:45, title:`AI for Automation`, tag:`Make repetitive tasks disappear.`,
 goal:`Map a repetitive task, design the automation, and put AI inside it safely. This is the base of a high-value service.`,
 can:`Map a repetitive task, design the automation, and put AI inside it safely.`,
 lessons:[
  {t:`What automation is`,
   explain:[
    `<b>Automation</b> means a computer does a repeated task for you. Every automation has the same shape: a <b>trigger</b> (something happens) leads to <b>steps</b> (what to do) leading to a <b>result</b>.`,
    `No-code tools such as Zapier, Make and n8n let you connect apps by clicking instead of programming. Tools change, so learn the pattern, not the buttons.`],
   terms:[[`Automation`,`A task a computer runs for you without manual work.`],[`Trigger`,`The event that starts an automation, like "new email arrives".`],[`Workflow`,`The full chain of steps from trigger to result.`],[`No-code tool`,`Software that lets you build things by clicking and connecting, not by programming.`]],
   bad:`Help me automate stuff.`,
   good:`I run a small photo studio. When someone fills in our contact form, I manually copy their details into a spreadsheet, write a reply, and add a reminder. Write this as "trigger, then steps". Mark which steps are repetitive and safe to automate, and which need a human.`,
   ex:`That photo studio saves roughly 10 minutes per enquiry. Ten enquiries a week is almost two hours back, every week, forever.`,
   prompt:`I do this task by hand: [describe it step by step]. Write it as "trigger, then steps, then result". Mark which steps are repetitive and safe to automate, and which need a human decision. Estimate the time I would save per week.`,
   task:`Choose one boring task from your own week and map it with the prompt.`},
  {t:`Design your first automation`,
   explain:[
    `Before you click anything, ask the AI for a <b>blueprint</b>: tool, steps, data needed, and how it could break.`,
    `Start with the smallest version that works. A two-step automation that runs reliably is worth more than a ten-step one that breaks.`],
   terms:[[`Blueprint`,`A plan showing how something will be built before building it.`],[`Data field`,`One piece of information, like a customer's name or email.`]],
   bad:`Build an automation for invoices.`,
   good:`Design a no-code automation: when an email arrives with "invoice" in the subject, save the attachment to a folder, add a row to a spreadsheet with sender, date and amount, and send me a daily summary. Tool: Zapier or Make. Give a step-by-step build guide, the data fields needed, and 3 ways it could break.`,
   ex:`Asking "how could it break" is the habit of a professional. Clients pay for automations that keep working.`,
   prompt:`Design a no-code automation. Trigger: [event]. Steps: [what should happen]. Tool: Zapier or Make. Give me a step-by-step build guide, the data fields needed, a test plan with 3 test cases, and 3 ways it could break.`,
   task:`Build the smallest version of one automation in a free plan of a no-code tool. Run it once with test data.`},
  {t:`Put AI inside the automation`,
   explain:[
    `AI can be a step inside an automation: sorting emails, pulling out details, writing a draft reply. Ask it to return <b>structured output</b> so the next step can read it.`,
    `For anything sent to a customer, keep a <b>human approval</b> step until you trust it. A wrong automatic message is worse than a slow correct one.`],
   terms:[[`JSON`,`A simple, structured text format that programs read, like {"category":"billing"}.`],[`Classification`,`Sorting items into categories.`],[`Human approval`,`A step where a person checks the work before it goes out.`]],
   bad:`Read this email and tell me about it.`,
   good:`You are an email sorter. Read the email below and return ONLY JSON with: category (billing, support, sales), urgency (low, medium, high), and summary (one sentence). Do not add any other text.\n\n[email text]`,
   ex:`A shop owner's automation sorts every incoming email, flags urgent ones, and drafts a reply. She approves each reply with one click.`,
   prompt:`You are an email sorter. Read the email below and return ONLY JSON with: category (billing, support, sales), urgency (low, medium, high), and summary (one sentence). Do not add any other text.\n\nEmail: [paste an email]`,
   task:`Test the prompt on 5 different real or made-up emails. Note where it gets the category wrong and improve the rules.`}
 ],
 check:{q:`Which two things start the shape of every automation?`,
  o:[`A logo and a password`,`A trigger that starts it, followed by steps`,`An invoice and a spreadsheet`,`A chatbot and a camera`],
  a:1, why:`Every automation is trigger, then steps, then result. Learn this pattern and you can map any process.`}
},

/* ───────── MODULE 13 ───────── */
{n:13, part:3, mins:40, title:`Reverse Engineering`, tag:`Start from the result and work backward.`,
 goal:`Take any result you admire or any goal you want, and work backward to the steps and prompts that produce it.`,
 can:`Take any result you admire and turn it into your own repeatable process.`,
 lessons:[
  {t:`Deconstruct a finished result`,
   explain:[
    `<b>Reverse engineering</b> means starting from a finished result and working back to how it was made. Pick something that works (a popular post, a good product page, a strong email) and take it apart.`,
    `You are learning the <b>structure</b>, never copying the words. Structure is not owned by anyone. Exact wording and original ideas are.`],
   terms:[[`Reverse engineering`,`Taking a finished thing apart to learn how it works.`],[`Structure`,`The order and shape of the parts, such as hook, proof, call to action.`]],
   bad:`Copy this viral post for me.`,
   good:`Analyze the post below and describe its structure: hook, body, proof, call to action. Explain why each part works. Then give me a fill-in-the-blank template. Do not reuse any of its wording.\n\n[paste post]`,
   ex:`Ten viral posts in your niche, taken apart, reveal a small number of repeating structures. Now you can create new posts on that structure with your own ideas.`,
   prompt:`Analyze the example below and describe its structure step by step (hook, body, proof, call to action, and anything else). Explain why each part works. Then give me a fill-in-the-blank template. Do not reuse any of its wording.\n\nExample: [paste a result you admire]`,
   task:`Collect 3 examples you admire, take them apart, and compare the templates. What do they share?`},
  {t:`Reverse-prompt: what prompt made this?`,
   explain:[
    `Found an output you love? Paste it in and ask the AI to <b>write the prompt that would produce it</b>. You get a starting prompt for that style, which you then improve.`,
    `Always run the new prompt and compare results. Reverse prompts are guesses. They get strong after one or two rounds of correction.`],
   terms:[[`Reverse prompt`,`A prompt written backward from an example output.`]],
   bad:`Write something like this.`,
   good:`Here is an output I love: [paste]. Write the prompt that would most likely produce output like this, including role, context, format and rules. Then write a second, improved version of that prompt.`,
   ex:`You paste a product description you admire. The AI reveals the hidden rules (short sentences, one benefit per line, a closing question). You reuse those rules for every client.`,
   prompt:`Here is an output I love: [paste]. Write the prompt that would most likely produce output like this, including role, context, format and rules. Then write a second, improved version of that prompt.`,
   task:`Reverse-prompt one example, run the new prompt, and compare. Fix the prompt until the new output is as good.`},
  {t:`Backward planning for any goal`,
   explain:[
    `The same idea works on goals. Start at the finish line and work backward: <b>final milestone, the milestones before it, the weekly plan, then today's task</b>.`,
    `A goal without a "what do I do today" is a wish. Backward planning always ends with a task you can do within an hour.`],
   terms:[[`Milestone`,`A checkpoint on the way to a goal.`]],
   bad:`How do I make $1,000 online?`,
   good:`Goal: earn my first $500 from AI-assisted services within 60 days, starting with $0 and 5 hours a week. Work backward: define the final milestone, then the 3 milestones before it, then a weekly plan, then exactly what I should do today in under 1 hour. List your assumptions.`,
   ex:`The bad prompt gets a list of ideas. The good prompt gets a schedule that ends with tonight's task.`,
   prompt:`Goal: [specific result] within [time], starting with [what you have] and [hours per week]. Work backward: the final milestone, the 3 milestones before it, a weekly plan, and exactly what I should do today in under 1 hour. List your assumptions.`,
   task:`Write the backward plan for a goal you really have. Do the "today" task before the end of the day.`}
 ],
 check:{q:`What is reverse engineering with AI?`,
  o:[`Making AI run backward`,`Starting from a finished result and working back to the steps or prompt that produce it`,`Deleting AI output`,`Copying someone's work exactly`],
  a:1, why:`You take a result apart to learn its structure and rebuild your own version. You learn the pattern without copying the content.`}
}

);
