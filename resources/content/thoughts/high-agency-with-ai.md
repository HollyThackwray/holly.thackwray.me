---
title: 'High agency with AI'
slug: high-agency-with-ai
description: 'If your AI starts every session from zero, a better prompt won''t fix that. How I give mine my whole context, and how Steddle keeps its models to what a source states.'
categories:
  - Founder
  - Building Steddle
published_at: 2026-11-30
updated_at: 2026-12-01
meta:
  title: 'High agency with AI: context, not better prompts'
  description: 'Why my AI starts every session knowing my day, what I hand it and what I never do, and how Steddle''s engine keeps every model to what a source states.'
---

If your AI starts every session from zero, a better prompt won't fix that.

Most advice on getting more out of AI is about the prompt, the right wording or the right role. I think the prompt is the smallest part. What decides the answer is what the model knows before you type, and for most people that's nothing. Every session opens on a stranger.

Mine don't. When I open Claude, it already knows what I've done today, which meetings I have, the emails waiting on me, what's on my list, what my co-founder *Mischa* has shipped, what in *Steddle* needs my attention, and what I'm trying to get out of the task in front of me.

None of that is a prompt I write. It's built into the tools I work in, which Mischa and I set up together and keep tuning.

*Glance* sits in my menu bar and runs my day. The first time I open it each day, Claude goes through my calendar, my flagged mail, my Steddle tasks and what's new in Steddle's engine, puts my to-dos in order and writes a next step under each. Before a meeting it preps what to ask. After one, it waits for my two lines on how it went and turns them into the follow-up.

*Cue* holds my voice doc and drafts my posts. Any session that sees me ship or decide something leaves it a note, so it knows my week. When what I post differs from the draft it gave me, it compares the two, and a correction I make in two posts becomes a proposed rule for my voice doc.

Under both sits *Steddle HQ*, the founders' records: decisions, tasks, meetings, the people we work with. Solo runs every project and its Claude sessions side by side. Every conversation I've had with Claude is searchable from the next one. And Mischa keeps writing the Claude skills that hold it together, like the one every post of mine goes through before I see it.

It's personal on purpose. I know how I work best, so the tools are shaped around me rather than the other way round, which is why [I build my own](/thought/ai-kills-the-one-size-fits-all-app). Together they feel like superpowers.

The line I hold is what I hand over. AI should read the inbox, prep the meeting, keep the list in order and write the first draft. *It doesn't get to be me.* Nothing in Glance or Cue sends a thing: every reply, post and change to my voice doc waits until I've read it. Agency comes from outsourcing the work AI can and should do for you, not from letting it replace who you are.

The other half of context is what a model is allowed to treat as true.

This week one of my own tools told me two Amsterdam court orders came a week apart. The court's records show the same day, in two parallel cases. It's a small slip, and exactly the kind that ends up in a post with my name on it.

So I build the checks into the tools.

Steddle's engine fetches every page it relies on itself and freezes it byte for byte, so what we saw can always be reproduced. *Steddle Seal*, our open-source library, gives those exact bytes one fingerprint that anyone holding them can recompute. No model sits between a frozen page and the text we quote from it, and a quote a model hands back that isn't in that text word for word never reaches the database. Dates get the same test: only a date the page states is shown.

*Bron*, our source for Dutch law and case law, answers what a law said on a given day, with the document's fingerprint and the exact characters behind the answer. Grouping evidence into a case is a database query with fixed thresholds, not a model's judgement.

Steddle's engine can't give a percentage as a hunch. A model will hand you 'about 40%' with total confidence, and it reads like evidence. Ours has to divide one count by another, both stated on a page you can open, or the answer goes back.

Then four AI reviewers, a funder, a damages expert, a foundation and defence counsel, assess each case. A fact-checker that is plain code then looks up every quote they cite in the frozen pages, and every article of law in Bron as it stood that day. If it can't find one, the case stays where it is.

An agent telling me it's done isn't proof either. I read the diff, run the flow, open the source.

That's what high agency with AI means to me. Mine never starts from zero, and it takes one person a long way. I stay the one who decides what's true and what goes out.
