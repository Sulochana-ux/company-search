# Company search page build

> Model: claude-sonnet-5-6 | Created: 2026-12-27 10:55 | Link: https://claude.ai/chat/1602ba46-8fe4-3afc-ab21-18b2f12d0595

## User (2026-12-27 10:55)

The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

* Find companies by name, old name or company number, even with a spelling mistake
* Show enough to tell two similar companies apart
* Filter by state and status
* Make it clear when nothing matches, and what to try next

[Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)
Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

* How clear and pleasant it is to use, the first time, with no instructions
* Layout, typography, spacing and colour
* How it looks and works on a phone as well as on a laptop
* What it shows when the input is empty, wrong, or very long

What to send

1. Live link to the page. It must open for anyone, without signing in.
2. Code repository. A public GitHub link, with all your code pushed.
3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

Without the AI chats and the video, the project is not reviewed.
The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.
We’d like to hear the story of your project:

* What you built. Open the page and use it, the way a customer would.
* How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
* The decisions you made. What did you choose, and why? What did you decide against?
* How you steered the AI. What did you ask for, and where did you have to change its direction?
* What the AI got wrong. Show us a real example.
* How you fixed it. How did you notice, and what did you do?

Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.
If you read from a script, we can’t take your project forward, because we can’t tell what you understand.
The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.
What we look at

* Does it work? We’ll search for misspelt names, old names and near-twins.
* Is it well designed? Would a first-time visitor understand it and enjoy it?
* How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
* Do you understand what you built? Can you explain it simply?

## Assistant (2026-12-27 10:55)

I'll start by getting the company list and checking what's really in it, because the data should drive how the search works.

**[Tool: Bash]** Command failed

**[Tool Error: Bash]**

**[Tool: WebFetch]** Couldn't read the page

**[Tool Error: WebFetch]**

I couldn't download the company list: this workspace blocks `careers.filesure.in`, and the page reader wouldn't open it either. **Please download `companies.csv` and attach it here.** I don't want to guess at the columns, since the matching depends on what's really in them, such as how old names, company numbers and near-identical companies appear.

**My starting plan, which you can change:**

| Decision | My suggestion | Why |
|---|---|---|
| How it runs | A static site that searches in the browser | 600 rows is small, so there's no need for a server |
| Matching | Our own ranking: exact number, then current name, old name and misspellings | We can explain why each result appeared |
| Telling twins apart | Company number, state, status and old name on each result, plus whatever else the file offers | Users can compare without opening each one |
| Hosting | GitHub Pages | The code and the live page stay in one place |

**Before I build, think about these.** They're judging how you steer, so the calls should be yours:

1. **Who matters most?** A CA pasting a company number and a business owner half-remembering a name need slightly different things. I'd design for the half-remembered name and make number search instant.
2. **What happens when you click a result?** I'd expand the details in place rather than open a new page, which is easier on a phone.

**Also set up:**
- **GitHub:** create an empty public repository and send me its `owner/name`. I'll check whether I can push to it from here, and if not, I'll give you the files to upload.
- **AI chats:** this conversation counts, so export it as Markdown into `ai-chats/` at the end, along with any other chats you used for this task.

## Assistant (2026-12-27 11:01)

**[Tool: Read]** Read a file

The file is in, and you didn't ask to change the plan, so I'm going with my suggestions: a static site, in-place details and GitHub Pages. First I'll check the data for traps.

**[Tool: Skill]** Loaded a skill

**[Tool: TaskCreate]** Added a task

**[Tool: TaskCreate]** Added a task

**[Tool: TaskCreate]** Added a task

**[Tool: TaskCreate]** Added a task

**[Tool: Bash]** Ran a command

**[Tool: Bash]** Ran a command

All 13 search tests pass. Now the page itself.

**[Tool: Bash]** Command failed

**[Tool Error: Bash]**

The typo test found the right company in the top ten for all 1,800 one-letter mistakes. Next I'll check it in a real browser at phone and laptop sizes.

**[Tool: Bash]** Ran a command

**[Tool: Bash]** Ran a command

**[Tool: Read]** Read a file

**[Tool: Read]** Read a file

**[Tool: Bash]** Ran a command

**[Tool: Bash]** Ran a command

**[Tool: Read]** Read a file

**[Tool: Bash]** Ran a command

**[Tool: Read]** Read a file

**[Tool: SendUserFile]** Shared files

The search page is built. It isn't online yet, because I need your GitHub repository for that.

It finds companies by name, old name or number, including pasted text and misspellings. It filters by state and status, says why each result matched, and suggests what to try when nothing does. All 16 tests pass, and damaging one letter in every company's name still put the right company in the top ten all 1,800 times. I checked it in Chromium at phone and laptop widths, not on a real phone or in Safari.

**To put it online**
1. Create a public GitHub repository.
2. Send me its `owner/name` so I can try pushing. Or unzip `company-search.zip`, upload its contents with **Add file → Upload files**, and check that the hidden `.github` folder went up too.
3. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
4. Open the live link in a private window and on your phone.

**Make it yours before submitting**

They're scoring your steering and understanding, and so far I've made most of the choices. Use the page for ten minutes and tell me what feels wrong. Some questions to test it against:
- Should Active companies outrank closer matches that are struck off? At present, status only breaks ties.
- Is the company number breakdown useful to a CA, or just clutter?
- Should the search box stay on screen as you scroll on a phone?

**For the video**

These are real faults from this chat, so check each one yourself:
- A company with an extra "India" in its name ranked above the plain match for "chandica textile".
- "M/s … Company" made the page wrongly say no company had all the words.
- A button offered to compare 2 companies, then listed only one other.

I won't write you a script, but I can quiz you on how a search gets from the box to the results until you can explain it comfortably.

**AI chats:** export this conversation as Markdown into `ai-chats/`, after your last change, and check that your own messages appear in full.

## User (2026-12-27 11:08)

what should be the name of the repository

## Assistant (2026-12-27 11:08)

I'd call it **`company-search`**. It's short, it says what the project does, and it matches the zip file, so your live link would be `https://<your-username>.github.io/company-search/`.

Make it **Public**, and leave "Add a README" unticked because the project already has one. Then send me `your-username/company-search` and I'll try pushing the code.

## User (2026-12-27 11:10)

https://github.com/Sulochana-ux/company-search

## Assistant (2026-12-27 11:10)

**[Tool: mcp__claude-code-remote__add_repo]** Couldn't add the repository

**[Tool Error: mcp__claude-code-remote__add_repo]**

I couldn't push to your repository. The reason given was: "link your GitHub account to let Claude access repositories". You can do either of these.

**Option 1: connect GitHub and I push**
Connect it at https://claude.ai/customize/connectors/integration-github, give it access to `company-search`, then reply "done" here.

**Option 2: upload it yourself**
1. Unzip `company-search.zip` on your computer.
2. Open https://github.com/Sulochana-ux/company-search/upload/main. If the repository is completely empty, open the repository page and click **uploading an existing file** instead.
3. Drag in everything **inside** the unzipped folder, not the folder itself, so `index.html` sits at the top level. Then click **Commit changes**.
4. Check that `.github` appears in the file list. It's a hidden folder and is easy to miss. It only runs the tests, so the page works without it.

**Then switch the page on**
Go to **Settings → Pages → Deploy from a branch**, choose `main` and `/ (root)`, and save. After a minute or two it should be live at:

https://sulochana-ux.github.io/company-search/

Tell me once it's uploaded, and open that link on your phone too.

## User (2026-12-27 11:11)

done

## Assistant (2026-12-27 11:11)

**[Tool: mcp__claude-code-remote__add_repo]** Added repository

**[Tool: Bash]** Ran a command

**[Tool: Bash]** Command failed

**[Tool Error: Bash]**

I checked your repository and it's still empty. I can read it, but GitHub is still refusing to let me push. Connecting your account wasn't enough for write access.

**To let me push:** install the Claude GitHub App at https://github.com/apps/claude/installations/select_target. Pick **Sulochana-ux**, choose **Only select repositories → company-search**, and click Install. Then reply "installed" and I'll try again.

**Or upload it yourself,** which takes about two minutes:
1. Unzip `company-search.zip`.
2. Open https://github.com/Sulochana-ux/company-search and click **uploading an existing file**.
3. Select everything inside the unzipped folder, drag it onto the page, and click **Commit changes**. `index.html` must be at the top level.

To include the hidden `.github` folder, show hidden files first: **Cmd + Shift + .** on a Mac, or **View → Show → Hidden items** on Windows.

## User (2026-12-27 11:13)

done

## Assistant (2026-12-27 11:14)

**[Tool: Bash]** Command failed

**[Tool Error: Bash]**

**[Tool: mcp__claude-code-remote__add_repo]** Added repository

Access looks different now, so I'll try the push.

**[Tool: Bash]** Ran a command

Your code is now on GitHub, so you don't need to upload anything by hand: https://github.com/Sulochana-ux/company-search

**Next, switch the page on**
1. Open https://github.com/Sulochana-ux/company-search/settings/pages
2. Under **Build and deployment**, set Source to **Deploy from a branch**.
3. Choose **main** and **/ (root)**, then click **Save**.
4. Wait a minute or two, then open https://sulochana-ux.github.io/company-search/

**Once it's live, try these on your phone**
- `chandica textile` (misspelt)
- `Everline Foods Pvt Ltd` (old name)
- `100411` (last six digits of a company number)
- `chandika textiles` with State set to Kerala (no match with filters)

Send me anything that looks or feels wrong and I'll change it and push the update.

**Leave this for last:** export this chat as Markdown, then in the repository open the `ai-chats` folder and use **Add file → Upload files**.

## User (2026-12-27 11:19)

is it working for all the names given in the csv file

## Assistant (2026-12-27 11:20)

I'll check every row rather than guess: each current name, old name and company number.

**[Tool: Bash]** Ran a command

**[Tool: Bash]** Ran a command

All names are found. Eight of them have a twin that differs only by brackets, such as "India" and "(India)", and the twin can rank above the exact name you typed. I'll fix that and retest.

**[Tool: Bash]** Ran a command

Yes. Every company in the file can be found, and each appears in the first 20 results.

| What I typed, for every company | Found |
|---|---|
| Full current name | 600 of 600 |
| Name without "Private Limited" | 600 of 600 |
| Name with one letter missing | 600 of 600 |
| Company number, or its last six digits | 600 of 600 |
| Old name, with or without "Pvt Ltd" | 90 of 90 |
| Old name with one letter missing | 90 of 90 |

This covers one kind of typo, a missing letter in the longest word. It doesn't prove that every possible misspelling will work.

**Fixed, but not yet on GitHub:** for eight bracket twins, such as "Udayan Agro India" and "Udayan Agro (India)", the wrong one could come first. An exact name now comes first, and all 17 tests pass. **Shall I push this fix?**

**A decision for you:** when you search an old name, the company that used to have it is usually not first (only 13 of 90). Companies *currently* using that name rank above it, and it's marked "Matched its old name" further down.

- **Keep it (my suggestion):** a current name is the more likely target.
- **Change it:** show a short note at the top, "Also a former name of …", so nobody misses it.

## User (2026-12-27 11:21)

without a mistakepush the fix

## Assistant (2026-12-27 11:22)

**[Tool: Bash]** Ran a command

**[Tool: Bash]** Ran a command

The fix is on GitHub. All 17 tests passed just before the push, and GitHub's `main` branch matches my copy (`7635f9d`).

If you've switched Pages on, the live page should update within a few minutes. Refresh https://sulochana-ux.github.io/company-search/ and search `Udayan Agro India Limited`. The company with exactly that name should be first, above "Udayan Agro (India) Limited".

## User (2026-12-27 11:25)

do you think this is easy for a new user

## Assistant (2026-12-27 11:25)

Mostly yes for the basic job: there's one large search box, examples to tap, and each result says why it matched. But that's my own judgement of something I built, and no first-time user has tried it.

These are the places I think someone could stumble:

1. **Status words.** A CA knows "Strike Off" and "Amalgamated", but a business owner may not. A one-line explanation in the details, such as "Strike Off: removed from the government register", would help.
2. **Old names.** Someone searching a former name may see other companies first and think theirs is missing.
3. **Comparing twins.** Five near-identical results are a lot to read on a phone, where only about two fit on the screen. The differences don't stand out.
4. **"Inside the company number".** Terms like "PTC" and "Industry code" may mean little to some users.

I'd fix the first two, as they're small and help people who don't know the jargon.

The best check takes five minutes. Hand your phone to a friend or family member, say only "find Everline Foods", and watch without helping. Note where they pause or what they tap by mistake. That also gives you a real story for your video about what you noticed and changed.

Should I make the first two changes now, or would you rather test it first?

## User (2026-12-27 11:25)

yes please

## Assistant (2026-12-27 11:27)

**[Tool: TaskCreate]** Added a task

**[Tool: Bash]** Ran a command

**[Tool: Read]** Read a file

**[Tool: Bash]** Ran a command

**[Tool: Read]** Read a file

Both changes are working on a phone-sized screen, and the two faults are fixed. All 18 tests pass.

- **Status meanings:** opening a company's details now explains its status in one plain sentence.
- **Old names:** if the name you type once belonged to another company, a note at the top says so and links to it.

The stray "00" is a good example for your video. The earlier tests passed because they only check the search, not what appears on screen, and my screenshots happened to show only companies with twins. You can still see it on the live page until this is pushed: search `Vasundhra Packaging Limited` and open **More details** on the Maharashtra company with no twin.

Read the four status sentences and check you agree with them, since lawyers will be reading them. They're my plain-English summaries, not legal definitions.

**This isn't on GitHub yet. Shall I push it?**

## User (2026-12-27 11:40)

push it

## Assistant (2026-12-27 11:40)

**[Tool: Bash]** Ran a command

Pushed. All 18 tests passed first, and GitHub now matches my copy (`b1687c7`).

Give the live page a few minutes, refresh it, then check these on your phone:

- **Old-name note:** search `udayan healthcare`. The note about Vasundhra Packaging should be at the top.
- **Status meaning and the "00" fix:** tap that company in the note, then **More details**. You should see what "Under Liquidation" means, with no stray "00".

**Still to do before you submit**
1. **Test with one person** who hasn't seen the page.
2. **Record your video,** 5 to 10 minutes, camera on, in your own words.
3. **Export your chats** as Markdown into `ai-chats/`, including any others you used for this task. Do this last so nothing is missing.
4. **Check both links** in a private window, so you know they open without signing in.

## User (2026-12-27 11:43)

how do i know that this is the one i am looking for if there are so many of the similar pops up

## Assistant (2026-12-27 11:43)

Use the **company number**. It's different for all 600 companies, even when the names are identical. If you have an invoice, contract or letterhead from the company, look for that number and type it, or just its last six digits.

If you don't have it, narrow things down with what you know. For example, three companies are called exactly "Chandika Textiles Private Limited":

| State | Incorporated | Status |
|---|---|---|
| Karnataka | 2018 | Active |
| West Bengal | 1998 | Active |
| Uttar Pradesh | 2023 | Strike Off |

- **State:** choose it in the State filter. This usually helps most.
- **Year it started:** compare the incorporation date on each result.
- **Status:** if you're dealing with them now, check the Active ones first.
- **Capital:** this helps only if you know roughly how big the company is.

Two companies can share both a name and a state, so **confirm the number against a document** before relying on a result. The list has no address or director names, which a real service would use to tell them apart.

**The page could make this easier.** People naturally type something like `chandika textiles karnataka 2018`, but the search only understands names and numbers, so it treats "karnataka" and "2018" as unmatched words. I can make it read the state and year as clues and put the right company first. I'd also add one line above identical names: "Several companies share this name. Add the state or year."

Shall I add both?

## User (2026-12-27 11:43)

what if the user doesnot know the company number

## Assistant (2026-12-27 11:43)

Then they use what they do remember, and the more they know, the shorter the list gets:

1. **They know the state:** pick it in the State filter.
2. **They know roughly when it started:** compare the incorporation dates.
3. **They know a former name:** search that instead.
4. **They know none of these:** the page can't tell which one they mean, and it shouldn't guess. It shows all the matches with their differences, and the user needs to check a document or ask the company for its number.

Right now, the second step means reading through dates by eye, which is the weak spot. Adding state and year to the search box would fix it: `chandika textiles karnataka 2018` would put that company first. An approximate year could be wrong, so the other matches should stay listed below.

Do you want me to build that? I'd test it and show you before pushing anything.

## User (2026-12-27 11:44)

yes

## Assistant (2026-12-27 11:45)

**[Tool: TaskCreate]** Added a task

**[Tool: Bash]** Ran a command

**[Tool: Read]** Read a file

The search box now reads a state or year typed with the name, so `chandika textiles karnataka 2018` puts that company first and says why. All 20 tests pass, including one that types every company's name, state and year.

- **Nothing gets hidden:** the other matches stay listed below, in case the year is remembered wrongly.
- **A wrong clue is flagged:** `chandika textiles kerala` says none of the matches is in Kerala, then shows them by name.
- **A prompt for twins:** when the top results share a name, a short note suggests adding the state or year.

One limit: the year has to be exact. A search for 2017 won't favour a company that started in 2018.

**This isn't on GitHub yet.** Shall I push it?

## User (2026-12-27 11:45)

push it

## Assistant (2026-12-27 11:46)

**[Tool: Bash]** Ran a command

Pushed. All 20 tests passed first, and GitHub now matches my copy (`f2c33d2`).

Give the live page a few minutes, refresh it, then try these on your phone:

- `chandika textiles` should show the note about companies sharing a name.
- `chandika textiles karnataka 2018` should put that company first.
- `chandika textiles kerala` should say none of the matches is in Kerala.

If you've already started on your video or chat export, include this change. It's a good steering example, because it began with your question about how a user tells similar companies apart.

## User (2026-12-27 11:48)

after pushing it can i submit it

## Assistant (2026-12-27 11:48)

Not yet. The code is pushed, but the brief says the project **isn't reviewed without your AI chats and video**, and your `ai-chats` folder has no chat in it yet.

- [x] **Code on GitHub:** https://github.com/Sulochana-ux/company-search
- [ ] **Live page:** open https://sulochana-ux.github.io/company-search/ in a private window and on your phone. I haven't confirmed it's live. If you see a 404, turn it on in **Settings → Pages**.
- [ ] **AI chats in the repository:** export this chat as Markdown with a browser extension, check your own messages appear in full, and upload it to `ai-chats/`. Include every other chat you used for this task.
- [ ] **Share link:** create one for this chat too, since they ask for both.
- [ ] **Video:** about 5 minutes (10 at most), camera on, screen shared, in your own words.

Once those are done, send the live link, the repository link, the chat share links and the video.

Before recording, make sure you can explain how a search gets from the box to the results, since the next round asks you to change the page live. Would you like me to quiz you on it? It takes a few minutes, and if it's in this chat, export after we finish.

## User (2026-12-27 11:51)

i opened it in an incognito window and on my mobile and it opens

## Assistant (2026-12-27 11:51)

Great, your live link is sorted: it opens without signing in and works on your phone.

On your phone, run one quick check that the latest version is showing: search `chandika textiles karnataka 2018`. The top result should say "Matches Karnataka and 2018."

That leaves two things:

**1. AI chats**
- Export this chat as Markdown and open the file to check that your messages are all there.
- Go to https://github.com/Sulochana-ux/company-search/tree/main/ai-chats, click **Add file → Upload files**, drop it in, and click **Commit changes**.
- Create a share link for this chat.

**2. Video**

A few points to jot on paper, not a script:
- Show a misspelt name, an old name, a number and a no-match search.
- Follow one search from the box to the results.
- One decision you made and what you gave up.
- A time you pushed the AI, such as your question about similar names.
- One thing it got wrong, such as the stray "00", and how it was noticed. I spotted that one in a screenshot, so describe it that way.

Set your video link so anyone with it can watch, and test it in an incognito window too.

## User (2026-12-27 11:54)

how do i open ai chats

## Assistant (2026-12-27 11:54)

If you mean the **folder in your project**, open this link while signed in to GitHub:
https://github.com/Sulochana-ux/company-search/tree/main/ai-chats

If you mean **your AI conversations**, do this on a laptop, because browser extensions generally don't work in phone browsers:

1. Go to https://claude.ai and sign in.
2. Open the chat list in the left sidebar and click this conversation.
3. In Chrome, add a chat-export extension from the Chrome Web Store (search "Claude chat export Markdown"). Check its reviews and permissions first, since it can read your chats.
4. With the chat open, run the extension and choose **Markdown**. It saves a `.md` file, usually to **Downloads**.
5. Open the file in Notepad or TextEdit and check that your own messages are there.
6. Upload it to the `ai-chats` folder using **Add file → Upload files**, then **Commit changes**.

If you used ChatGPT or another AI for this task, export those chats the same way.

## User (2026-12-27 11:55)

Export this chat as Markdown and open the file to check that your messages are all there.

## Assistant (2026-12-27 11:55)

I can't do that one for you: I have no export button and can't open files on your computer. Please don't have me type the chat out instead, because the brief says that counts as a rewrite, not the chat.

On your laptop:

1. Open this conversation on https://claude.ai.
2. Use your export extension and choose **Markdown**.
3. Open the downloaded `.md` file in Notepad or TextEdit.
4. Check that your messages are there, from the first one (the task) to your latest. Short ones like "push it" and "yes" should appear too.
5. If any are missing, scroll to the top of the chat so it all loads, then export again.

If you like, attach the exported file here and I'll check which of your messages appear in it, without changing it. Upload your original to `ai-chats`, and export once more if you keep chatting, so the file is complete.

## User (2026-12-27 11:55)

how do i do this

## Assistant (2026-12-27 11:55)

Here it is one step at a time, on a **laptop or desktop using Chrome**.

**1. Get the export tool**
- Go to https://chromewebstore.google.com
- Search **Claude chat export markdown**
- Pick one with good reviews and click **Add to Chrome**

**2. Open this chat**
- Go to https://claude.ai, sign in, and click this conversation in the list on the left.

**3. Save it**
- Click the **puzzle-piece icon** at the top right of Chrome, then your export tool.
- Choose **Markdown** and click export or download.

**4. Check it**
- Open your **Downloads** folder.
- Right-click the file ending in `.md` and choose **Open with → Notepad** (Windows) or **TextEdit** (Mac).
- Look for your messages, such as "what should be the name of the repository" and "push it".

**5. Upload it**
- Go to https://github.com/Sulochana-ux/company-search/tree/main/ai-chats
- Click **Add file → Upload files**, drag the file in, then click **Commit changes**.

Which step are you stuck on? If something looks different on your screen, send me a screenshot and tell me whether you're on a laptop or a phone.

## User (2026-12-27 11:56)

so, do i have to do this for my project

## Assistant (2026-12-27 11:56)

Yes. The brief says that without your AI chats and the video, **the project is not reviewed**, however good the page is.

For the chats, they ask for two things:

1. **A Markdown file** of each chat, in the `ai-chats` folder. This matters most, because a chat they can't open counts as not sent.
2. **A share link** for each chat. You can usually make one with the **Share** button at the top of the chat. Send it along with your other links.

This applies to **every** AI conversation you had for this task, unedited. Questions like this one stay in too.

Do the export **last**, once you've finished chatting with me, so nothing is missing.

## User (2026-12-27 11:57)

give me instructions to do this

## Assistant (2026-12-27 11:57)

Do these in order on a laptop, after you've made any last changes to the project.

**A. Share link**
1. Open this chat on https://claude.ai.
2. Click **Share** at the top right and create the link.
3. Copy it into a note, then open it in an incognito window to check that it loads.

**B. Markdown file**
1. In Chrome, go to https://chromewebstore.google.com, search **Claude chat export markdown**, and add one.
2. Go back to this chat, open the extension from the puzzle-piece icon, and export as **Markdown**.
3. Open the downloaded file in Notepad or TextEdit. Check that your first message (the task) and your latest one are both there.

**C. Upload**
1. Open https://github.com/Sulochana-ux/company-search/tree/main/ai-chats
2. Click **Add file → Upload files** and drag in the `.md` file.
3. Click **Commit changes**, then click the file on GitHub to check that it opens.

Repeat A to C for any other AI chat you used for this task.

**D. Submit**
Send your live link (https://sulochana-ux.github.io/company-search/), your repository link (https://github.com/Sulochana-ux/company-search), the chat share links and your video.

## User (2026-12-27 12:01)

where is the puzzle piece

## Assistant (2026-12-27 12:01)

It's at the **top right of the Chrome window**, just to the right of the address bar and near your profile picture. It looks like a jigsaw piece, and its name is **Extensions**.

Click it to see your installed extensions, then click the chat export one.

If you can't see it:
- **Click the three dots** (⋮) at the top right and choose **Extensions**.
- **Check you're on a laptop.** Phone Chrome doesn't have it.
- **Check the extension installed.** Open its Chrome Web Store page; the button should say **Remove from Chrome**, not **Add to Chrome**.

## User (2026-12-27 12:02)

i opened itafter that what do i do

## Assistant (2026-12-27 12:02)

Make sure this chat is the page you have open, then:

1. **Click the export extension's name** in the list that opened. A small window should appear.
2. **Choose Markdown** as the format. It may be shown as `.md`.
3. **Click Export** or **Download**. Button names differ between extensions.
4. Press **Ctrl + J** (on a Mac, **Cmd + Shift + J**) to see your downloads, and find the file ending in `.md`.
5. **Open it in Notepad or TextEdit** and check that your messages are there.

If nothing happens when you click the extension, refresh the chat page and try again. If you see something different, take a screenshot, attach it here and I'll tell you what to click.

## User (2026-12-27 12:04)

i have the claude exporter tab open

## Assistant (2026-12-27 12:04)

That tab may only be the extension's store or welcome page, which can't export your chat. Try this:

1. **Switch back to the tab with this conversation** (claude.ai).
2. **Refresh it** (F5, or Cmd + R on a Mac), so the new extension can load.
3. **Open the exporter** from the puzzle-piece icon, or click its **Export** button if one has appeared on the chat page.
4. **Choose Markdown**, include all messages if it asks you to select them, and click **Export**.
5. **Press Ctrl + J** (Cmd + Shift + J on a Mac) to find the downloaded `.md` file.

If you don't see a Markdown option or an Export button, take a screenshot of what's on your screen and attach it here. I'll point to the exact thing to click. Check that any email address or other private details are hidden before sending it.

## User (2026-12-27 12:05)

i opened it and it shows new task to add

## Assistant (2026-12-27 12:05)

It sounds like you're on a blank **new task** screen, not inside this conversation. Don't type anything there. Instead:

1. **Look at the left sidebar.** If it's hidden, click the icon at the top left to open it.
2. **Find this conversation** in the list of recent chats or tasks. It's the one where you first pasted "The task: build a company search".
3. **Click it,** and check that you can see our messages.
4. **Then open the exporter** again from the puzzle-piece icon and choose **Markdown**.

If "new task to add" is inside the exporter's own window, or you can't find this chat, please attach a screenshot here so I can see which screen you're on.

## Assistant (2026-12-27 12:07)

That's the extension's own dashboard, so you're in the right tool, just not on the page I'd try first. It shows nothing yet because no export has been created.

**Try exporting from the chat itself:**
1. Close this tab and go to the tab with this conversation on claude.ai.
2. Press **F5** to refresh.
3. Look for an **Export** button or a small exporter icon on the page, often near the top right or the bottom right.
4. Click it, choose **Markdown**, and export.

**If there's no button on the chat page,** come back to this dashboard and click **Create Task**. I don't know what this extension asks next, so send me a screenshot of that screen. If it asks which chat or for a link, choose this conversation, and set the format to **Markdown**.

## User (2026-12-27 12:08)

it is asking for enter the URL

## Assistant (2026-12-27 12:08)

It wants the web address of this conversation:

1. **Switch to the tab with this chat.**
2. **Click the address bar** at the very top, so the whole address is highlighted.
3. Press **Ctrl + C** (Cmd + C on a Mac) to copy it.
4. **Go back to the exporter tab,** click the URL box and press **Ctrl + V** (Cmd + V).
5. If it offers a format, choose **Markdown**. Then click the button to create or start the task.

Use the address of the chat itself, not your GitHub or live page link. It will probably start with `https://claude.ai/`.

If it says the link is invalid, send me a screenshot of the message.

## User (2026-12-27 12:09)

enter a valid URL, it is sayign

## Assistant (2026-12-27 12:09)

The tool isn't accepting that address. It may only recognise certain kinds of Claude links, so check these:

1. **Paste it again** and make sure it starts with `https://`, with no spaces before or after.
2. **Look at what follows `claude.ai/`** in your address. Is it `chat`, `share`, `task`, `code` or something else?
3. **Try a share link.** In this conversation, click **Share**, create and copy the link, then paste that into the exporter.

If it still says invalid, don't spend longer on it. Send me a screenshot showing **this chat page with its address bar**, with any private details hidden. From that I can tell which kind of link you have and whether to try a different export tool.

## Assistant (2026-12-27 12:10)

That worked: it found the chat, "Company search page build".

1. Leave **Include Media Files** unticked, since it's a paid option.
2. Click **Start Export**.
3. Wait for the task to finish. If it then offers a format, choose **Markdown**, and click download.
4. Press **Ctrl + J** to find the file, and check it ends in `.md`.
5. Open it in **Notepad** and check that your messages are there, including the first one with the task.

If it only offers another format, such as JSON or PDF, send me a screenshot before downloading. They asked for Markdown.

Your two screenshots in this chat won't be in the file without the paid option. Your typed messages are what you need to check, and the share link may show the screenshots.

## User (2026-12-27 12:11)

it has options to choose as markdown

## Assistant (2026-12-27 12:11)

Choose **Markdown**, then click **download** or **export**.

Then:

1. Press **Ctrl + J** and find the file ending in `.md`.
2. Right-click it, choose **Open with → Notepad**, and check that your first message (the task) and your latest ones are there.
3. Don't edit anything. Just close it.
4. Open https://github.com/Sulochana-ux/company-search/tree/main/ai-chats
5. Click **Add file → Upload files**, drag the file in, and click **Commit changes**.

Once it's uploaded, reply "done" and I'll check that it's in the repository. That check will add to this chat, so afterwards export once more and upload the new file in place of the old one.

## User (2026-12-27 12:13)

done

## Assistant (2026-12-27 12:13)

**[Tool: Bash]** Ran a command

**[Tool: Bash]** Command failed

**[Tool Error: Bash]**

It's uploaded and in the right folder: `ai-chats/Claude-Exporter-Company_search_page_build-2026-12-27_12-09-39.md`.

**What's in it:** your typed messages up to the export at 12:09, including the full task and my replies.

**What's missing:**
- **Three messages that were only attachments:** the CSV file and your two screenshots. My replies to them are there, but your side isn't, because media is a paid option.
- **Everything after 12:09,** because it happened after you exported.
- **As far as my check shows, the commands I ran while building.** The export appears to hold only the conversation text.

**Do one final export**
1. When you've finished chatting here, export again as Markdown.
2. Upload the new file to `ai-chats`.
3. Delete the old one: open it on GitHub, click **⋯** at the top right, choose **Delete file**, then **Commit changes**.

**Also send the share link.** Open it in an incognito window first and check whether it shows the CSV and screenshots. If it does, that covers the gap. Either way, you can mention in your submission that attachment-only messages aren't in the Markdown file.

## User (2026-12-27 12:17)

in incognito also it is not showing the screenshots

## Assistant (2026-12-27 12:18)

That's all right. You can add the two screenshots to your repository yourself, or I can do it.

I'd put them in `ai-chats/attachments/`, with a short note:

| Message time | What you attached | Where it is |
|---|---|---|
| 10:56 | The company list (CSV) | Already at `data/companies.csv` |
| 12:07 | Screenshot of the exporter's dashboard | `ai-chats/attachments/` |
| 12:10 | Screenshot of the "Create Export Task" box | `ai-chats/attachments/` |

The note would say that the export tool left these out, and nothing in your exported chat would be edited. Both screenshots show only the exporter's screen, with no personal details that I can see.

**Shall I add them and push?** Say "push it", and then do your final chat export after that, so this exchange is included too.

## User (2026-12-27 12:19)

put them yourself

## Assistant (2026-12-27 12:19)

**[Tool: Bash]** Ran a command

Done. Both screenshots and the short note are on GitHub: https://github.com/Sulochana-ux/company-search/tree/main/ai-chats

Now do the final step:
1. Export this chat again as Markdown, after this reply.
2. Upload it to `ai-chats`.
3. Delete the old file ending `12-09-39.md`.

Then record your video and submit the four things: the live link, the repository link, the chat share link and the video.

I added both screenshots and the note to `ai-chats` and pushed them. Export this chat once more, upload it, delete the older file, then record your video.

## User (2026-12-27 12:20)

can you give me all the details of this project in a manner so that i can speak in the video explaining it

## Assistant (2026-12-27 12:21)

I can give you the facts to understand, but not lines to say. The brief says that if you read from a script, they can't take your project forward. So learn these, jot down a few words, and explain them your own way.

**What it is**
- A search page over 600 made-up companies, for finding the right one even with a wrong spelling.
- It searches by name, old name or number, with State and Status filters.

**How the parts connect**

| File | Job |
|---|---|
| `data/companies.csv` | The company list |
| `search.js` | Finds and ranks matches |
| `app.js` | Shows results on the screen |
| `index.html`, `styles.css` | Page layout and design |

There's no server: the browser downloads the list and searches it. GitHub Pages hosts it.

**One example: `vasundhara packging`**
1. It isn't a number, so it's treated as a name.
2. It's split into words.
3. Each word is compared with company names, allowing small mistakes. Words of three letters or fewer must be exact.
4. The best matches come first, and each says why it matched.

**Decisions, and what was given up**
- **No server:** simple and free, but it wouldn't suit millions of companies.
- **Own matching code:** every match can be explained, but a search library handles more cases.
- **Details open on the same page:** easy on a phone, but there's no separate page per company.

I suggested these and you went along, so say that honestly.

**Where you steered**
- Asking whether all names work led to a fix for "India" and "(India)".
- Asking whether it's easy for a new user led to status meanings and the old-name note.
- Asking how to tell similar companies apart led to searching by state and year.

**What the AI got wrong**
- A stray "00" appeared in some details. I noticed it in a screenshot and fixed it.
- "M/s … Company" wrongly said no company had all the words.

**What could still go wrong**
- Very different spellings won't match.
- The year must be exact to help ranking.
- You can check with the 20 tests (`npm test`) and by trying searches yourself.

**Practise first:** without looking, how does `vasundhara packging` get from the search box to the results? Type your answer here, and I'll tell you what's right or missing. Do your final chat export after that.

## User (2026-12-27 12:22)

just list me the live link and repository link and how the page works

## Assistant (2026-12-27 12:22)

**Live link:** https://sulochana-ux.github.io/company-search/

**Repository link:** https://github.com/Sulochana-ux/company-search

**How the page works**
- **Search:** type a company name, old name or company number. Small spelling mistakes are fine.
- **Add clues:** type a state or year with the name to bring the likeliest company to the top.
- **Filter:** narrow the results by State and Status.
- **Results:** each shows the name, number, state, date started, capital and status, plus any old name. It says why it matched when that isn't obvious.
- **Details:** open a result to see what its status means, what the parts of its number stand for, and any companies with the same name.
- **No match:** the page suggests what to try next.
- **Behind it:** your browser loads the list of 600 companies and searches it itself, so there's no server.

## User (2026-12-27 12:23)

so, how did i do the project using claude as my AI tool

## Assistant (2026-12-27 12:23)

Here's an honest account. I wrote the code, and you directed, supplied and approved.

1. **The brief:** you gave me the task. I couldn't download the company list, so you attached it.
2. **The plan:** I suggested a browser-only site with its own matching. You didn't change it.
3. **The build:** I checked the data, wrote the search and the page, and tested them.
4. **Putting it online:** you created the repository and switched the page on, and I pushed the code.
5. **Improving it, led by your questions:**
   - "Is it working for all the names?" led to the "(India)" ranking fix.
   - "Is it easy for a new user?" led to status explanations and the old-name note.
   - "How do I know which one I'm looking for?" led to searching with a state or year.
6. **Checking:** you opened the live page in an incognito window and on your phone.
7. **Submission:** you exported and uploaded the chat, and I added the screenshots the export left out.

In the video, don't say you wrote the code. The brief allows AI and doesn't require you to explain individual lines, but it does expect you to understand how it works and why choices were made.

Your questions about new users and similar companies are your strongest examples of steering, because they changed what got built.
