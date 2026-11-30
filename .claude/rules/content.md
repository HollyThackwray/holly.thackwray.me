---
paths:
  - "resources/content/**"
  - "drafts/**"
---

# Content

Writing for this site goes through the `writing` skill's personal mode. The facts it reads live where `~/.claude/writing-context.md` points; a new fact that comes up while writing goes there in the same session. Once posts are published, they are the source of truth for the voice.

## Thoughts

A new post starts as `drafts/[slug].md`, never directly in `resources/content/thoughts/`. Leave a `[WIP: what's needed]` marker for any fact you can't source; never fill it from memory. A push is refused while a published file still holds one.

```yaml
---
title: Sentence case, first person, in Holly's voice   # the H1
slug: kebab-case-matching-the-filename                  # never changes once published
description: One or two sentences, ~150-200 characters, written to the reader
categories:                                             # one or two: Collective redress, Building Steddle, Access to justice, Founder
  - Collective redress
published_at: YYYY-MM-DD        # omit in a draft; a future date schedules it
updated_at: YYYY-MM-DD          # optional, only after a change in substance
image: /images/[slug].jpg       # optional, 1200x630; the post's social card instead of the site's
meta:
  title: The search-facing title, 50-60 characters, no site suffix
  description: 140-160 characters, what the reader gets
---
```

A frontmatter value containing `: ` is single-quoted, with inner single quotes doubled; one unquoted colon breaks every page. No other keys.

## Publishing a draft

1. The frontmatter is complete and `slug` matches the filename.
2. `published_at` is set: today unless Holly names a date.
3. No file with that slug exists in `resources/content/thoughts/`; if one does, ask.
4. Move the file from `drafts/` to `resources/content/thoughts/`, don't copy it.
5. Nothing is committed or pushed without Holly's word.

## Legal care

Every post passes the public never-say list in `~/.claude/writing/public-voice.md`, which overrides everything else: no outcome predictions, no figures on what a case or claimant is worth, nothing that reads as recruiting claimants, nothing implying claimants pay, nothing on live matters or defendants beyond Tesla, nothing on who takes a cut. Nothing from `~/.claude/writing/steddle-private.md` appears here.

Copy that ties the HW3 claim to Steddle can be used against the claim's admissibility. Nothing that links the two is written, edited or published without a legal check.
